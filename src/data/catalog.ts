import { sourcedProducts } from './sourced-products';

/**
 * ProudlyPakistani Catalog Data
 * -----------------------------
 * Edit this file to add, update, or remove categories and products.
 * Demo catalog entries live separately in `src/data/demo-catalog.ts` and are
 * included ONLY when `PUBLIC_DEMO_CATALOG=true`.
 */

export type IllustrationKey =
  | 'food-drink'
  | 'home-kitchen'
  | 'personal-care'
  | 'clothing-accessories'
  | 'sport-outdoors'
  | 'stationery'
  | 'generic';

export interface CategoryRecord {
  /** Stable URL/filter identifier (lowercase kebab-case, never "all"). */
  id: string;
  /** Human-readable label shown in filter chips, search, and detail metadata. */
  label: string;
  /** Parent department for a more specific product category. */
  parentId?: string;
  description?: string;
  /** Optional fallback two-tone illustration key when a product has no photo. */
  fallbackIllustration?: IllustrationKey;
}

export interface ProductImage {
  /** Path relative to `public/` (for example, "/product-images/item.jpg"). */
  src: string;
  /** Descriptive alt text for accessibility. */
  alt: string;
  /**
   * "cover" for full-bleed studio photographs;
   * "contain" for packaging or silhouettes that need ~12% breathing room.
   */
  fit?: 'cover' | 'contain';
  /** Blend an opaque white photo background into the product stage. */
  blendWithStage?: boolean;
  /** CSS object-position value (defaults to "50% 50%"). */
  objectPosition?: string;
}

export interface ProductPrice {
  /** Whole PKR integer (for example, 2450). */
  amountPkr: number;
  /** ISO date (YYYY-MM-DD) when a real price was checked; optional for demo entries. */
  checkedDate?: string;
}

export interface ProductComparison {
  /** Plain-language comparison with an alternative at the same evidence level. */
  text: string;
  /** Supporting source URL required for named imported alternatives on real entries. */
  sourceUrl?: string;
}

export interface OriginEvidence {
  /** Use a narrower label when the source supports a different type of origin claim. */
  label?: string;
  /** Specific sourcing or manufacturing note for this product. */
  statement: string;
  /** Source URL supporting the "Made in Pakistan" claim for this product. */
  sourceUrl: string;
  /** ISO date (YYYY-MM-DD) when the manufacturing evidence was checked. */
  checkedDate: string;
}

export interface ProductRecord {
  /** Stable URL slug for `/store/[slug]/`. Keep unchanged even if `name` changes. */
  slug: string;
  /** Display name of the product. */
  name: string;
  /** Maker, workshop, or brand name. */
  maker: string;
  /** Must match an existing `id` in `categories`. */
  categoryId: string;
  /** Independent 1–2 sentence editorial verdict. */
  verdict: string;
  /** Mark `true` for fictional sample records; set `false` for verified real products. */
  isDemo: boolean;
  /** City or town associated with the product or maker. */
  city?: string;
  /** Exact format covered by this listing. */
  size?: string;
  /** Specific qualities, materials, or construction details explaining the pick. */
  whyItMadeTheList?: string;
  /** One candid trade-off in ordinary language. */
  drawback?: string;
  /** Genuine external purchase URL (omit on demo entries). */
  buyUrl?: string;
  buyLabel?: string;
  productSourceUrl?: string;
  /** Local images; first image is the primary card and transition image. */
  images?: ProductImage[];
  /** PKR price info. Demo prices are automatically prefixed with "Demo". */
  price?: ProductPrice;
  /** Useful alternative or comparison. */
  comparison?: ProductComparison;
  /** Confirmed manufacturing evidence (omit on demo entries). */
  originEvidence?: OriginEvidence;
  /** Optional explicit two-tone illustration key when `images` is omitted. */
  illustration?: IllustrationKey;
  /** Optional stage tint (1–4) for consistent backdrop variation. */
  stage?: 1 | 2 | 3 | 4;
  /** Optional marker for the "New this week" shelf. */
  isNew?: boolean;
}

export const categories: CategoryRecord[] = [
  {
    id: 'pantry',
    label: 'Pantry',
    description: 'Sauces and dips, spice mixes, and staples for cooking.',
    fallbackIllustration: 'food-drink',
  },
  {
    id: 'sauces-dips',
    label: 'Sauces & Dips',
    parentId: 'pantry',
    description: 'Condiments for dipping, dressing and glazing.',
    fallbackIllustration: 'food-drink',
  },
  {
    id: 'spice-mixes',
    label: 'Spice Mixes',
    parentId: 'pantry',
    fallbackIllustration: 'food-drink',
  },
  {
    id: 'rice-pasta',
    label: 'Rice & Pasta',
    parentId: 'pantry',
    fallbackIllustration: 'food-drink',
  },
  {
    id: 'breakfast',
    label: 'Breakfast & Spreads',
    parentId: 'pantry',
    description: 'Peanut butter, chocolate spreads, and savoury spreads.',
    fallbackIllustration: 'food-drink',
  },
  {
    id: 'snacks-drinks',
    label: 'Snacks & Drinks',
    description: 'Tea, coffee, chocolate, crisps, and drinks.',
    fallbackIllustration: 'food-drink',
  },
  {
    id: 'tea-coffee',
    label: 'Tea & Coffee',
    parentId: 'snacks-drinks',
    fallbackIllustration: 'food-drink',
  },
  {
    id: 'chocolate',
    label: 'Chocolate',
    parentId: 'snacks-drinks',
    fallbackIllustration: 'food-drink',
  },
  {
    id: 'snacks',
    label: 'Snacks',
    parentId: 'snacks-drinks',
    fallbackIllustration: 'food-drink',
  },
  {
    id: 'drinks',
    label: 'Drinks',
    parentId: 'snacks-drinks',
    fallbackIllustration: 'food-drink',
  },
  {
    id: 'food-drink',
    label: 'Fresh & Frozen',
    description: 'Dairy, ice cream, and frozen staples.',
    fallbackIllustration: 'food-drink',
  },
  {
    id: 'dairy',
    label: 'Dairy',
    parentId: 'food-drink',
    fallbackIllustration: 'food-drink',
  },
  {
    id: 'frozen-food',
    label: 'Frozen Food',
    parentId: 'food-drink',
    fallbackIllustration: 'food-drink',
  },
  {
    id: 'home-kitchen',
    label: 'Home & Kitchen',
    description: 'Cookware, household cleaning, bedding, lighting, and appliances.',
    fallbackIllustration: 'home-kitchen',
  },
  {
    id: 'cookware',
    label: 'Cookware',
    parentId: 'home-kitchen',
    fallbackIllustration: 'home-kitchen',
  },
  {
    id: 'laundry',
    label: 'Laundry',
    parentId: 'home-kitchen',
    fallbackIllustration: 'home-kitchen',
  },
  {
    id: 'dishwashing',
    label: 'Dishwashing',
    parentId: 'home-kitchen',
    fallbackIllustration: 'home-kitchen',
  },
  {
    id: 'bathroom',
    label: 'Bathroom',
    parentId: 'home-kitchen',
    fallbackIllustration: 'home-kitchen',
  },
  {
    id: 'bedding',
    label: 'Bedding',
    parentId: 'home-kitchen',
    fallbackIllustration: 'home-kitchen',
  },
  {
    id: 'lighting-cooling',
    label: 'Lighting & Cooling',
    parentId: 'home-kitchen',
    fallbackIllustration: 'generic',
  },
  {
    id: 'appliances',
    label: 'Appliances',
    parentId: 'home-kitchen',
    fallbackIllustration: 'generic',
  },
  {
    id: 'personal-care',
    label: 'Personal Care',
    description: 'Grooming, skincare, and everyday personal care.',
    fallbackIllustration: 'personal-care',
  },
  {
    id: 'clothing-accessories',
    label: 'Clothing & Accessories',
    description: 'Bags, organisers, and footwear.',
    fallbackIllustration: 'clothing-accessories',
  },
  {
    id: 'bags',
    label: 'Bags & Organisers',
    parentId: 'clothing-accessories',
    fallbackIllustration: 'clothing-accessories',
  },
  {
    id: 'footwear',
    label: 'Footwear',
    parentId: 'clothing-accessories',
    fallbackIllustration: 'clothing-accessories',
  },
  {
    id: 'sport-outdoors',
    label: 'Sport & Outdoors',
    fallbackIllustration: 'sport-outdoors',
  },
  {
    id: 'stationery',
    label: 'Stationery',
    description: 'Pens and everyday writing tools.',
    fallbackIllustration: 'stationery',
  },
  {
    id: 'pets',
    label: 'Pets',
    description: 'Everyday supplies for pets.',
    fallbackIllustration: 'generic',
  },
  {
    id: 'automotive',
    label: 'Automotive',
    description: 'Batteries and vehicle essentials.',
    fallbackIllustration: 'generic',
  },
];

export const products: ProductRecord[] = [
  ...sourcedProducts,
];
