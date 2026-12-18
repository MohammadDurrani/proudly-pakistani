import type { ProductRecord } from './catalog';

const checkedDate = '2026-12-12';
const chipotleUrl = 'https://www.dipitt.com/products/chipotle-sauce-300-g';
const bbqUrl = 'https://www.dipitt.com/products/smokey-bbq-sauce-300-g';
const sonexUrl = 'https://www.sonex-nonstick.com/products/classic-non-stick-fry-pan';
const tapalUrl = 'https://tapaltea.com/brands/tapal-danedar/';
const macaroniUrl = 'https://www.naheed.pk/bake-parlor-elbow-macaroni-400gm-box';
const shanRetailUrl = 'https://qne.com.pk/products/shan-biryani-masala-45-gm';

// Ordered independently of the catalog. The first entry leads the homepage.
export const featuredProductSlugs = [
  'dipitt-chipotle-sauce-300g',
  'tapal-danedar-tea-900g',
  'sonex-classic-nonstick-fry-pan',
  'shan-biryani-mix-50g',
];

export const sourcedProducts: ProductRecord[] = [
  {
    slug: 'dipitt-chipotle-sauce-300g',
    name: 'Chipotle Sauce',
    maker: 'Dipitt',
    categoryId: 'sauces-dips',
    isDemo: false,
    size: '300 g',
    stage: 3,
    verdict: 'A smoky chilli sauce for burgers, wraps and anything that needs a little heat.',
    whyItMadeTheList: 'Dipitt uses chipotle peppers for a sauce you can spread on sandwiches, drizzle over tacos or serve with fries.',
    drawback: 'If you want a sweeter glaze, try the Smokey BBQ Sauce in the same category.',
    buyUrl: chipotleUrl,
    buyLabel: 'Visit Dipitt',
    price: { amountPkr: 500, checkedDate },
    originEvidence: {
      statement: 'Dipitt identifies the 300 g Chipotle Sauce as made in Pakistan.',
      sourceUrl: chipotleUrl,
      checkedDate,
    },
    images: [
      { src: '/products/dipitt-chipotle-300g.webp', alt: 'Dipitt Chipotle Sauce 300 g bottle', fit: 'contain' },
    ],
  },
  {
    slug: 'dipitt-smokey-bbq-sauce-300g',
    name: 'Smokey BBQ Sauce',
    maker: 'Dipitt',
    categoryId: 'sauces-dips',
    isDemo: false,
    size: '300 g',
    stage: 1,
    verdict: 'A hickory-smoke and molasses barbecue sauce for brushing onto grilled chicken or spooning onto burgers.',
    whyItMadeTheList: 'The molasses gives it a sweeter role at the table than the chipotle bottle. Try it as a glaze or serve it alongside grilled vegetables.',
    buyUrl: bbqUrl,
    buyLabel: 'Visit Dipitt',
    price: { amountPkr: 380, checkedDate },
    originEvidence: {
      statement: 'Dipitt identifies the 300 g Smokey BBQ Sauce as made in Pakistan.',
      sourceUrl: bbqUrl,
      checkedDate,
    },
    images: [
      { src: '/products/dipitt-smokey-bbq-300g.webp', alt: 'Dipitt Smokey BBQ Sauce 300 g bottle', fit: 'contain' },
    ],
  },
  {
    slug: 'shan-biryani-mix-50g',
    name: 'Biryani Mix',
    maker: 'Shan Foods',
    categoryId: 'spice-mixes',
    isDemo: false,
    size: '50 g',
    stage: 2,
    verdict: 'A measured spice blend for cooking a pot of layered biryani at home.',
    whyItMadeTheList: 'The box comes with a recipe for meat and basmati. The blend includes spices such as cumin, cardamom and bay leaf.',
    drawback: 'The blend already contains salt, so check the seasoning before adding more.',
    buyUrl: shanRetailUrl,
    buyLabel: 'View at QnE',
    productSourceUrl: 'https://www.shanfoods.com/pk/product/recipe-mixes-pk/rice-pk/biryani-2/',
    originEvidence: {
      statement: 'QnE lists Shan Foods in Pakistan as the manufacturer of this 50 g pack.',
      sourceUrl: shanRetailUrl,
      checkedDate,
    },
    images: [
      { src: '/products/shan-biryani-50g.webp', alt: 'Shan Biryani Mix 50 g box', fit: 'contain' },
    ],
  },
  {
    slug: 'bake-parlor-elbow-macaroni-400g',
    name: 'Elbow Macaroni',
    maker: 'Bake Parlor',
    categoryId: 'rice-pasta',
    isDemo: false,
    size: '400 g',
    stage: 2,
    verdict: 'A box of small elbow pasta for baked macaroni, pasta salads and quick weeknight meals.',
    whyItMadeTheList: 'The small curved shape works well in saucy dishes and is easy to toss with chopped vegetables in a salad.',
    buyUrl: 'https://qne.com.pk/products/bake-parlor-elbow-macaroni-box-400-gm',
    buyLabel: 'View at QnE',
    originEvidence: {
      statement: 'Naheed lists Pakistan as the country of origin for Bake Parlor’s 400 g Elbow Macaroni box.',
      sourceUrl: macaroniUrl,
      checkedDate,
    },
    images: [
      { src: '/products/bake-parlor-elbow-400g.webp', alt: 'Bake Parlor Elbow Macaroni 400 g box', fit: 'contain' },
    ],
  },
  {
    slug: 'tapal-danedar-tea-900g',
    name: 'Danedar Black Tea',
    maker: 'Tapal',
    categoryId: 'tea-coffee',
    isDemo: false,
    size: '900 g',
    stage: 2,
    verdict: 'Loose black tea for a pot of milk chai, in a large pack for households that brew it regularly.',
    whyItMadeTheList: 'The loose format lets you adjust the amount of tea for a single cup or a full pot.',
    drawback: 'Choose a smaller pack if you brew occasionally and want to open fresh tea more often.',
    buyUrl: 'https://www.naheed.pk/tapal-danedar-tea-900g',
    buyLabel: 'View at Naheed',
    originEvidence: {
      label: 'Origin notes',
      statement: 'Tapal lists facilities in Karachi and Raiwind. Leaf-growing origin for this pack is unconfirmed.',
      sourceUrl: tapalUrl,
      checkedDate,
    },
    images: [
      { src: '/products/tapal-danedar-900g.webp', alt: 'Tapal Danedar black tea 900 g pack', fit: 'contain' },
    ],
  },
  {
    slug: 'sonex-classic-nonstick-fry-pan',
    name: 'Classic Nonstick Fry Pan',
    maker: 'Sonex',
    categoryId: 'cookware',
    isDemo: false,
    size: '20–32 cm',
    stage: 4,
    verdict: 'A nonstick pan with deeper sides for eggs, sautéed vegetables and shallow frying.',
    whyItMadeTheList: 'Sonex offers seven diameters. The 24 cm option has a 4.5 cm depth and a stated capacity of 1.7 litres.',
    drawback: 'Sonex recommends low to medium heat and wooden, silicone or nylon utensils to protect the coating.',
    buyUrl: sonexUrl,
    buyLabel: 'See sizes at Sonex',
    originEvidence: {
      statement: 'Sonex lists the Classic fry pan as made in Pakistan and identifies Gujranwala as its base.',
      sourceUrl: sonexUrl,
      checkedDate,
    },
    images: [
      { src: '/products/sonex-classic-fry-pan.webp', alt: 'Sonex Classic nonstick fry pan', fit: 'contain', blendWithStage: true },
    ],
  },
];
