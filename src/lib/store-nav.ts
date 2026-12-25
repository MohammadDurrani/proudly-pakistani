import type { CategoryRecord, IllustrationKey, ProductImage, ProductRecord } from '../data/catalog';
import { getProductIllustrationKey, getProductStage, getValidatedCatalog } from './catalog';
import { catalogPath, categoryPath } from './catalog-routes';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface StoreNavSubcategory {
  id: string;
  label: string;
  href: string;
  description?: string;
  count: number;
  image?: ProductImage;
  stage: 1 | 2 | 3 | 4;
  illustrationKey: IllustrationKey;
}

export interface StoreNavDepartment {
  id: string;
  label: string;
  href: string;
  description?: string;
  count: number;
  subcategories: StoreNavSubcategory[];
  image?: ProductImage;
  stage: 1 | 2 | 3 | 4;
  illustrationKey: IllustrationKey;
}

export interface StoreNavShortcut {
  id: 'new' | 'staff-picks' | 'under-500';
  label: string;
  href: string;
  count: number;
}

export interface StoreNavData {
  departments: StoreNavDepartment[];
  shortcuts: StoreNavShortcut[];
  featuredSlugs: string[];
}

function pickRepresentativeProduct(
  items: ProductRecord[],
): ProductRecord | undefined {
  return items.find((p) => p.images && p.images.length > 0) ?? items[0];
}

function toVisual(
  category: CategoryRecord,
  items: ProductRecord[],
): Pick<StoreNavSubcategory, 'image' | 'stage' | 'illustrationKey'> {
  const rep = pickRepresentativeProduct(items);
  return {
    image: rep?.images?.[0],
    stage: rep ? getProductStage(rep) : 1,
    illustrationKey: rep
      ? getProductIllustrationKey(rep, category)
      : (category.fallbackIllustration ?? 'generic'),
  };
}

export function getStoreNavData(): StoreNavData {
  const { activeCategories, publishedProducts, featuredProducts } = getValidatedCatalog();
  const featuredSlugs = featuredProducts.map((p) => p.slug);
  const featuredSlugSet = new Set(featuredSlugs);

  const productsByCategory = new Map<string, ProductRecord[]>();
  for (const product of publishedProducts) {
    const list = productsByCategory.get(product.categoryId);
    if (list) {
      list.push(product);
    } else {
      productsByCategory.set(product.categoryId, [product]);
    }
  }

  const subcategoriesByParent = new Map<string, CategoryRecord[]>();
  const topDepartments: CategoryRecord[] = [];

  for (const category of activeCategories) {
    if (category.parentId) {
      const list = subcategoriesByParent.get(category.parentId);
      if (list) {
        list.push(category);
      } else {
        subcategoriesByParent.set(category.parentId, [category]);
      }
    } else {
      topDepartments.push(category);
    }
  }

  const departments: StoreNavDepartment[] = topDepartments.map((dept) => {
    const rawSubs = subcategoriesByParent.get(dept.id) ?? [];
    const subcategories: StoreNavSubcategory[] = rawSubs.map((sub) => {
      const subItems = productsByCategory.get(sub.id) ?? [];
      return {
        id: sub.id,
        label: sub.label,
        href: categoryPath(sub.id),
        description: sub.description,
        count: subItems.length,
        ...toVisual(sub, subItems),
      };
    });

    const deptDirectItems = productsByCategory.get(dept.id) ?? [];
    const allDeptItems = [
      ...deptDirectItems,
      ...rawSubs.flatMap((sub) => productsByCategory.get(sub.id) ?? []),
    ];

    return {
      id: dept.id,
      label: dept.label,
      href: categoryPath(dept.id),
      description: dept.description,
      count: allDeptItems.length,
      subcategories,
      ...toVisual(dept, allDeptItems),
    };
  });

  const newCount = publishedProducts.filter((p) => p.isNew).length;
  const staffPickCount = publishedProducts.filter((p) => featuredSlugSet.has(p.slug)).length;
  const under500Count = publishedProducts.filter(
    (p) => p.price && p.price.amountPkr <= 500,
  ).length;

  const shortcuts: StoreNavShortcut[] = (
    [
      {
        id: 'new' as const,
        label: 'New this week',
        href: `${catalogPath}?view=new`,
        count: newCount,
      },
      {
        id: 'staff-picks' as const,
        label: 'Staff picks',
        href: `${catalogPath}?view=staff-picks`,
        count: staffPickCount,
      },
      {
        id: 'under-500' as const,
        label: 'Under Rs 500',
        href: `${catalogPath}?price=under-500`,
        count: under500Count,
      },
    ] satisfies StoreNavShortcut[]
  ).filter((s) => s.count > 0);

  return {
    departments,
    shortcuts,
    featuredSlugs,
  };
}

export function getCategoryBreadcrumbs(
  scope: CategoryRecord,
  categoryMap: Map<string, CategoryRecord>,
): BreadcrumbItem[] {
  const items: BreadcrumbItem[] = [{ label: 'Store', href: catalogPath }];
  if (scope.parentId) {
    const parent = categoryMap.get(scope.parentId);
    if (parent) {
      items.push({ label: parent.label, href: categoryPath(parent.id) });
    }
  }
  items.push({ label: scope.label });
  return items;
}

export function getProductBreadcrumbs(
  productName: string,
  category: CategoryRecord,
  categoryMap: Map<string, CategoryRecord>,
): BreadcrumbItem[] {
  const items: BreadcrumbItem[] = [{ label: 'Store', href: catalogPath }];
  if (category.parentId) {
    const parent = categoryMap.get(category.parentId);
    if (parent) {
      items.push({ label: parent.label, href: categoryPath(parent.id) });
    }
  }
  items.push({ label: category.label, href: categoryPath(category.id) });
  items.push({ label: productName });
  return items;
}
