interface SavedCatalogSnapshot {
  slug: string;
  scrollY: number;
  cardTop: number | null;
  catalogUrl: string;
}

interface NavStateLike {
  ppCatalog?: SavedCatalogSnapshot;
  index?: number;
  [key: string]: unknown;
}

const SNAPSHOT_STORAGE_KEY = 'pp-catalog-snapshots';
const inMemorySnapshots = new Map<string, SavedCatalogSnapshot>();

let pendingReturnSnapshot: SavedCatalogSnapshot | null = null;
let listenersRegistered = false;

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function saveSnapshot(
  urlKey: string,
  historyIndex: number | undefined,
  snapshot: SavedCatalogSnapshot
): void {
  inMemorySnapshots.set(urlKey, snapshot);
  if (typeof historyIndex === 'number') {
    inMemorySnapshots.set(`idx:${historyIndex}`, snapshot);
  }
  try {
    const raw = window.sessionStorage.getItem(SNAPSHOT_STORAGE_KEY);
    const parsed: Record<string, SavedCatalogSnapshot> = raw ? JSON.parse(raw) : {};
    parsed[urlKey] = snapshot;
    if (typeof historyIndex === 'number') {
      parsed[`idx:${historyIndex}`] = snapshot;
    }
    window.sessionStorage.setItem(SNAPSHOT_STORAGE_KEY, JSON.stringify(parsed));
  } catch {
    // Ignore storage errors
  }
}

function loadSnapshotForUrl(
  urlKey: string,
  historyIndex?: number
): SavedCatalogSnapshot | null {
  const fromHistory = (window.history.state as NavStateLike | null)?.ppCatalog;
  if (fromHistory?.catalogUrl === urlKey) {
    return fromHistory;
  }
  if (typeof historyIndex === 'number') {
    const byIdx = inMemorySnapshots.get(`idx:${historyIndex}`);
    if (byIdx?.catalogUrl === urlKey) return byIdx;
  }
  const mem = inMemorySnapshots.get(urlKey);
  if (mem) {
    return mem;
  }
  try {
    const raw = window.sessionStorage.getItem(SNAPSHOT_STORAGE_KEY);
    if (!raw) return null;
    const parsed: Record<string, SavedCatalogSnapshot> = JSON.parse(raw);
    if (typeof historyIndex === 'number' && parsed[`idx:${historyIndex}`]?.catalogUrl === urlKey) {
      return parsed[`idx:${historyIndex}`];
    }
    return parsed[urlKey] ?? null;
  } catch {
    return null;
  }
}

function readQuery(url: URL): string {
  return url.searchParams.get('q') ?? '';
}

function updateUrlState(query: string): void {
  const url = new URL(window.location.href);
  const trimmedQuery = query.trim();

  if (trimmedQuery) {
    url.searchParams.set('q', trimmedQuery);
  } else {
    url.searchParams.delete('q');
  }

  const nextUrl = `${url.pathname}${url.search}${url.hash}`;
  const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
  if (nextUrl !== currentUrl) {
    window.history.replaceState(window.history.state, '', nextUrl);
  }
}

function syncControlsDom(
  doc: Document,
  query: string
): void {
  const searchInput = doc.querySelector<HTMLInputElement>('[data-search-input]');
  const clearBtn = doc.querySelector<HTMLButtonElement>('[data-search-clear]');

  if (searchInput && searchInput.value !== query) {
    searchInput.value = query;
  }

  if (clearBtn) {
    clearBtn.hidden = query.trim().length === 0;
  }

}

function applyFilterToDocument(
  doc: Document,
  query: string,
  options: { animate?: boolean } = {}
): number {
  const grid = doc.querySelector<HTMLElement>('[data-product-grid]');
  if (!grid) return 0;
  const cards = Array.from(
    grid.querySelectorAll<HTMLElement>('[data-product-card]')
  );

  const shouldAnimate = Boolean(options.animate) && !prefersReducedMotion() && doc === document;
  const beforeRects = new Map<HTMLElement, DOMRect>();
  const wasVisible = new Set<HTMLElement>();

  if (shouldAnimate) {
    for (const card of cards) {
      if (!card.hidden) {
        wasVisible.add(card);
        beforeRects.set(card, card.getBoundingClientRect());
      }
    }
  }

  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  let visibleCount = 0;

  for (const card of cards) {
    const { name, maker, categoryLabel, department } = card.dataset;
    const searchableText = [name, maker, categoryLabel, department].join(' ');
    const visible = terms.every((term) => searchableText.includes(term));
    card.hidden = !visible;
    if (visible) {
      visibleCount += 1;
    }
  }

  for (const group of grid.querySelectorAll<HTMLElement>('[data-product-group]')) {
    group.hidden = !group.querySelector('[data-product-card]:not([hidden])');
  }

  const countEl = doc.querySelector<HTMLElement>('[data-result-count]');
  if (countEl) {
    countEl.textContent = `${visibleCount} ${visibleCount === 1 ? 'product' : 'products'}`;
  }

  const emptyState = doc.querySelector<HTMLElement>('[data-empty-state]');
  if (emptyState) {
    emptyState.hidden = visibleCount > 0;
  }

  grid.hidden = visibleCount === 0;

  if (shouldAnimate) {
    const easing = 'cubic-bezier(0.2, 0.8, 0.2, 1)';
    for (const card of cards) {
      card.getAnimations().forEach((anim) => anim.cancel());
      if (card.hidden) {
        continue;
      }

      if (wasVisible.has(card)) {
        const first = beforeRects.get(card);
        const last = card.getBoundingClientRect();
        if (first) {
          const dx = first.left - last.left;
          const dy = first.top - last.top;
          if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
            card.animate(
              [
                { transform: `translate(${dx}px, ${dy}px)` },
                { transform: 'translate(0, 0)' },
              ],
              { duration: 200, easing }
            );
          }
        }
      } else {
        card.animate(
          [
            { opacity: 0, transform: 'scale(0.98)' },
            { opacity: 1, transform: 'scale(1)' },
          ],
          { duration: 160, easing }
        );
      }
    }
  }

  return visibleCount;
}

function restoreCatalogScrollAndFocus(
  snapshot: SavedCatalogSnapshot,
  shouldFocus: boolean
): void {
  const targetCard = document.querySelector<HTMLElement>(
    `[data-product-card][data-slug="${CSS.escape(snapshot.slug)}"]`
  );

  if (targetCard && !targetCard.hidden) {
    if (snapshot.cardTop !== null) {
      const currentRect = targetCard.getBoundingClientRect();
      const delta = currentRect.top - snapshot.cardTop;
      if (Math.abs(delta) > 2) {
        window.scrollTo({
          top: Math.max(0, window.scrollY + delta),
          behavior: 'auto',
        });
      }
    } else {
      window.scrollTo({ top: Math.max(0, snapshot.scrollY), behavior: 'auto' });
    }

    // Keep restored card clear of desktop sticky utility bar
    const stickyBar = document.querySelector<HTMLElement>('[data-sticky-controls]');
    if (stickyBar && window.innerWidth >= 1024) {
      const stickyStyle = window.getComputedStyle(stickyBar);
      if (stickyStyle.position === 'sticky') {
        const stickyBottom = stickyBar.getBoundingClientRect().bottom;
        const updatedRect = targetCard.getBoundingClientRect();
        if (updatedRect.top < stickyBottom + 8 && snapshot.scrollY > 0) {
          const adjust = updatedRect.top - (stickyBottom + 12);
          window.scrollTo({
            top: Math.max(0, window.scrollY + adjust),
            behavior: 'auto',
          });
        }
      }
    }

    if (shouldFocus) {
      const link = targetCard.querySelector<HTMLAnchorElement>('[data-catalog-link]');
      if (link) {
        link.focus({ preventScroll: true });
      }
    }
    return;
  }

  // Fallback when original card is unavailable or filtered out
  const maxScroll = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight
  );
  window.scrollTo({
    top: Math.min(Math.max(0, snapshot.scrollY), maxScroll),
    behavior: 'auto',
  });

  if (shouldFocus) {
    const firstVisibleLink = document.querySelector<HTMLAnchorElement>(
      '[data-product-card]:not([hidden]) [data-catalog-link]'
    );
    const searchInput = document.querySelector<HTMLInputElement>('[data-search-input]');
    (firstVisibleLink ?? searchInput)?.focus({ preventScroll: true });
  }
}

export function initCatalogControls(): void {
  const grid = document.querySelector<HTMLElement>('[data-product-grid]');
  if (!grid) {
    return;
  }

  const url = new URL(window.location.href);
  const query = readQuery(url);
  syncControlsDom(document, query);
  applyFilterToDocument(document, query);

  const searchInput = document.querySelector<HTMLInputElement>('[data-search-input]');
  const clearBtn = document.querySelector<HTMLButtonElement>('[data-search-clear]');
  const resetBtn = document.querySelector<HTMLButtonElement>('[data-reset-filters]');

  if (searchInput && searchInput.dataset.catalogBound !== 'true') {
    searchInput.dataset.catalogBound = 'true';
    searchInput.addEventListener('input', () => {
      const nextQuery = searchInput.value;
      syncControlsDom(document, nextQuery);
      updateUrlState(nextQuery);
      applyFilterToDocument(document, nextQuery, { animate: true });
    });
  }

  for (const button of [clearBtn, resetBtn]) {
    if (!button || button.dataset.catalogBound === 'true') continue;
    button.dataset.catalogBound = 'true';
    button.addEventListener('click', () => {
      syncControlsDom(document, '');
      updateUrlState('');
      applyFilterToDocument(document, '', { animate: true });
      searchInput?.focus({ preventScroll: true });
    });
  }
}

export function registerCatalogLifecycle(): void {
  if (listenersRegistered) {
    return;
  }
  listenersRegistered = true;

  document.addEventListener('astro:before-preparation', (event) => {
    const navEvent = event as unknown as { from?: URL; to?: URL };
    if (!navEvent.from || !navEvent.to) {
      return;
    }

    if (isProductBrowsePath(navEvent.from.pathname)) {
      const slug = getSlugFromProductPath(navEvent.to.pathname);
      if (slug) {
        const card = document.querySelector<HTMLElement>(
          `[data-product-card][data-slug="${CSS.escape(slug)}"]`
        );
        if (!card || card.hidden) return;
        const catalogUrl = `${window.location.pathname}${window.location.search}`;
        const historyIndex = (window.history.state as NavStateLike | null)?.index;
        const snapshot: SavedCatalogSnapshot = {
          slug,
          scrollY: window.scrollY,
          cardTop: card.getBoundingClientRect().top,
          catalogUrl,
        };

        saveSnapshot(catalogUrl, historyIndex, snapshot);
      }
    }
  });

  document.addEventListener('astro:before-swap', (event) => {
    const swapEvent = event as unknown as {
      from?: URL;
      to?: URL;
      newDocument?: Document;
      navigationType?: string;
    };
    if (!swapEvent.newDocument || !swapEvent.to) {
      return;
    }

    pendingReturnSnapshot = null;
    if (isProductBrowsePath(swapEvent.to.pathname)) {
      const query = readQuery(swapEvent.to);
      syncControlsDom(swapEvent.newDocument, query);
      applyFilterToDocument(swapEvent.newDocument, query);

      const slug = swapEvent.from && getSlugFromProductPath(swapEvent.from.pathname);
      if (slug && swapEvent.navigationType === 'traverse') {
        const urlKey = `${swapEvent.to.pathname}${swapEvent.to.search}`;
        const historyIndex = (window.history.state as NavStateLike | null)?.index;
        const saved = loadSnapshotForUrl(urlKey, historyIndex);
        if (saved?.slug === slug) {
          pendingReturnSnapshot = saved;
        }
      }
    }
  });

  document.addEventListener('astro:after-swap', () => {
    if (pendingReturnSnapshot) {
      restoreCatalogScrollAndFocus(pendingReturnSnapshot, false);
    }
  });

  document.addEventListener('astro:page-load', () => {
    initCatalogControls();

    if (pendingReturnSnapshot) {
      const snapshot = pendingReturnSnapshot;
      pendingReturnSnapshot = null;
      restoreCatalogScrollAndFocus(snapshot, true);
    }
  });

  window.addEventListener('popstate', () => {
    if (isProductBrowsePath(window.location.pathname)) {
      const url = new URL(window.location.href);
      const query = readQuery(url);
      syncControlsDom(document, query);
      applyFilterToDocument(document, query);
    }
  });
}
import { getSlugFromProductPath, isProductBrowsePath } from './catalog-routes';

