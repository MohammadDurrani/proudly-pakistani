import { navigate } from 'astro:transitions/client';
import { catalogPath } from './catalog-routes';

interface Point {
  x: number;
  y: number;
}

const DESKTOP_MQ = '(min-width: 768px)';
const HOVER_OPEN_DELAY_MS = 350;
const HOVER_CLOSE_DELAY_MS = 220;
const AIM_DELAY_MS = 280;
const SCROLL_HIDE_THRESHOLD = 48;
const SCROLL_DELTA_MIN = 8;

let lifecycleRegistered = false;
let scrollHandler: (() => void) | null = null;
let keydownHandler: ((event: KeyboardEvent) => void) | null = null;
let lastPointerPoints: Point[] = [];
let openTimer: number | undefined;
let closeTimer: number | undefined;
let aimTimer: number | undefined;
let activeMobileDeptButton: HTMLButtonElement | null = null;

function isDesktop(): boolean {
  return typeof window !== 'undefined' && window.matchMedia(DESKTOP_MQ).matches;
}

function clearTimers(): void {
  if (openTimer) {
    window.clearTimeout(openTimer);
    openTimer = undefined;
  }
  if (closeTimer) {
    window.clearTimeout(closeTimer);
    closeTimer = undefined;
  }
  if (aimTimer) {
    window.clearTimeout(aimTimer);
    aimTimer = undefined;
  }
}

function crossSign(p1: Point, p2: Point, p3: Point): number {
  return (p1.x - p3.x) * (p2.y - p3.y) - (p2.x - p3.x) * (p1.y - p3.y);
}

function isPointInTriangle(pt: Point, a: Point, b: Point, c: Point): boolean {
  const d1 = crossSign(pt, a, b);
  const d2 = crossSign(pt, b, c);
  const d3 = crossSign(pt, c, a);
  const hasNeg = d1 < 0 || d2 < 0 || d3 < 0;
  const hasPos = d1 > 0 || d2 > 0 || d3 > 0;
  return !(hasNeg && hasPos);
}

function isAimingAtSubmenu(deptList: HTMLElement): boolean {
  if (lastPointerPoints.length < 2) return false;
  const prev = lastPointerPoints[0];
  const curr = lastPointerPoints[lastPointerPoints.length - 1];
  if (curr.x <= prev.x) return false;

  const rect = deptList.getBoundingClientRect();
  const upperRight: Point = { x: rect.right + 16, y: rect.top - 24 };
  const lowerRight: Point = { x: rect.right + 16, y: rect.bottom + 24 };
  return isPointInTriangle(curr, prev, upperRight, lowerRight);
}

function setActiveFlyoutDept(flyout: HTMLElement, deptId: string): void {
  flyout.querySelectorAll<HTMLElement>('[data-flyout-dept-item]').forEach((item) => {
    const active = item.dataset.flyoutDeptItem === deptId;
    item.dataset.active = active ? 'true' : 'false';
    item.setAttribute('aria-expanded', active ? 'true' : 'false');
  });
  flyout.querySelectorAll<HTMLElement>('[data-flyout-panel]').forEach((panel) => {
    panel.hidden = panel.dataset.flyoutPanel !== deptId;
  });
}

function isMenuOpen(): boolean {
  const flyout = document.querySelector<HTMLElement>('[data-dept-flyout]');
  const drawer = document.querySelector<HTMLElement>('[data-mobile-dept-drawer]');
  return Boolean((flyout && !flyout.hidden) || (drawer && !drawer.hidden));
}

function closeAllMenus(returnFocus = false): void {
  clearTimers();
  const trigger = document.querySelector<HTMLButtonElement>('[data-dept-menu-trigger]');
  const flyout = document.querySelector<HTMLElement>('[data-dept-flyout]');
  const backdrop = document.querySelector<HTMLElement>('[data-dept-backdrop]');
  const drawer = document.querySelector<HTMLElement>('[data-mobile-dept-drawer]');

  const wasOpen = Boolean((flyout && !flyout.hidden) || (drawer && !drawer.hidden));

  if (flyout) flyout.hidden = true;
  if (backdrop) backdrop.hidden = true;
  if (drawer) {
    drawer.hidden = true;
    resetMobileDrawer(drawer);
  }
  if (trigger) {
    trigger.setAttribute('aria-expanded', 'false');
  }
  document.documentElement.style.overflow = '';

  if (returnFocus && wasOpen && trigger) {
    trigger.focus({ preventScroll: true });
  }
}

function resetMobileDrawer(drawer: HTMLElement): void {
  const deptsScreen = drawer.querySelector<HTMLElement>('[data-mobile-screen-depts]');
  const backBtn = drawer.querySelector<HTMLButtonElement>('[data-mobile-drawer-back]');
  const titleEl = drawer.querySelector<HTMLElement>('[data-mobile-drawer-title]');
  if (deptsScreen) deptsScreen.hidden = false;
  drawer.querySelectorAll<HTMLElement>('[data-mobile-screen-sub]').forEach((el) => {
    el.hidden = true;
  });
  if (backBtn) backBtn.hidden = true;
  if (titleEl) titleEl.textContent = 'All departments';
  activeMobileDeptButton = null;
}

function openDesktopFlyout(): void {
  clearTimers();
  const trigger = document.querySelector<HTMLButtonElement>('[data-dept-menu-trigger]');
  const flyout = document.querySelector<HTMLElement>('[data-dept-flyout]');
  const backdrop = document.querySelector<HTMLElement>('[data-dept-backdrop]');
  const header = document.querySelector<HTMLElement>('[data-store-header]');
  if (!trigger || !flyout) return;

  if (header) header.dataset.stripHidden = 'false';
  flyout.hidden = false;
  if (backdrop) backdrop.hidden = false;
  trigger.setAttribute('aria-expanded', 'true');
}

function openMobileDrawer(): void {
  clearTimers();
  const trigger = document.querySelector<HTMLButtonElement>('[data-dept-menu-trigger]');
  const drawer = document.querySelector<HTMLElement>('[data-mobile-dept-drawer]');
  if (!trigger || !drawer) return;

  resetMobileDrawer(drawer);
  drawer.hidden = false;
  trigger.setAttribute('aria-expanded', 'true');
  document.documentElement.style.overflow = 'hidden';

  const closeBtn = drawer.querySelector<HTMLButtonElement>('[data-mobile-drawer-close]');
  closeBtn?.focus({ preventScroll: true });
}

function initScrollStripHide(header: HTMLElement): void {
  if (scrollHandler) {
    window.removeEventListener('scroll', scrollHandler);
    scrollHandler = null;
  }

  let lastY = window.scrollY;
  let ticking = false;

  const update = () => {
    ticking = false;
    const currentY = window.scrollY;

    if (
      isMenuOpen() ||
      currentY <= SCROLL_HIDE_THRESHOLD ||
      header.querySelector('[data-dept-strip]:focus-within')
    ) {
      header.dataset.stripHidden = 'false';
      lastY = currentY;
      return;
    }

    const delta = currentY - lastY;
    if (Math.abs(delta) < SCROLL_DELTA_MIN) return;

    header.dataset.stripHidden = delta > 0 ? 'true' : 'false';
    lastY = currentY;
  };

  scrollHandler = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  };

  window.addEventListener('scroll', scrollHandler, { passive: true });
}

function initSearchForm(header: HTMLElement): void {
  const form = header.querySelector<HTMLFormElement>('[data-store-search-form]');
  if (!form || form.dataset.navBound === 'true') return;
  form.dataset.navBound = 'true';

  const input = form.querySelector<HTMLInputElement>('[data-search-input]');
  const clearBtn = form.querySelector<HTMLButtonElement>('[data-search-clear]');

  if (form.dataset.liveSearch !== 'true' && input) {
    const syncClear = () => {
      if (clearBtn) clearBtn.hidden = input.value.trim().length === 0;
    };
    input.addEventListener('input', syncClear);
    clearBtn?.addEventListener('click', () => {
      input.value = '';
      syncClear();
      input.focus({ preventScroll: true });
    });
    syncClear();
  }

  form.addEventListener('submit', (event) => {
    if (form.dataset.liveSearch === 'true') {
      event.preventDefault();
      input?.blur();
      return;
    }
    event.preventDefault();
    const q = input?.value.trim() ?? '';
    const target = q ? `${catalogPath}?q=${encodeURIComponent(q)}` : catalogPath;
    navigate(target).catch(() => window.location.assign(target));
  });
}

export function initStoreNav(): void {
  const header = document.querySelector<HTMLElement>('[data-store-header]');
  if (!header) return;

  initScrollStripHide(header);
  initSearchForm(header);

  // Scroll current department pill into view horizontally
  const activePill = header.querySelector<HTMLElement>('.strip-pill[aria-current="page"]');
  if (activePill) {
    activePill.scrollIntoView({ inline: 'nearest', block: 'nearest' });
  }

  const anchor = header.querySelector<HTMLElement>('[data-dept-menu-anchor]');
  const trigger = header.querySelector<HTMLButtonElement>('[data-dept-menu-trigger]');
  const flyout = header.querySelector<HTMLElement>('[data-dept-flyout]');
  const deptList = header.querySelector<HTMLElement>('[data-flyout-dept-list]');
  const backdrop = document.querySelector<HTMLElement>('[data-dept-backdrop]');
  const drawer = document.querySelector<HTMLElement>('[data-mobile-dept-drawer]');

  if (!trigger || trigger.dataset.navBound === 'true') return;
  trigger.dataset.navBound = 'true';

  // Click toggle (desktop & phone)
  trigger.addEventListener('click', () => {
    clearTimers();
    if (isDesktop()) {
      if (flyout && !flyout.hidden) {
        closeAllMenus(false);
      } else {
        openDesktopFlyout();
      }
    } else if (drawer && !drawer.hidden) {
      closeAllMenus(false);
    } else {
      openMobileDrawer();
    }
  });

  // Desktop hover intent (350ms open delay)
  if (anchor && flyout) {
    anchor.addEventListener('pointerenter', (event) => {
      if (!isDesktop() || event.pointerType !== 'mouse') return;
      if (closeTimer) {
        window.clearTimeout(closeTimer);
        closeTimer = undefined;
      }
      if (flyout.hidden && !openTimer) {
        openTimer = window.setTimeout(() => {
          openTimer = undefined;
          openDesktopFlyout();
        }, HOVER_OPEN_DELAY_MS);
      }
    });

    anchor.addEventListener('pointerleave', (event) => {
      if (!isDesktop() || event.pointerType !== 'mouse') return;
      if (openTimer) {
        window.clearTimeout(openTimer);
        openTimer = undefined;
      }
      if (!flyout.hidden) {
        closeTimer = window.setTimeout(() => {
          closeTimer = undefined;
          closeAllMenus(false);
        }, HOVER_CLOSE_DELAY_MS);
      }
    });

    backdrop?.addEventListener('click', () => closeAllMenus(true));

    // Safe-triangle diagonal pointer tracking inside left department list
    if (deptList) {
      deptList.addEventListener('pointermove', (event) => {
        if (event.pointerType !== 'mouse') return;
        lastPointerPoints.push({ x: event.clientX, y: event.clientY });
        if (lastPointerPoints.length > 4) {
          lastPointerPoints.shift();
        }
      });

      const deptItems = Array.from(
        deptList.querySelectorAll<HTMLAnchorElement>('[data-flyout-dept-item]'),
      );

      deptItems.forEach((item, idx) => {
        const deptId = item.dataset.flyoutDeptItem ?? '';

        item.addEventListener('pointerenter', (event) => {
          if (event.pointerType !== 'mouse') return;
          if (aimTimer) {
            window.clearTimeout(aimTimer);
            aimTimer = undefined;
          }

          if (isAimingAtSubmenu(deptList)) {
            aimTimer = window.setTimeout(() => {
              aimTimer = undefined;
              setActiveFlyoutDept(flyout, deptId);
            }, AIM_DELAY_MS);
          } else {
            setActiveFlyoutDept(flyout, deptId);
          }
        });

        item.addEventListener('focus', () => {
          setActiveFlyoutDept(flyout, deptId);
        });

        item.addEventListener('keydown', (event) => {
          if (event.key === 'ArrowDown') {
            event.preventDefault();
            deptItems[(idx + 1) % deptItems.length]?.focus();
          } else if (event.key === 'ArrowUp') {
            event.preventDefault();
            deptItems[(idx - 1 + deptItems.length) % deptItems.length]?.focus();
          } else if (event.key === 'Home') {
            event.preventDefault();
            deptItems[0]?.focus();
          } else if (event.key === 'End') {
            event.preventDefault();
            deptItems[deptItems.length - 1]?.focus();
          } else if (event.key === 'ArrowRight') {
            event.preventDefault();
            const panel = flyout.querySelector<HTMLElement>(
              `[data-flyout-panel="${CSS.escape(deptId)}"]`,
            );
            panel?.querySelector<HTMLAnchorElement>('a')?.focus();
          }
        });
      });

      // Allow ArrowLeft inside right panel to return focus to active dept item
      flyout.querySelectorAll<HTMLElement>('[data-flyout-panel]').forEach((panel) => {
        panel.addEventListener('keydown', (event) => {
          if (event.key === 'ArrowLeft') {
            const deptId = panel.dataset.flyoutPanel ?? '';
            const activeItem = deptList.querySelector<HTMLAnchorElement>(
              `[data-flyout-dept-item="${CSS.escape(deptId)}"]`,
            );
            if (activeItem) {
              event.preventDefault();
              activeItem.focus();
            }
          }
        });
      });
    }

    // Cancel pending aim switch if pointer enters right panel
    flyout.querySelector('[data-flyout-panels]')?.addEventListener('pointerenter', () => {
      if (aimTimer) {
        window.clearTimeout(aimTimer);
        aimTimer = undefined;
      }
    });

    // Keyboard open on trigger
    trigger.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown' && isDesktop()) {
        event.preventDefault();
        openDesktopFlyout();
        const firstDept =
          flyout.querySelector<HTMLAnchorElement>('[data-flyout-dept-item][data-active="true"]') ??
          flyout.querySelector<HTMLAnchorElement>('[data-flyout-dept-item]');
        firstDept?.focus();
      }
    });
  }

  // Mobile full-screen drill-down
  if (drawer && drawer.dataset.navBound !== 'true') {
    drawer.dataset.navBound = 'true';
    const closeBtn = drawer.querySelector<HTMLButtonElement>('[data-mobile-drawer-close]');
    const backBtn = drawer.querySelector<HTMLButtonElement>('[data-mobile-drawer-back]');
    const titleEl = drawer.querySelector<HTMLElement>('[data-mobile-drawer-title]');
    const deptsScreen = drawer.querySelector<HTMLElement>('[data-mobile-screen-depts]');

    closeBtn?.addEventListener('click', () => closeAllMenus(true));

    backBtn?.addEventListener('click', () => {
      const btnToFocus = activeMobileDeptButton;
      resetMobileDrawer(drawer);
      btnToFocus?.focus({ preventScroll: true });
    });

    drawer.querySelectorAll<HTMLButtonElement>('[data-mobile-open-dept]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const deptId = btn.dataset.mobileOpenDept ?? '';
        const subScreen = drawer.querySelector<HTMLElement>(
          `[data-mobile-screen-sub="${CSS.escape(deptId)}"]`,
        );
        if (!subScreen || !deptsScreen) return;
        activeMobileDeptButton = btn;
        deptsScreen.hidden = true;
        subScreen.hidden = false;
        if (backBtn) backBtn.hidden = false;
        if (titleEl) titleEl.textContent = subScreen.dataset.deptLabel ?? 'Department';
        backBtn?.focus({ preventScroll: true });
      });
    });

    drawer.querySelectorAll<HTMLAnchorElement>('a').forEach((link) => {
      link.addEventListener('click', () => closeAllMenus(false));
    });
  }

  // Global Escape handler (registered once)
  if (!keydownHandler) {
    keydownHandler = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isMenuOpen()) {
        event.preventDefault();
        closeAllMenus(true);
      }
    };
    document.addEventListener('keydown', keydownHandler);
  }
}

export function registerStoreNavLifecycle(): void {
  if (lifecycleRegistered) return;
  lifecycleRegistered = true;

  document.addEventListener('astro:before-preparation', () => {
    closeAllMenus(false);
  });

  document.addEventListener('astro:page-load', () => {
    initStoreNav();
  });
}
