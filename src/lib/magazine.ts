import {
  MAGAZINE_NAV_TAGS,
  MIN_POSTS_FOR_TAG,
  dummyMagazinePosts,
  type GhostTag,
  type MagazinePost,
} from '../data/magazine-dummy';

export interface MagazineNavItem {
  slug: string;
  label: string;
  href: string;
  count: number;
  isLatest?: boolean;
}

export function getPublishedMagazinePosts(): MagazinePost[] {
  return [...dummyMagazinePosts]
    .filter((post) => post.status === 'published')
    .sort((a, b) => b.published_at.localeCompare(a.published_at));
}

export function getMagazinePostBySlug(slug: string): MagazinePost | undefined {
  return getPublishedMagazinePosts().find((post) => post.slug === slug);
}

export function getTagPostCounts(posts: MagazinePost[]): Map<string, number> {
  const counts = new Map<string, number>();
  for (const post of posts) {
    for (const tag of post.tags) {
      counts.set(tag.slug, (counts.get(tag.slug) ?? 0) + 1);
    }
  }
  return counts;
}

/**
 * Returns Row 2 navbar items in canonical order:
 * - "Latest" always shows.
 * - Each Ghost tag shows only if it has at least 3 published posts.
 */
export function getVisibleMagazineNavItems(
  posts: MagazinePost[] = getPublishedMagazinePosts()
): MagazineNavItem[] {
  const counts = getTagPostCounts(posts);
  const items: MagazineNavItem[] = [
    {
      slug: 'latest',
      label: 'Latest',
      href: '/magazine/',
      count: posts.length,
      isLatest: true,
    },
  ];

  for (const tag of MAGAZINE_NAV_TAGS) {
    const count = counts.get(tag.slug) ?? 0;
    if (count >= MIN_POSTS_FOR_TAG) {
      items.push({
        slug: tag.slug,
        label: tag.name,
        href: `/magazine/?tag=${encodeURIComponent(tag.slug)}`,
        count,
      });
    }
  }

  return items;
}

export function getAllMagazineTags(): GhostTag[] {
  return MAGAZINE_NAV_TAGS;
}

export function magazineArticlePath(slug: string): string {
  return `/magazine/${slug}/`;
}

export function formatMagazineDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
