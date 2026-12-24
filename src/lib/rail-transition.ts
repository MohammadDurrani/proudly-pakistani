import { navigate } from 'astro:transitions/client';

let railListenersRegistered = false;
let activeCircle: {
  x: number;
  y: number;
  maxRadius: number;
  color: string;
} | null = null;
let isAnimatingOut = false;

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function getSectionFromPath(pathname: string): string {
  if (pathname === '/') return 'home';
  if (pathname.startsWith('/store') || pathname.startsWith('/products')) return 'store';
  if (pathname.startsWith('/magazine')) return 'magazine';
  if (pathname.startsWith('/learn')) return 'learn';
  if (pathname.startsWith('/tools')) return 'tools';
  return 'none';
}

export function syncRailActiveState(): void {
  const current = getSectionFromPath(window.location.pathname);
  const homeLink = document.querySelector<HTMLAnchorElement>('[data-rail-home]');
  if (homeLink) {
    if (current === 'home') {
      homeLink.setAttribute('aria-current', 'page');
    } else {
      homeLink.removeAttribute('aria-current');
    }
  }
  document.querySelectorAll<HTMLAnchorElement>('[data-rail-link]').forEach((link) => {
    const section = link.dataset.section;
    if (section === current) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

function runCircleReveal(): void {
  if (!activeCircle || isAnimatingOut) return;
  const overlay = document.getElementById('pp-circle-overlay');
  if (!overlay) {
    activeCircle = null;
    delete document.documentElement.dataset.circleTransition;
    return;
  }

  isAnimatingOut = true;
  const { x, y, maxRadius } = activeCircle;

  if (prefersReducedMotion()) {
    overlay.style.opacity = '0';
    overlay.style.clipPath = `circle(0px at ${x}px ${y}px)`;
    activeCircle = null;
    isAnimatingOut = false;
    delete document.documentElement.dataset.circleTransition;
    return;
  }

  const anim = overlay.animate(
    [
      { clipPath: `circle(${maxRadius}px at ${x}px ${y}px)`, opacity: 1 },
      { clipPath: `circle(0px at ${x}px ${y}px)`, opacity: 1 },
    ],
    {
      duration: 260,
      easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
      fill: 'forwards',
    }
  );

  anim.onfinish = () => {
    overlay.style.opacity = '0';
    overlay.style.clipPath = `circle(0px at ${x}px ${y}px)`;
    anim.cancel();
    activeCircle = null;
    isAnimatingOut = false;
    delete document.documentElement.dataset.circleTransition;
  };
}

function handleRailClick(event: MouseEvent): void {
  const target = event.target as HTMLElement | null;
  const link = target?.closest<HTMLAnchorElement>('[data-rail-link]');
  if (!link) return;

  // Respect modified clicks (new tab, context menu, etc.)
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return;
  }

  const href = link.getAttribute('href');
  if (!href) return;

  const destination = new URL(href, window.location.href);
  if (
    destination.origin === window.location.origin &&
    destination.pathname === window.location.pathname &&
    destination.search === window.location.search
  ) {
    event.preventDefault();
    return;
  }

  if (prefersReducedMotion()) {
    return; // Instant navigation via Astro ClientRouter
  }

  const overlay = document.getElementById('pp-circle-overlay');
  if (!overlay) return;

  event.preventDefault();

  const rect = link.getBoundingClientRect();
  const x = event.clientX || rect.left + rect.width / 2;
  const y = event.clientY || rect.top + rect.height / 2;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const maxRadius = Math.hypot(Math.max(x, vw - x), Math.max(y, vh - y)) + 8;
  const color = link.dataset.sectionColor ?? '#1F2A5C';

  activeCircle = { x, y, maxRadius, color };
  isAnimatingOut = false;
  document.documentElement.dataset.circleTransition = 'true';

  overlay.style.backgroundColor = color;
  overlay.style.opacity = '1';
  overlay.style.clipPath = `circle(0px at ${x}px ${y}px)`;

  const anim = overlay.animate(
    [
      { clipPath: `circle(0px at ${x}px ${y}px)` },
      { clipPath: `circle(${maxRadius}px at ${x}px ${y}px)` },
    ],
    {
      duration: 240,
      easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
      fill: 'forwards',
    }
  );

  anim.onfinish = () => {
    overlay.style.clipPath = `circle(${maxRadius}px at ${x}px ${y}px)`;
    anim.cancel();
    navigate(href, { history: 'push' });
  };
}

export function registerRailLifecycle(): void {
  syncRailActiveState();

  if (railListenersRegistered) return;
  railListenersRegistered = true;

  document.addEventListener('click', handleRailClick);

  document.addEventListener('astro:page-load', () => {
    syncRailActiveState();
    if (activeCircle) {
      // Allow new DOM to paint under the solid colour circle before revealing
      requestAnimationFrame(() => runCircleReveal());
    }
  });

  // Safety cleanup if a navigation is cancelled or traversed via Back/Forward
  document.addEventListener('astro:before-preparation', (event) => {
    const navEvent = event as unknown as { navigationType?: string };
    if (navEvent.navigationType === 'traverse') {
      const overlay = document.getElementById('pp-circle-overlay');
      if (overlay) {
        overlay.style.opacity = '0';
      }
      activeCircle = null;
      isAnimatingOut = false;
      delete document.documentElement.dataset.circleTransition;
    }
  });
}
