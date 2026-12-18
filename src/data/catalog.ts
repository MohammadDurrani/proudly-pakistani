import { sourcedProducts } from './sourced-products';

/**
 * ProudlyPakistani Catalog Data
 * -----------------------------
 * Edit this file to add, update, or remove categories and products.
 *
 * Routine publishing workflow:
 * 1. Add or edit a category in `categories` (keep `id` unique and never use "all").
 * 2. Add or edit a product in `products` (keep `slug` unique and `categoryId` matching a category `id`).
 * 3. Place product photos inside `public/products/` and reference them as `/products/filename.webp` (or `.jpg` / `.png` / `.svg`).
 * 4. Run `npm run check` and `npm run build` to validate records and generate the static catalog in `dist/`.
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
  /** Path relative to `public/` (for example, "/products/item.jpg"). */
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
  /** Stable URL slug for `/products/[slug]/`. Keep unchanged even if `name` changes. */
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
  /** PKR price info. Demo prices are automatically prefixed with "Sample". */
  price?: ProductPrice;
  /** Useful alternative or comparison. */
  comparison?: ProductComparison;
  /** Confirmed manufacturing evidence (omit on demo entries). */
  originEvidence?: OriginEvidence;
  /** Optional explicit two-tone illustration key when `images` is omitted. */
  illustration?: IllustrationKey;
  /** Optional stage tint (1–4) for consistent backdrop variation. */
  stage?: 1 | 2 | 3 | 4;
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
    id: 'snacks-drinks',
    label: 'Snacks & Drinks',
    description: 'Tea, coffee, and things to have with them.',
    fallbackIllustration: 'food-drink',
  },
  {
    id: 'tea-coffee',
    label: 'Tea & Coffee',
    parentId: 'snacks-drinks',
    fallbackIllustration: 'food-drink',
  },
  {
    id: 'food-drink',
    label: 'Food & Drink',
    fallbackIllustration: 'food-drink',
  },
  {
    id: 'home-kitchen',
    label: 'Home & Kitchen',
    description: 'Cookware and practical goods for the home.',
    fallbackIllustration: 'home-kitchen',
  },
  {
    id: 'cookware',
    label: 'Cookware',
    parentId: 'home-kitchen',
    fallbackIllustration: 'home-kitchen',
  },
  {
    id: 'personal-care',
    label: 'Personal Care',
    fallbackIllustration: 'personal-care',
  },
  {
    id: 'clothing-accessories',
    label: 'Clothing & Accessories',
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
    fallbackIllustration: 'stationery',
  },
];

export const products: ProductRecord[] = [
  ...sourcedProducts,
  // 1. Food & Drink (4)
  {
    slug: 'khewra-coarse-pink-salt-tin',
    name: 'Khewra Coarse Pink Salt Tin',
    maker: 'Chakwal Salt Works',
    categoryId: 'food-drink',
    city: 'Chakwal',
    verdict:
      'Cleanly washed, unbleached rock salt packed in a reusable steel pantry tin instead of a single-use plastic pouch.',
    whyItMadeTheList:
      'Consistent 2–3 mm crystal grain works straight in a table grinder without clumping in humid kitchens, and the hinged steel tin keeps moisture out on open counter shelves.',
    comparison: {
      text: 'Comparable in grain uniformity to imported sea-salt flakes, at roughly a third of the shelf price per kilogram.',
    },
    drawback:
      'Coarse crystals take a few extra turns in ceramic mills and will not dissolve as fast as fine table salt in cold dressings.',
    price: { amountPkr: 680 },
    images: [
      {
        src: '/products/khewra-salt-tin.jpg',
        alt: 'Studio still-life illustration of an open brushed steel pantry tin beside coarse pale pink rock salt crystals on off-white cotton paper',
        fit: 'cover',
        objectPosition: '50% 52%',
      },
    ],
    isDemo: true,
    illustration: 'food-drink',
    stage: 2,
  },
  {
    slug: 'chitral-wildflower-mountain-honey',
    name: 'Chitral Wildflower Mountain Honey',
    maker: 'Hindu Kush Apiary',
    categoryId: 'food-drink',
    city: 'Chitral',
    verdict:
      'Unheated summer-harvest honey from high-altitude meadows, jarred raw with a floral finish that stays balanced on warm toast.',
    whyItMadeTheList:
      'Strained once through coarse linen rather than micro-filtered under heat, keeping subtle pollen aromatics intact.',
    comparison: {
      text: 'Lighter and less treacly than commercial blended supermarket honey jars.',
    },
    drawback:
      'Crystallizes naturally during winter months, so you will need a warm water bath if you prefer it pourable.',
    price: { amountPkr: 1850 },
    images: [
      {
        src: '/products/chitral-honey-jar.jpg',
        alt: 'Studio still-life illustration of a clear glass honey jar with an unprinted cream band and brass lid on sandstone',
        fit: 'cover',
        objectPosition: '50% 50%',
      },
    ],
    isDemo: true,
    illustration: 'food-drink',
    stage: 1,
  },
  {
    slug: 'peshawar-green-cardamom-kahwa-tin',
    name: 'Peshawar Cardamom Kahwa Blend',
    maker: 'Qissa Khwani Tea House',
    categoryId: 'food-drink',
    city: 'Peshawar',
    verdict:
      'Whole-leaf green tea scented with crushed green cardamom rather than artificial spice oil, sealed in a double-lid canister.',
    whyItMadeTheList:
      'Brewed in a teapot it yields a clear straw-gold infusion with clean cardamom warmth and minimal bitterness on a second steep.',
    comparison: {
      text: 'Far fresher and more aromatic than dusty supermarket kahwa teabags.',
    },
    drawback:
      'Needs a fine strainer or teapot basket because crushed cardamom husks settle at the bottom of the cup.',
    price: { amountPkr: 920 },
    images: [
      {
        src: '/products/peshawar-kahwa-tin.svg',
        alt: 'Illustration of a matte sage tea canister beside whole green cardamom pods',
        fit: 'contain',
        objectPosition: '50% 50%',
      },
    ],
    isDemo: true,
    illustration: 'food-drink',
    stage: 2,
  },
  {
    slug: 'sindhri-sun-dried-mango-slices',
    name: 'Mirpurkhas Sun-Dried Mango Slices',
    maker: 'Sindh Orchard Co.',
    categoryId: 'food-drink',
    city: 'Mirpurkhas',
    verdict:
      'Chewy, unsweetened orchard mango strips dried slowly at low heat so the natural tartness balances late-season sweetness.',
    whyItMadeTheList:
      'Cut in thick ribbons with zero added sugar or sulfur preservatives, making them practical for desk snacks or trail mixes.',
    drawback:
      'Seasonal availability only; batches sell out between late autumn and early spring.',
    isDemo: true,
    illustration: 'food-drink',
    stage: 1,
  },

  // 2. Home & Kitchen (4)
  {
    slug: 'gujranwala-heavy-steel-tiffin',
    name: 'Gujranwala Three-Tier Steel Tiffin',
    maker: 'Chenab Metalcraft',
    categoryId: 'home-kitchen',
    city: 'Gujranwala',
    verdict:
      'Sturdy 304-grade stainless steel lunch carrier with tight rolled rims and a locking side clasp that does not rattle loose in a backpack.',
    whyItMadeTheList:
      'Pressed from thicker sheet steel than typical bazaar tiffins, so the base stays flat on induction or gas warmers and cleans up without holding spice odors.',
    comparison: {
      text: 'Holds heat less long than vacuum-insulated flasks, though it packs flatter and lasts far longer than plastic bento boxes.',
    },
    drawback:
      'No silicone gaskets between tiers, so thin curries need to sit upright during a commute.',
    price: { amountPkr: 2450 },
    images: [
      {
        src: '/products/gujranwala-tiffin-primary.svg',
        alt: 'Illustration of a three-tier brushed stainless steel tiffin carrier with side locking clasps',
        fit: 'contain',
        objectPosition: '50% 50%',
      },
      {
        src: '/products/gujranwala-tiffin-detail.svg',
        alt: 'Detail illustration of an open stainless steel tiffin bowl and rolled-rim lid',
        fit: 'contain',
        objectPosition: '50% 50%',
      },
    ],
    isDemo: true,
    illustration: 'home-kitchen',
    stage: 4,
  },
  {
    slug: 'multan-unglazed-terracotta-pitcher',
    name: 'Bahawalpur Glazed-Rim Clay Jug',
    maker: 'Cholistan Kilns',
    categoryId: 'home-kitchen',
    city: 'Bahawalpur',
    verdict:
      'Porous terracotta table pitcher that keeps drinking water cool through natural evaporation, finished with a food-safe cream glaze at the pouring lip.',
    whyItMadeTheList:
      'The glazed collar stops lipstick or glass-edge wear while leaving the main belly unglazed so water stays several degrees below room temperature.',
    comparison: {
      text: 'Pours cleaner than traditional narrow-neck matkas and fits comfortably inside most refrigerator doors.',
    },
    drawback:
      'Needs soaking for a couple of hours before first use and cannot go in a dishwasher.',
    price: { amountPkr: 1600 },
    images: [
      {
        src: '/products/clay-water-jug.svg',
        alt: 'Illustration of a terracotta water pitcher with a cream glazed upper rim and curved handle',
        fit: 'contain',
        objectPosition: '50% 50%',
      },
    ],
    isDemo: true,
    illustration: 'home-kitchen',
    stage: 1,
  },
  {
    slug: 'wazirabad-carbon-steel-paring-knife',
    name: 'Wazirabad Carbon Steel Kitchen Knife',
    maker: 'Khyber Forge',
    categoryId: 'home-kitchen',
    city: 'Wazirabad',
    verdict:
      'Nimble 95 mm paring blade ground thin behind the edge with a pinned walnut handle that sharpens back to hair-splitting in half a minute.',
    whyItMadeTheList:
      'Balanced right at the bolster for peeling ginger, shallots, and citrus without wrist fatigue.',
    comparison: {
      text: 'Takes a keener edge than stamped stainless supermarket paring knives, though it needs wiping dry.',
    },
    drawback:
      'High-carbon steel develops a dark gray patina and will spot with rust if left wet in the sink overnight.',
    price: { amountPkr: 2150 },
    images: [
      {
        src: '/products/wazirabad-knife.jpg',
        alt: 'Studio still-life illustration of a forged carbon steel paring knife with riveted walnut handle on dark slate stone',
        fit: 'cover',
        objectPosition: '50% 50%',
      },
    ],
    isDemo: true,
    illustration: 'home-kitchen',
    stage: 4,
  },
  {
    slug: 'karachi-hand-woven-cotton-dishcloths',
    name: 'Set of Four Slub-Cotton Kitchen Cloths',
    maker: 'Korangi Weavers',
    categoryId: 'home-kitchen',
    city: 'Karachi',
    verdict:
      'Absorbent, lint-free drying cloths with sewn corner hanging loops that handle hot cast-iron handles as well as glassware.',
    whyItMadeTheList:
      'Loose basket weave drinks up water immediately out of the package instead of pushing puddles around like polyester microfiber.',
    isDemo: true,
    illustration: 'home-kitchen',
    stage: 2,
  },

  // 3. Personal Care (4)
  {
    slug: 'multan-cold-pressed-neem-soap',
    name: 'Cold-Pressed Neem & Vetiver Bar',
    maker: 'Rohi Soapery',
    categoryId: 'personal-care',
    city: 'Multan',
    verdict:
      'A mild, low-lather bath bar cured in small wooden trays with crushed neem leaf and khus root oil rather than synthetic perfume.',
    whyItMadeTheList:
      'Cured for six weeks so the bar stays firm on a slatted dish instead of turning soft after a week of monsoon humidity.',
    comparison: {
      text: 'Closer in texture and mildness to traditional olive-oil Castile bars than fragranced supermarket soaps.',
    },
    drawback:
      'Earthy herbal scent lingers only briefly after rinsing, which will disappoint anyone expecting strong cologne notes.',
    price: { amountPkr: 540 },
    images: [
      {
        src: '/products/neem-soap-bar.svg',
        alt: 'Illustration of a botanical olive-green neem soap bar beside a dried leaf',
        fit: 'contain',
        objectPosition: '50% 50%',
      },
    ],
    isDemo: true,
    illustration: 'personal-care',
    stage: 2,
  },
  {
    slug: 'swat-apricot-kernel-body-oil',
    name: 'Swat Cold-Pressed Apricot Kernel Oil',
    maker: 'Mingora Press',
    categoryId: 'personal-care',
    city: 'Swat',
    verdict:
      'Lightweight, fast-absorbing cold-pressed oil in UV-shielded amber glass for dry winter skin without greasy residue.',
    whyItMadeTheList:
      'Pressed in small batches from orchard kernels with a subtle nutty aroma and a controlled glass dropper.',
    comparison: {
      text: 'Absorbs noticeably faster than heavier sweet almond or mineral baby oils.',
    },
    drawback:
      'Best used within nine months of opening because no synthetic stabilizers are added.',
    price: { amountPkr: 1450 },
    images: [
      {
        src: '/products/apricot-oil-bottle.svg',
        alt: 'Illustration of an amber glass dropper bottle with an unprinted cream label',
        fit: 'contain',
        objectPosition: '50% 50%',
      },
    ],
    isDemo: true,
    illustration: 'personal-care',
    stage: 1,
  },
  {
    slug: 'lahore-wooden-neem-wide-comb',
    name: 'Carved Neem Wood Wide-Tooth Comb',
    maker: 'Shalimar Woodcraft',
    categoryId: 'personal-care',
    city: 'Lahore',
    verdict:
      'Hand-sanded single-piece wooden comb with rounded tooth tips that glide through damp hair without static.',
    whyItMadeTheList:
      'Finished with raw linseed oil instead of glossy lacquer, giving a secure grip even with damp hands.',
    drawback:
      'Should not be soaked in hot water or left in a steaming shower caddy.',
    price: { amountPkr: 650 },
    images: [
      {
        src: '/products/neem-wood-comb.svg',
        alt: 'Illustration of a honey-toned carved wooden wide-tooth comb',
        fit: 'contain',
        objectPosition: '50% 50%',
      },
    ],
    isDemo: true,
    illustration: 'personal-care',
    stage: 2,
  },
  {
    slug: 'abbottabad-cedar-shaving-puck',
    name: 'Cedar & Alum Shaving Puck',
    maker: 'Hazara Apothecary',
    categoryId: 'personal-care',
    verdict:
      'Dense tallow-free shaving soap formulated with kaolin clay and mineral alum for a slick, cushiony brush lather.',
    whyItMadeTheList:
      'Lasts four to five months of daily shaves when bloomed briefly in a stoneware mug.',
    drawback:
      'Requires a shaving brush to build proper lather; does not foam well straight in the palms.',
    isDemo: true,
    illustration: 'personal-care',
    stage: 3,
  },

  // 4. Clothing & Accessories (4)
  {
    slug: 'faisalabad-waffle-cotton-bath-towel',
    name: 'Loom-State Waffle Cotton Bath Towel',
    maker: 'Lyallpur Looms',
    categoryId: 'clothing-accessories',
    city: 'Faisalabad',
    verdict:
      'Medium-weight honeycomb weave in unbleached cotton that dries between morning and evening showers without smelling musty.',
    whyItMadeTheList:
      'Woven from long-staple local yarn with double-stitched hems that stay square after repeated hot washes.',
    comparison: {
      text: 'Less plush out of the box than heavy hotel terry towels, yet packs smaller for travel and dries in half the time.',
    },
    drawback:
      'Shrinks roughly 6% on the first warm wash, so the initial length looks slightly oversized before laundering.',
    price: { amountPkr: 1950 },
    images: [
      {
        src: '/products/waffle-cotton-towel.svg',
        alt: 'Illustration of a folded unbleached honeycomb waffle-weave cotton bath towel',
        fit: 'contain',
        objectPosition: '50% 50%',
      },
      {
        src: '/products/waffle-cotton-towel-weave.svg',
        alt: 'Close-up texture illustration of cotton waffle honeycomb weave and stitched selvedge hem',
        fit: 'cover',
        objectPosition: '50% 50%',
      },
    ],
    isDemo: true,
    illustration: 'clothing-accessories',
    stage: 2,
  },
  {
    slug: 'kasur-vegetable-tanned-card-wallet',
    name: 'Kasur Vegetable-Tanned Folded Cardholder',
    maker: 'Sutlej Tannery',
    categoryId: 'clothing-accessories',
    city: 'Kasur',
    verdict:
      'Full-grain babul-bark-tanned leather cardholder saddle-stitched with waxed linen thread that ages into a rich chestnut sheen.',
    whyItMadeTheList:
      'Burnished edges resist fraying in front trouser pockets and four slots hold eight everyday cards plus folded notes cleanly.',
    comparison: {
      text: 'Comparable in leather temper and stitch spacing to small-batch European workshop wallets.',
    },
    drawback:
      'Stiff for the first two weeks until the leather molds to your cards.',
    price: { amountPkr: 2800 },
    images: [
      {
        src: '/products/kasur-leather-wallet.jpg',
        alt: 'Studio still-life illustration of a folded saddle-brown vegetable-tanned leather wallet with cream linen stitching on pale paper',
        fit: 'cover',
        objectPosition: '50% 50%',
      },
    ],
    isDemo: true,
    illustration: 'clothing-accessories',
    stage: 1,
  },
  {
    slug: 'chitral-handspun-wool-beanie',
    name: 'Chitrali Hand-Spun Wool Watch Cap',
    maker: 'Mastuj Loom Cooperative',
    categoryId: 'clothing-accessories',
    city: 'Chitral',
    verdict:
      'Lofty, undyed oatmeal mountain-wool knit cap with a deep ribbed cuff that cuts wind chill without trapping sweat.',
    whyItMadeTheList:
      'Natural lanolin retained in minimal washing shrugs off light mist and keeps its shape season after season.',
    drawback:
      'Slightly rustic texture at the forehead if you are sensitive to pure wool against bare skin.',
    price: { amountPkr: 1750 },
    images: [
      {
        src: '/products/chitral-wool-cap.jpg',
        alt: 'Studio still-life illustration of an undyed oatmeal hand-knitted wool watch cap resting on cool gray stone',
        fit: 'cover',
        objectPosition: '50% 48%',
      },
    ],
    isDemo: true,
    illustration: 'clothing-accessories',
    stage: 4,
  },
  {
    slug: 'islampur-raw-cotton-market-tote',
    name: 'Unbleached Heavy Duck Canvas Market Tote',
    maker: 'Swat Cotton Works',
    categoryId: 'clothing-accessories',
    city: 'Islampur',
    verdict:
      'Flat-bottom 16 oz unbleached cotton grocery tote with box-stitched webbing handles built to haul produce and glass jars.',
    whyItMadeTheList:
      'Stands upright on the kitchen floor while unpacking and fits comfortably over a winter coat shoulder.',
    price: { amountPkr: 1350 },
    isDemo: true,
    illustration: 'clothing-accessories',
    stage: 3,
  },

  // 5. Sport & Outdoors (4)
  {
    slug: 'sialkot-hand-stitched-match-football',
    name: '32-Panel Hand-Stitched Training Ball',
    maker: 'Ravi Stitchers Co.',
    categoryId: 'sport-outdoors',
    city: 'Sialkot',
    verdict:
      'Dependable Size 5 training football with thick matte polyurethane panels and waxed polyester thread built for rough turf and concrete.',
    whyItMadeTheList:
      'Hand-stitched seams sink cleanly beneath the textured outer skin, keeping bounce predictable across uneven neighborhood grounds.',
    comparison: {
      text: 'Heavier in wet weather than thermally bonded match balls, though seams can be repaired rather than peeling open.',
    },
    drawback:
      'Requires topping up with a hand pump every couple of weeks because of its natural latex bladder.',
    price: { amountPkr: 3600 },
    images: [
      {
        src: '/products/sialkot-football.svg',
        alt: 'Illustration of a 32-panel hand-stitched off-white and deep indigo training football',
        fit: 'contain',
        objectPosition: '50% 50%',
      },
      {
        src: '/products/sialkot-football-seam.svg',
        alt: 'Close-up illustration of hand-stitched waxed thread seams between textured football panels',
        fit: 'cover',
        objectPosition: '50% 50%',
      },
    ],
    isDemo: true,
    illustration: 'sport-outdoors',
    stage: 3,
  },
  {
    slug: 'sialkot-english-willow-tape-ball-bat',
    name: 'Sialkot Seasoned Willow Street Cricket Bat',
    maker: 'Marala Timber Craft',
    categoryId: 'sport-outdoors',
    city: 'Sialkot',
    verdict:
      'Balanced, light-pickup seasoned willow bat carved specifically for tape-ball speed without unnecessary bottom weight.',
    whyItMadeTheList:
      'Clean straight grain and a cane-and-rubber handle that dampens vibration on mis-hits.',
    drawback:
      'Not knocked-in or sealed for hard leather match balls; built strictly for tape-ball play.',
    price: { amountPkr: 4900 },
    images: [
      {
        src: '/products/sialkot-cricket-bat.svg',
        alt: 'Illustration of an unbranded seasoned wooden cricket bat with a cream ribbed grip',
        fit: 'contain',
        objectPosition: '50% 50%',
      },
    ],
    isDemo: true,
    illustration: 'sport-outdoors',
    stage: 2,
  },
  {
    slug: 'skardu-enamel-camp-mug',
    name: 'Baltoro Heavy Enamel Camp Mug',
    maker: 'Karakoram Hardware',
    categoryId: 'sport-outdoors',
    city: 'Skardu',
    verdict:
      'Double-dipped vitreous enamel over 1 mm steel with a rolled stainless rim that survives stove grates and packed duffels.',
    whyItMadeTheList:
      'Thicker gauge steel than novelty tin mugs keeps chai hotter longer without flexing in a pack.',
    drawback:
      'Handle gets warm quickly if left sitting right beside an open camp stove burner.',
    price: { amountPkr: 980 },
    images: [
      {
        src: '/products/skardu-enamel-mug.svg',
        alt: 'Illustration of a deep indigo speckled enamel camping mug with rolled rim',
        fit: 'contain',
        objectPosition: '50% 50%',
      },
    ],
    isDemo: true,
    illustration: 'sport-outdoors',
    stage: 4,
  },
  {
    slug: 'rawalpindi-waxed-canvas-tool-roll',
    name: 'Waxed Cotton Cycling Saddle Roll',
    maker: 'Potohar Canvas',
    categoryId: 'sport-outdoors',
    city: 'Rawalpindi',
    verdict:
      'Three-pocket dry-waxed cotton tool roll with brass D-ring strap that keeps tire levers, spare tube, and hex keys silent under a saddle.',
    whyItMadeTheList:
      'Sheds roadside spray cleanly and unfolds flat on gravel when fixing a puncture.',
    drawback:
      'Re-waxing once a year is needed to keep heavy rain resistance.',
    isDemo: true,
    illustration: 'sport-outdoors',
    stage: 1,
  },

  // 6. Stationery (4)
  {
    slug: 'lahore-thread-sewn-pocket-notebook',
    name: 'Thread-Sewn 100gsm Pocket Notebook',
    maker: 'Anarkali Press',
    categoryId: 'stationery',
    city: 'Lahore',
    verdict:
      'Smyth-sewn A6 field notebook that opens completely flat on a desk and handles fountain pen ink without feathering.',
    whyItMadeTheList:
      'Off-white 100 gsm acid-free paper paired with a flexible dyed cardstock cover that survives front-pocket carry without cracking at the spine.',
    comparison: {
      text: 'Matches European stitched pocket notebooks on bleed resistance while leaving slightly wider 5 mm dot spacing.',
    },
    drawback:
      'No elastic closure band or back pocket, keeping the profile slim at the cost of loose-receipt storage.',
    price: { amountPkr: 480 },
    images: [
      {
        src: '/products/lahore-notebook.jpg',
        alt: 'Studio still-life illustration of a slim muted indigo thread-sewn pocket notebook on warm cotton paper',
        fit: 'cover',
        objectPosition: '50% 50%',
      },
      {
        src: '/products/lahore-notebook-spread.jpg',
        alt: 'Overhead studio illustration of the open pocket notebook lying flat showing dot-grid pages and thread-sewn binding',
        fit: 'cover',
        objectPosition: '50% 50%',
      },
    ],
    isDemo: true,
    illustration: 'stationery',
    stage: 3,
  },
  {
    slug: 'karachi-solid-brass-pocket-pen',
    name: 'Machined Solid Brass Hex Pen',
    maker: 'Clifton Turning Works',
    categoryId: 'stationery',
    city: 'Karachi',
    verdict:
      'CNC-turned unlacquered C360 brass pen accepting standard Parker-style G2 refills, balanced to sit low in a shirt pocket.',
    whyItMadeTheList:
      'Hexagonal facets stop it from rolling off slanted drafting tables and precision brass threads never rattle.',
    comparison: {
      text: 'Uses the same refill ecosystem as mainstream machined pocket pens at a fraction of imported customs markups.',
    },
    drawback:
      'Unlacquered brass leaves a faint metallic scent on fingers until a natural patina forms.',
    price: { amountPkr: 3200 },
    images: [
      {
        src: '/products/karachi-brass-pen.svg',
        alt: 'Illustration of a machined hexagonal solid brass pen',
        fit: 'contain',
        objectPosition: '50% 50%',
      },
    ],
    isDemo: true,
    illustration: 'stationery',
    stage: 2,
  },
  {
    slug: 'islamabad-cotton-rag-letter-set',
    name: 'Deckle-Edge Cotton Rag Correspondence Pad',
    maker: 'Margalla Paper Mill',
    categoryId: 'stationery',
    city: 'Islamabad',
    verdict:
      'Twenty heavy 180 gsm sheets made from recycled textile offcuts with matching gummed envelopes for formal notes.',
    whyItMadeTheList:
      'Tooth holds wet fountain pen nibs and calligraphy ink crisply without haloing.',
    drawback:
      'Too thick for standard inkjet office printers; meant strictly for handwriting.',
    price: { amountPkr: 890 },
    images: [
      {
        src: '/products/cotton-rag-pad.svg',
        alt: 'Illustration of a stack of cream deckle-edge cotton rag stationery sheets and envelope',
        fit: 'contain',
        objectPosition: '50% 50%',
      },
    ],
    isDemo: true,
    illustration: 'stationery',
    stage: 1,
  },
  {
    slug: 'quetta-walnut-desk-tray',
    name: 'Oiled Walnut Valet & Pen Tray',
    maker: 'Bolan Joinery',
    categoryId: 'stationery',
    city: 'Quetta',
    verdict:
      'Carved from a single block of seasoned walnut with sloped sides so coins, keys, and fountain pens slide out cleanly.',
    drawback:
      'Natural grain color varies noticeably from light honey-brown to deep chocolate between batches.',
    price: { amountPkr: 2300 },
    isDemo: true,
    illustration: 'stationery',
    stage: 4,
  },
];

/*
 * ---------------------------------------------------------------------------
 * Entry template (copy and uncomment to add a new product):
 * ---------------------------------------------------------------------------
 * {
 *   slug: 'city-short-product-slug',
 *   name: 'Product Display Name',
 *   maker: 'Maker or Workshop Name',
 *   categoryId: 'home-kitchen',
 *   city: 'Lahore',
 *   verdict: 'One or two plain-language sentences on why this item is worth owning.',
 *   whyItMadeTheList: 'Specific material, construction, or usability details.',
 *   comparison: {
 *     text: 'How it compares with a common alternative.',
 *     // sourceUrl: 'https://example.com/comparison-source', // required when naming an imported alternative on real entries
 *   },
 *   drawback: 'One honest trade-off in everyday use.',
 *   price: {
 *     amountPkr: 1500,
 *     checkedDate: '2026-12-01', // required for real entries
 *   },
 *   images: [
 *     {
 *       src: '/products/example.jpg',
 *       alt: 'Studio photograph of the product on linen',
 *       fit: 'cover', // or 'contain' for packaging
 *       objectPosition: '50% 50%',
 *     },
 *   ],
 *   // buyUrl: 'https://maker-store.example.pk/product', // only for genuine merchant links
 *   // originEvidence: {
 *   //   statement: 'Assembled and finished in Sialkot.',
 *   //   sourceUrl: 'https://maker-store.example.pk/about',
 *   //   checkedDate: '2026-12-01',
 *   // },
 *   isDemo: false,
 * },
 */
