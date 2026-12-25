import { navigate } from 'astro:transitions/client';
import { catalogPath, categoryPath, getSlugFromProductPath, isProductBrowsePath } from './catalog-routes';
import { initStoreNav, registerStoreNavLifecycle } from './store-nav-client';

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

interface FilterState {
  q: string;
  dept: string;
  view: string;
  price: string;
  city: string;
  maker: string;
  sort: string;
}

const PRICE_LABELS: Record<string, string> = {
  'under-500': 'Under Rs 500',
  '500-1500': 'Rs 500 – 1,500',
  '1500-3000': 'Rs 1,500 – 3,000',
  'over-3000': 'Over Rs 3,000',
  unlisted: 'Price unlisted',
};

const VIEW_LABELS: Record<string, string> = {
  new: 'New this week',
  'staff-picks': 'Staff picks',
};

const SORT_LABELS: Record<string, string> = {
  'price-asc': 'Price: Low to high',
  'price-desc': 'Price: High to low',
  'name-asc': 'Name: A to Z',
};

const SNAPSHOT_STORAGE_KEY = 'pp-catalog-snapshots';
const BATCH_SIZE = 24;
const inMemorySnapshots = new Map<string, SavedCatalogSnapshot>();

let pendingReturnSnapshot: SavedCatalogSnapshot | null = null;
let listenersRegistered = false;
let currentBatchLimit = BATCH_SIZE;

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
  if (mem) return mem;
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

function readFilters(url: URL): FilterState {
  return {
    q: url.searchParams.get('q') ?? '',
    dept: url.searchParams.get('dept') ?? '',
    view: url.searchParams.get('view') ?? '',
    price: url.searchParams.get('price') ?? '',
    city: url.searchParams.get('city') ?? '',
    maker: url.searchParams.get('maker') ?? '',
    sort: url.searchParams.get('sort') ?? 'featured',
  };
}

function hasActiveFilters(state: FilterState): boolean {
  return Boolean(
    state.q.trim() ||
    state.dept ||
    state.view ||
    state.price ||
    state.city ||
    state.maker ||
    (state.sort && state.sort !== 'featured')
  );
}

function updateUrlState(state: FilterState, mode: 'replace' | 'push' = 'replace'): void {
  const url = new URL(window.location.href);
  const setOrDelete = (key: string, val: string, defaultVal = '') => {
    const trimmed = val.trim();
    if (trimmed && trimmed !== defaultVal) {
      url.searchParams.set(key, trimmed);
    } else {
      url.searchParams.delete(key);
    }
  };
  setOrDelete('q', state.q);
  setOrDelete('dept', state.dept);
  setOrDelete('view', state.view);
  setOrDelete('price', state.price);
  setOrDelete('city', state.city);
  setOrDelete('maker', state.maker);
  setOrDelete('sort', state.sort, 'featured');

  const nextUrl = `${url.pathname}${url.search}${url.hash}`;
  const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
  if (nextUrl !== currentUrl) {
    if (mode === 'push') {
      window.history.pushState(window.history.state, '', nextUrl);
    } else {
      window.history.replaceState(window.history.state, '', nextUrl);
    }
  }
}

function getScopeDept(doc: Document): string {
  return doc.querySelector<HTMLElement>('[data-product-grid]')?.dataset.scopeDept ?? '';
}

function syncControlsDom(doc: Document, state: FilterState): void {
  const scopeDept = getScopeDept(doc);
  const searchInput = doc.querySelector<HTMLInputElement>('[data-search-input]');
  if (searchInput && searchInput.value !== state.q) {
    searchInput.value = state.q;
  }
  const clearBtn = doc.querySelector<HTMLButtonElement>('[data-search-clear]');
  if (clearBtn) {
    clearBtn.hidden = state.q.trim().length === 0;
  }

  doc.querySelectorAll<HTMLSelectElement>('[data-filter-dept]').forEach((el) => {
    el.value = scopeDept || state.dept;
  });
  doc.querySelectorAll<HTMLSelectElement>('[data-filter-price]').forEach((el) => {
    el.value = state.price;
  });
  doc.querySelectorAll<HTMLSelectElement>('[data-filter-city]').forEach((el) => {
    el.value = state.city;
  });
  doc.querySelectorAll<HTMLSelectElement>('[data-filter-maker]').forEach((el) => {
    el.value = state.maker;
  });
  doc.querySelectorAll<HTMLSelectElement>('[data-filter-sort]').forEach((el) => {
    el.value = state.sort || 'featured';
  });

  const activeCount = [scopeDept ? '' : state.dept, state.view, state.price, state.city, state.maker].filter(Boolean).length;
  const badge = doc.querySelector<HTMLElement>('[data-filter-badge]');
  if (badge) {
    badge.textContent = activeCount > 0 ? String(activeCount) : '';
    badge.hidden = activeCount === 0;
  }

  renderActiveFilterChips(doc, state, scopeDept);
}

function getOptionLabel(doc: Document, selector: string, value: string): string {
  const select = doc.querySelector<HTMLSelectElement>(selector);
  if (select) {
    const match = Array.from(select.options).find(
      (opt) => opt.value.toLowerCase() === value.toLowerCase()
    );
    if (match?.textContent) return match.textContent.trim();
  }
  return value;
}

function renderActiveFilterChips(doc: Document, state: FilterState, scopeDept: string): void {
  const container = doc.querySelector<HTMLElement>('[data-active-filters]');
  if (!container) return;

  const chips: Array<{ field: keyof FilterState; label: string }> = [];

  if (state.q.trim()) {
    chips.push({ field: 'q', label: `Search: “${state.q.trim()}”` });
  }
  if (!scopeDept && state.dept) {
    chips.push({
      field: 'dept',
      label: getOptionLabel(doc, '[data-filter-dept]', state.dept),
    });
  }
  if (state.view) {
    chips.push({
      field: 'view',
      label: VIEW_LABELS[state.view] ?? state.view,
    });
  }
  if (state.price) {
    chips.push({
      field: 'price',
      label: PRICE_LABELS[state.price] ?? state.price,
    });
  }
  if (state.city) {
    chips.push({
      field: 'city',
      label: getOptionLabel(doc, '[data-filter-city]', state.city),
    });
  }
  if (state.maker) {
    chips.push({
      field: 'maker',
      label: getOptionLabel(doc, '[data-filter-maker]', state.maker),
    });
  }
  if (state.sort && state.sort !== 'featured') {
    chips.push({
      field: 'sort',
      label: SORT_LABELS[state.sort] ?? state.sort,
    });
  }

  container.innerHTML = '';
  container.hidden = chips.length === 0;
  if (chips.length === 0) return;

  for (const chip of chips) {
    const btn = doc.createElement('button');
    btn.type = 'button';
    btn.className = 'active-filter-chip';
    btn.dataset.removeFilter = chip.field;
    btn.setAttribute('aria-label', `Remove filter: ${chip.label}`);

    const text = doc.createElement('span');
    text.textContent = chip.label;
    const close = doc.createElement('span');
    close.className = 'active-filter-chip-x';
    close.setAttribute('aria-hidden', 'true');
    close.textContent = '×';

    btn.append(text, close);
    container.appendChild(btn);
  }

  const clearAll = doc.createElement('button');
  clearAll.type = 'button';
  clearAll.className = 'active-filter-clear-all';
  clearAll.dataset.resetFilters = '';
  clearAll.textContent = 'Clear all';
  container.appendChild(clearAll);
}

function matchesPrice(rawPrice: string | undefined, range: string): boolean {
  if (!range) return true;
  if (range === 'unlisted') return !rawPrice;
  const amount = rawPrice ? Number(rawPrice) : NaN;
  if (Number.isNaN(amount)) return false;
  switch (range) {
    case 'under-500': return amount <= 500;
    case '500-1500': return amount > 500 && amount <= 1500;
    case '1500-3000': return amount > 1500 && amount <= 3000;
    case 'over-3000': return amount > 3000;
    default: return true;
  }
}

function applyFilterToDocument(
  doc: Document,
  state: FilterState,
  options: { resetBatch?: boolean } = {}
): number {
  const grid = doc.querySelector<HTMLElement>('[data-product-grid]');
  if (!grid) return 0;

  if (options.resetBatch) {
    currentBatchLimit = BATCH_SIZE;
  }

  const scopeDept = getScopeDept(doc);
  const cards = Array.from(grid.querySelectorAll<HTMLElement>('[data-product-card]'));
  const terms = state.q.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const deptFilter = scopeDept ? '' : state.dept.toLowerCase();
  const cityFilter = state.city.toLowerCase();
  const makerFilter = state.maker.toLowerCase();

  const matching: HTMLElement[] = [];

  for (const card of cards) {
    const {
      name = '',
      maker = '',
      categoryLabel = '',
      department = '',
      category = '',
      city = '',
      price = '',
      isNew = 'false',
      staffPick = 'false',
    } = card.dataset;
    const searchableText = [name, maker, categoryLabel, department, city].join(' ');
    const matchQ = terms.every((term) => searchableText.includes(term));
    const matchDept = !deptFilter || department === deptFilter || category === deptFilter;
    const matchView =
      !state.view ||
      (state.view === 'new' && isNew === 'true') ||
      (state.view === 'staff-picks' && staffPick === 'true');
    const matchCity = !cityFilter || city === cityFilter;
    const matchMaker = !makerFilter || maker === makerFilter;
    const matchPrice = matchesPrice(price, state.price);

    if (matchQ && matchDept && matchView && matchCity && matchMaker && matchPrice) {
      matching.push(card);
    } else {
      card.hidden = true;
    }
  }

  // Sort matching cards cleanly inside a flat grid
  const isFlatGrid = grid.dataset.flatGrid === 'true';
  if (isFlatGrid) {
    const sortKey = state.sort || 'featured';
    matching.sort((a, b) => {
      if (sortKey === 'price-asc' || sortKey === 'price-desc') {
        const pa = a.dataset.price ? Number(a.dataset.price) : Infinity;
        const pb = b.dataset.price ? Number(b.dataset.price) : Infinity;
        if (sortKey === 'price-asc') return pa - pb;
        const dpa = a.dataset.price ? Number(a.dataset.price) : -Infinity;
        const dpb = b.dataset.price ? Number(b.dataset.price) : -Infinity;
        return dpb - dpa;
      }
      if (sortKey === 'name-asc') {
        return (a.dataset.name ?? '').localeCompare(b.dataset.name ?? '');
      }
      return Number(a.dataset.origIndex ?? 0) - Number(b.dataset.origIndex ?? 0);
    });

    const frag = doc.createDocumentFragment();
    matching.forEach((card, idx) => {
      card.hidden = idx >= currentBatchLimit;
      frag.appendChild(card);
    });
    // Append remaining hidden cards so they stay in DOM for subsequent filter changes
    cards.forEach((card) => {
      if (!matching.includes(card)) {
        frag.appendChild(card);
      }
    });
    grid.appendChild(frag);
  } else {
    matching.forEach((card) => {
      card.hidden = false;
    });
    for (const group of grid.querySelectorAll<HTMLElement>('[data-product-group]')) {
      group.hidden = !group.querySelector('[data-product-card]:not([hidden])');
    }
  }

  // Hide discovery shelves when filtering/searching so results jump straight up
  const shelvesWrap = doc.querySelector<HTMLElement>('[data-store-discovery]');
  if (shelvesWrap) {
    shelvesWrap.hidden = hasActiveFilters(state);
  }

  const countEl = doc.querySelector<HTMLElement>('[data-result-count]');
  if (countEl) {
    const shown = isFlatGrid ? Math.min(matching.length, currentBatchLimit) : matching.length;
    countEl.textContent =
      isFlatGrid && matching.length > shown
        ? `Showing ${shown} of ${matching.length} products`
        : `${matching.length} ${matching.length === 1 ? 'product' : 'products'}`;
  }

  const loadMoreWrap = doc.querySelector<HTMLElement>('[data-load-more-wrap]');
  const loadMoreBtn = doc.querySelector<HTMLButtonElement>('[data-load-more]');
  if (loadMoreWrap && loadMoreBtn) {
    const remaining = matching.length - currentBatchLimit;
    loadMoreWrap.hidden = !isFlatGrid || remaining <= 0;
    if (remaining > 0) {
      const nextChunk = Math.min(BATCH_SIZE, remaining);
      loadMoreBtn.textContent = `Load ${nextChunk} more (${remaining} remaining)`;
    }
  }

  const emptyState = doc.querySelector<HTMLElement>('[data-empty-state]');
  if (emptyState) {
    emptyState.hidden = matching.length > 0;
  }

  grid.hidden = matching.length === 0;
  return matching.length;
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
        window.scrollTo({ top: Math.max(0, window.scrollY + delta), behavior: 'auto' });
      }
    } else {
      window.scrollTo({ top: Math.max(0, snapshot.scrollY), behavior: 'auto' });
    }

    if (shouldFocus) {
      targetCard.querySelector<HTMLAnchorElement>('[data-catalog-link]')?.focus({ preventScroll: true });
    }
    return;
  }

  const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  window.scrollTo({ top: Math.min(Math.max(0, snapshot.scrollY), maxScroll), behavior: 'auto' });

  if (shouldFocus) {
    const firstVisibleLink = document.querySelector<HTMLAnchorElement>(
      '[data-product-card]:not([hidden]) [data-catalog-link]'
    );
    const searchInput = document.querySelector<HTMLInputElement>('[data-search-input]');
    (firstVisibleLink ?? searchInput)?.focus({ preventScroll: true });
  }
}

function initPromoCarousel(): void {
  const carousel = document.querySelector<HTMLElement>('[data-promo-carousel]');
  if (!carousel || carousel.dataset.promoBound === 'true') return;
  carousel.dataset.promoBound = 'true';

  const slides = Array.from(carousel.querySelectorAll<HTMLElement>('[data-promo-slide]'));
  const dots = Array.from(carousel.querySelectorAll<HTMLButtonElement>('[data-promo-dot]'));
  const prevBtn = carousel.querySelector<HTMLButtonElement>('[data-promo-prev]');
  const nextBtn = carousel.querySelector<HTMLButtonElement>('[data-promo-next]');
  const toggleBtn = carousel.querySelector<HTMLButtonElement>('[data-promo-toggle]');

  if (slides.length <= 1) return;

  let index = 0;
  let paused = prefersReducedMotion();
  let timer: number | undefined;

  const show = (nextIdx: number) => {
    index = (nextIdx + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.hidden = i !== index;
      slide.setAttribute('aria-hidden', i === index ? 'false' : 'true');
    });
    dots.forEach((dot, i) => {
      dot.setAttribute('aria-pressed', i === index ? 'true' : 'false');
    });
  };

  const syncToggle = () => {
    if (!toggleBtn) return;
    toggleBtn.textContent = paused ? 'Play' : 'Pause';
    toggleBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
  };

  const restartTimer = () => {
    if (timer) window.clearInterval(timer);
    if (!paused) {
      timer = window.setInterval(() => show(index + 1), 6000);
    }
  };

  prevBtn?.addEventListener('click', () => {
    show(index - 1);
    restartTimer();
  });
  nextBtn?.addEventListener('click', () => {
    show(index + 1);
    restartTimer();
  });
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      show(i);
      restartTimer();
    });
  });
  toggleBtn?.addEventListener('click', () => {
    paused = !paused;
    syncToggle();
    restartTimer();
  });

  carousel.addEventListener('mouseenter', () => {
    if (timer) window.clearInterval(timer);
  });
  carousel.addEventListener('mouseleave', restartTimer);
  carousel.addEventListener('focusin', () => {
    if (timer) window.clearInterval(timer);
  });
  carousel.addEventListener('focusout', restartTimer);

  show(0);
  syncToggle();
  restartTimer();
}

function initFilterSheet(): void {
  const sheet = document.querySelector<HTMLDialogElement>('[data-filter-sheet]');
  const openBtn = document.querySelector<HTMLButtonElement>('[data-filter-open]');
  const closeBtn = document.querySelector<HTMLButtonElement>('[data-filter-close]');
  if (!sheet || !openBtn || openBtn.dataset.sheetBound === 'true') return;

  openBtn.dataset.sheetBound = 'true';
  openBtn.addEventListener('click', () => {
    if (typeof sheet.showModal === 'function') {
      sheet.showModal();
    } else {
      sheet.setAttribute('open', '');
    }
  });
  closeBtn?.addEventListener('click', () => sheet.close());
  sheet.addEventListener('click', (event) => {
    if (event.target === sheet) sheet.close();
  });
}

export function initCatalogControls(): void {
  initStoreNav();
  initPromoCarousel();
  initFilterSheet();

  const grid = document.querySelector<HTMLElement>('[data-product-grid]');
  if (!grid) return;

  // Stamp original DOM order once for "Featured" sort
  if (grid.dataset.indexed !== 'true') {
    grid.dataset.indexed = 'true';
    Array.from(grid.querySelectorAll<HTMLElement>('[data-product-card]')).forEach((card, i) => {
      card.dataset.origIndex = String(i);
    });
  }

  const scopeDept = getScopeDept(document);

  const readCurrentState = (): FilterState => {
    const fromUrl = readFilters(new URL(window.location.href));
    return {
      q: document.querySelector<HTMLInputElement>('[data-search-input]')?.value ?? fromUrl.q,
      dept: scopeDept ? '' : (document.querySelector<HTMLSelectElement>('[data-filter-dept]')?.value ?? fromUrl.dept),
      view: fromUrl.view,
      price: document.querySelector<HTMLSelectElement>('[data-filter-price]')?.value ?? fromUrl.price,
      city: document.querySelector<HTMLSelectElement>('[data-filter-city]')?.value ?? fromUrl.city,
      maker: document.querySelector<HTMLSelectElement>('[data-filter-maker]')?.value ?? fromUrl.maker,
      sort: document.querySelector<HTMLSelectElement>('[data-filter-sort]')?.value ?? fromUrl.sort,
    };
  };

  const applyAndSync = (
    next: FilterState,
    resetBatch = true,
    historyMode: 'replace' | 'push' = 'replace'
  ) => {
    updateUrlState(next, historyMode);
    syncControlsDom(document, next);
    applyFilterToDocument(document, next, { resetBatch });
  };

  const urlState = readFilters(new URL(window.location.href));
  syncControlsDom(document, urlState);
  applyFilterToDocument(document, urlState, { resetBatch: true });

  const searchInput = document.querySelector<HTMLInputElement>('[data-search-input]');
  if (searchInput && searchInput.dataset.catalogBound !== 'true') {
    searchInput.dataset.catalogBound = 'true';
    searchInput.addEventListener('input', () => {
      applyAndSync(readCurrentState(), true, 'replace');
    });
  }

  const bindSelects = (selector: string, field: keyof FilterState) => {
    document.querySelectorAll<HTMLSelectElement>(selector).forEach((el) => {
      if (el.dataset.catalogBound === 'true') return;
      el.dataset.catalogBound = 'true';
      el.addEventListener('change', () => {
        if (field === 'dept' && scopeDept) {
          const nextDept = el.value;
          if (nextDept === scopeDept) return;
          const sheet = document.querySelector<HTMLDialogElement>('[data-filter-sheet]');
          if (sheet?.open) sheet.close();
          const targetUrl = nextDept ? categoryPath(nextDept) : catalogPath;
          navigate(targetUrl).catch(() => {
            window.location.assign(targetUrl);
          });
          return;
        }
        const next = readCurrentState();
        next[field] = el.value;
        applyAndSync(next, true, 'push');
      });
    });
  };

  bindSelects('[data-filter-dept]', 'dept');
  bindSelects('[data-filter-price]', 'price');
  bindSelects('[data-filter-city]', 'city');
  bindSelects('[data-filter-maker]', 'maker');
  bindSelects('[data-filter-sort]', 'sort');

  const clearBtn = document.querySelector<HTMLButtonElement>('[data-search-clear]');
  if (clearBtn && clearBtn.dataset.catalogBound !== 'true') {
    clearBtn.dataset.catalogBound = 'true';
    clearBtn.addEventListener('click', () => {
      const next = readCurrentState();
      next.q = '';
      applyAndSync(next, true, 'replace');
      searchInput?.focus({ preventScroll: true });
    });
  }

  // Event delegation for active filter chips & dynamically rendered Clear all
  const chipsBar = document.querySelector<HTMLElement>('[data-active-filters]');
  if (chipsBar && chipsBar.dataset.catalogBound !== 'true') {
    chipsBar.dataset.catalogBound = 'true';
    chipsBar.addEventListener('click', (event) => {
      const target = event.target as HTMLElement | null;
      const removeBtn = target?.closest<HTMLButtonElement>('[data-remove-filter]');
      if (removeBtn) {
        const field = removeBtn.dataset.removeFilter as keyof FilterState | undefined;
        if (!field) return;
        const next = readCurrentState();
        next[field] = field === 'sort' ? 'featured' : '';
        applyAndSync(next, true, 'push');
        return;
      }
      const clearAllBtn = target?.closest<HTMLButtonElement>('[data-reset-filters]');
      if (clearAllBtn) {
        applyAndSync(
          { q: '', dept: '', view: '', price: '', city: '', maker: '', sort: 'featured' },
          true,
          'push'
        );
        searchInput?.focus({ preventScroll: true });
      }
    });
  }

  document.querySelectorAll<HTMLButtonElement>('[data-reset-filters]').forEach((btn) => {
    if (btn.closest('[data-active-filters]')) return;
    if (btn.dataset.catalogBound === 'true') return;
    btn.dataset.catalogBound = 'true';
    btn.addEventListener('click', () => {
      applyAndSync(
        { q: '', dept: '', view: '', price: '', city: '', maker: '', sort: 'featured' },
        true,
        'push'
      );
      searchInput?.focus({ preventScroll: true });
    });
  });

  const loadMoreBtn = document.querySelector<HTMLButtonElement>('[data-load-more]');
  if (loadMoreBtn && loadMoreBtn.dataset.catalogBound !== 'true') {
    loadMoreBtn.dataset.catalogBound = 'true';
    loadMoreBtn.addEventListener('click', () => {
      currentBatchLimit += BATCH_SIZE;
      applyFilterToDocument(document, readCurrentState(), { resetBatch: false });
    });
  }
}

export function registerCatalogLifecycle(): void {
  if (listenersRegistered) return;
  listenersRegistered = true;

  registerStoreNavLifecycle();

  document.addEventListener('astro:before-preparation', (event) => {
    const navEvent = event as unknown as { from?: URL; to?: URL };
    if (!navEvent.from || !navEvent.to) return;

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
    if (!swapEvent.newDocument || !swapEvent.to) return;

    pendingReturnSnapshot = null;
    if (isProductBrowsePath(swapEvent.to.pathname)) {
      const state = readFilters(swapEvent.to);
      syncControlsDom(swapEvent.newDocument, state);
      applyFilterToDocument(swapEvent.newDocument, state, { resetBatch: false });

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
      const state = readFilters(new URL(window.location.href));
      syncControlsDom(document, state);
      applyFilterToDocument(document, state, { resetBatch: false });
    }
  });
}
