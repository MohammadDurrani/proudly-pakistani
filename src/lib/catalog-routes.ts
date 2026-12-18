export const catalogPath = '/products/';

export function categoryPath(categoryId: string): string {
  return `${catalogPath}category/${categoryId}/`;
}

export function getSlugFromProductPath(pathname: string): string | undefined {
  return /^\/products\/([^/]+)\/?$/.exec(pathname)?.[1];
}

export function isProductBrowsePath(pathname: string): boolean {
  return pathname === '/' ||
    /^\/products\/?$/.test(pathname) ||
    /^\/products\/category\/[^/]+\/?$/.test(pathname);
}
