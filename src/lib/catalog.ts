import {
  categories as baseCategories,
  products as baseProducts,
  type CategoryRecord,
  type IllustrationKey,
  type ProductRecord,
} from '../data/catalog';
import { demoDepartments, demoProducts } from '../data/demo-catalog';
import { featuredProductSlugs } from '../data/sourced-products';

const RESERVED_CATEGORY_IDS = new Set(['all']);

export const isDemoCatalogEnabled = (): boolean =>
  import.meta.env.PUBLIC_DEMO_CATALOG === 'true';

export interface ValidatedCatalog {
  isDemoMode: boolean;
  categories: CategoryRecord[];
  activeCategories: CategoryRecord[];
  categoryMap: Map<string, CategoryRecord>;
  products: ProductRecord[];
  publishedProducts: ProductRecord[];
  featuredProducts: ProductRecord[];
}

export interface CatalogSummary {
  totalCount: number;
  demoCount: number;
  realCount: number;
  allDemo: boolean;
  hasAnyDemo: boolean;
}

const cachedByMode = new Map<boolean, ValidatedCatalog>();

export function getValidatedCatalog(): ValidatedCatalog {
  const isDemoMode = isDemoCatalogEnabled();
  const cached = cachedByMode.get(isDemoMode);
  if (cached) {
    return cached;
  }

  const allCategories: CategoryRecord[] = isDemoMode
    ? [...baseCategories, ...demoDepartments.filter((d) => !baseCategories.some((b) => b.id === d.id))]
    : [...baseCategories];

  const allProducts: ProductRecord[] = isDemoMode
    ? [...baseProducts, ...demoProducts]
    : baseProducts.filter((product) => !product.isDemo);

  const categoryMap = new Map<string, CategoryRecord>();

  for (const category of allCategories) {
    const id = category.id.trim();
    if (!id) {
      throw new Error(
        `Catalog validation error in src/data/catalog.ts: Category "${category.label}" has an empty id.`
      );
    }
    if (RESERVED_CATEGORY_IDS.has(id.toLowerCase())) {
      throw new Error(
        `Catalog validation error in src/data/catalog.ts: Category id "${id}" is reserved for the UI "All" filter.`
      );
    }
    if (categoryMap.has(id)) {
      throw new Error(
        `Catalog validation error in src/data/catalog.ts: Duplicate category id "${id}". Each category id must be unique.`
      );
    }
    categoryMap.set(id, { ...category, id });
  }

  for (const category of categoryMap.values()) {
    if (!category.parentId) continue;
    const parent = categoryMap.get(category.parentId);
    if (!parent || parent.parentId) {
      throw new Error(`Catalog category "${category.id}" must reference a top-level department.`);
    }
  }

  const seenSlugs = new Set<string>();
  const populatedCategoryIds = new Set<string>();
  const publishedProducts = allProducts.filter((product) => !product.isDemo);

  for (const product of allProducts) {
    const slug = product.slug.trim();
    if (!slug) {
      throw new Error(
        `Catalog validation error: Product "${product.name}" has an empty slug.`
      );
    }
    if (seenSlugs.has(slug)) {
      throw new Error(
        `Catalog validation error: Duplicate product slug "${slug}". Each product slug must be unique.`
      );
    }
    seenSlugs.add(slug);

    if (!categoryMap.has(product.categoryId)) {
      throw new Error(
        `Catalog validation error: Product "${slug}" references undefined categoryId "${product.categoryId}".`
      );
    }

    if (isDemoMode || !product.isDemo) {
      populatedCategoryIds.add(product.categoryId);
      const parentId = categoryMap.get(product.categoryId)?.parentId;
      if (parentId) populatedCategoryIds.add(parentId);
    }
  }

  const publishedBySlug = new Map(publishedProducts.map((product) => [product.slug, product]));
  if (new Set(featuredProductSlugs).size !== featuredProductSlugs.length) {
    throw new Error('Each homepage feature must have a unique product slug.');
  }
  const featuredProducts = featuredProductSlugs.map((slug) => {
    const product = publishedBySlug.get(slug);
    if (!product) throw new Error(`Homepage feature "${slug}" must reference a published product.`);
    return product;
  });

  const activeCategories = allCategories.filter((category) =>
    populatedCategoryIds.has(category.id)
  );

  const result: ValidatedCatalog = {
    isDemoMode,
    categories: allCategories,
    activeCategories,
    categoryMap,
    products: allProducts,
    publishedProducts: isDemoMode ? allProducts : publishedProducts,
    featuredProducts,
  };

  cachedByMode.set(isDemoMode, result);
  return result;
}

export function getCatalogSummary(items: ProductRecord[]): CatalogSummary {
  const totalCount = items.length;
  const demoCount = items.filter((item) => item.isDemo).length;
  const realCount = totalCount - demoCount;
  return {
    totalCount,
    demoCount,
    realCount,
    allDemo: totalCount > 0 && demoCount === totalCount,
    hasAnyDemo: demoCount > 0,
  };
}

export function formatPkr(amountPkr: number): string {
  return `PKR ${Math.round(amountPkr).toLocaleString('en-US')}`;
}

export function getProductStage(product: ProductRecord): 1 | 2 | 3 | 4 {
  if (product.stage) {
    return product.stage;
  }
  let hash = 0;
  for (let i = 0; i < product.slug.length; i += 1) {
    hash = (hash * 31 + product.slug.charCodeAt(i)) >>> 0;
  }
  return ((hash % 4) + 1) as 1 | 2 | 3 | 4;
}

export function getProductIllustrationKey(
  product: ProductRecord,
  category?: CategoryRecord
): IllustrationKey {
  return product.illustration ?? category?.fallbackIllustration ?? 'generic';
}
