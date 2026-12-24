export const catalogPath = '/store/';

export function categoryPath(categoryId: string): string {
  return `${catalogPath}category/${categoryId}/`;
}

export function productPath(slug: string): string {
  return `/products/${slug}/`;
}

export function getSlugFromProductPath(pathname: string): string | undefined {
  const storeMatch = /^\/store\/(?!category\/)([^/]+)\/?$/.exec(pathname)?.[1];
  if (storeMatch) return storeMatch;
  return /^\/products\/(?!category\/)([^/]+)\/?$/.exec(pathname)?.[1];
}

export function isProductBrowsePath(pathname: string): boolean {
  return (
    pathname === '/' ||
    /^\/store\/?$/.test(pathname) ||
    /^\/store\/category\/[^/]+\/?$/.test(pathname) ||
    /^\/products\/?$/.test(pathname) ||
    /^\/products\/category\/[^/]+\/?$/.test(pathname)
  );
}
