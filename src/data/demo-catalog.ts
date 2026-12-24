import type { CategoryRecord, IllustrationKey, ProductRecord } from './catalog';

export interface DemoStory {
  slug: string;
  kicker: string;
  title: string;
  summary: string;
  readTime: string;
  stage: 1 | 2 | 3 | 4;
}

export interface DemoGuide {
  slug: string;
  kicker: string;
  title: string;
  summary: string;
  duration: string;
  stage: 1 | 2 | 3 | 4;
}

export const demoDepartments: CategoryRecord[] = [
  { id: 'grocery', label: 'Grocery', description: 'Staples, spices, teas, oils, and everyday pantry goods.', fallbackIllustration: 'food-drink' },
  { id: 'kitchen', label: 'Kitchen', description: 'Cookware, steelware, knives, and table essentials.', fallbackIllustration: 'home-kitchen' },
  { id: 'home', label: 'Home & Living', description: 'Textiles, lighting, ceramics, and storage built to last.', fallbackIllustration: 'home-kitchen' },
  { id: 'fashion', label: 'Fashion', description: 'Everyday cotton, wool, denim, and leather apparel.', fallbackIllustration: 'clothing-accessories' },
  { id: 'beauty', label: 'Beauty & Care', description: 'Soaps, oils, skincare, and grooming made locally.', fallbackIllustration: 'personal-care' },
  { id: 'electronics', label: 'Electronics', description: 'Accessories, fans, chargers, and small home appliances.', fallbackIllustration: 'generic' },
  { id: 'sports', label: 'Sports', description: 'Balls, bats, rackets, and training gear from Sialkot & beyond.', fallbackIllustration: 'sport-outdoors' },
  { id: 'baby', label: 'Baby & Kids', description: 'Soft cotton wraps, wooden toys, and everyday essentials.', fallbackIllustration: 'clothing-accessories' },
  { id: 'stationery', label: 'Stationery', description: 'Notebooks, pens, paper goods, and desk tools.', fallbackIllustration: 'stationery' },
  { id: 'crafts', label: 'Crafts & Decor', description: 'Hand-thrown pottery, brasswork, block prints, and rugs.', fallbackIllustration: 'home-kitchen' },
  { id: 'tools-hardware', label: 'Hardware & Garden', description: 'Forged hand tools, planters, and home repair gear.', fallbackIllustration: 'generic' },
  { id: 'pet-care', label: 'Pet & Outdoors', description: 'Canvas packs, enamelware, and practical gear.', fallbackIllustration: 'sport-outdoors' },
];

export const demoMagazineStories: DemoStory[] = [
  {
    slug: 'inside-sialkot-stitching-workshops',
    kicker: 'Demo story · Industry',
    title: 'Inside the stitching tables that send match balls around the world',
    summary: 'How family-run workshops in Sialkot balance hand-stitching standards, leather alternatives, and export deadlines.',
    readTime: '8 min read',
    stage: 1,
  },
  {
    slug: 'why-wazirabad-forges-steel-differently',
    kicker: 'Demo story · Craft',
    title: 'Steel, heat and patience: a morning in Wazirabad’s cutlery lanes',
    summary: 'From raw bar stock to oil-tempered kitchen blades, meeting the third-generation grinders keeping the trade sharp.',
    readTime: '6 min read',
    stage: 2,
  },
  {
    slug: 'faisalabad-looms-home-cotton',
    kicker: 'Demo story · Business',
    title: 'The quiet factories weaving everyday cotton for half the globe',
    summary: 'Why local weavers are finally building direct-to-home brands instead of only shipping white-label containers.',
    readTime: '7 min read',
    stage: 3,
  },
];

export const demoLearnGuides: DemoGuide[] = [
  {
    slug: 'how-to-check-made-in-pakistan-labels',
    kicker: 'Demo guide · Buying',
    title: 'How to read "Made in Pakistan" labels without getting fooled',
    summary: 'Spotting the difference between locally manufactured goods, locally packed imports, and distributor claims.',
    duration: '5 min guide',
    stage: 4,
  },
  {
    slug: 'caring-for-carbon-steel-and-cast-iron',
    kicker: 'Demo guide · Kitchen',
    title: 'Seasoning and keeping local carbon steel pans rust-free',
    summary: 'Simple heat, oil, and drying habits that turn affordable Gujranwala cookware into decades-long staples.',
    duration: '4 min guide',
    stage: 3,
  },
  {
    slug: 'household-pkr-budget-starter',
    kicker: 'Demo guide · Money',
    title: 'Building a realistic monthly household budget in PKR',
    summary: 'Separating utilities, groceries, school fees, and irregular seasonal costs with zero spreadsheet jargon.',
    duration: '7 min guide',
    stage: 1,
  },
];

// Deterministic inline SVG illustrations encoded as data URIs so zero demo files are emitted in public/ for production builds.
const DEPT_SILHOUETTES: Record<string, string> = {
  grocery:
    '<rect x="70" y="54" width="60" height="92" rx="8" fill="#181B2B" fill-opacity="0.9"/><rect x="78" y="42" width="44" height="14" rx="4" fill="#181B2B"/><rect x="80" y="84" width="40" height="36" rx="4" fill="#F7F7F4"/><circle cx="100" cy="102" r="10" fill="#D89B1D"/>',
  kitchen:
    '<circle cx="90" cy="100" r="44" fill="#181B2B" fill-opacity="0.9"/><circle cx="90" cy="100" r="32" fill="#F7F7F4" fill-opacity="0.22"/><rect x="130" y="92" width="44" height="16" rx="8" fill="#181B2B"/>',
  home:
    '<path d="M52 104 L100 58 L148 104 L148 148 L52 148 Z" fill="#181B2B" fill-opacity="0.9"/><rect x="84" y="112" width="32" height="36" rx="3" fill="#F7F7F4"/><circle cx="100" cy="88" r="9" fill="#F2C14E"/>',
  fashion:
    '<path d="M74 52 L100 66 L126 52 L152 74 L138 96 L126 88 L126 150 L74 150 L74 88 L62 96 L48 74 Z" fill="#181B2B" fill-opacity="0.9"/><path d="M84 58 L100 72 L116 58" stroke="#F7F7F4" stroke-width="5" fill="none" stroke-linecap="round"/>',
  beauty:
    '<rect x="78" y="66" width="44" height="84" rx="10" fill="#181B2B" fill-opacity="0.9"/><rect x="88" y="48" width="24" height="18" rx="3" fill="#181B2B"/><rect x="86" y="96" width="28" height="28" rx="4" fill="#F7F7F4" fill-opacity="0.88"/>',
  electronics:
    '<rect x="58" y="54" width="84" height="92" rx="14" fill="#181B2B" fill-opacity="0.9"/><rect x="70" y="68" width="60" height="46" rx="6" fill="#F7F7F4" fill-opacity="0.22"/><circle cx="100" cy="130" r="7" fill="#F2C14E"/>',
  sports:
    '<circle cx="100" cy="100" r="46" fill="#181B2B" fill-opacity="0.9"/><polygon points="100,72 119,86 112,109 88,109 81,86" fill="#F7F7F4"/><line x1="100" y1="54" x2="100" y2="72" stroke="#F7F7F4" stroke-width="4"/><line x1="119" y1="86" x2="142" y2="80" stroke="#F7F7F4" stroke-width="4"/><line x1="81" y1="86" x2="58" y2="80" stroke="#F7F7F4" stroke-width="4"/><line x1="88" y1="109" x2="74" y2="136" stroke="#F7F7F4" stroke-width="4"/><line x1="112" y1="109" x2="126" y2="136" stroke="#F7F7F4" stroke-width="4"/>',
  baby:
    '<rect x="64" y="68" width="72" height="68" rx="16" fill="#181B2B" fill-opacity="0.9"/><circle cx="84" cy="96" r="7" fill="#F7F7F4"/><circle cx="116" cy="96" r="7" fill="#F7F7F4"/><path d="M88 116 Q100 126 112 116" stroke="#F2C14E" stroke-width="5" fill="none" stroke-linecap="round"/>',
  stationery:
    '<rect x="64" y="48" width="72" height="104" rx="6" fill="#181B2B" fill-opacity="0.9"/><rect x="74" y="48" width="8" height="104" fill="#F2C14E"/><rect x="92" y="74" width="32" height="6" rx="3" fill="#F7F7F4"/><rect x="92" y="90" width="24" height="6" rx="3" fill="#F7F7F4" fill-opacity="0.65"/>',
  crafts:
    '<path d="M76 54 L124 54 L116 74 L138 114 Q142 146 100 148 Q58 146 62 114 L84 74 Z" fill="#181B2B" fill-opacity="0.9"/><path d="M68 106 L132 106" stroke="#F2C14E" stroke-width="6"/><circle cx="100" cy="126" r="7" fill="#F7F7F4"/>',
  'tools-hardware':
    '<rect x="90" y="76" width="20" height="74" rx="6" fill="#181B2B" fill-opacity="0.9"/><rect x="58" y="54" width="84" height="28" rx="6" fill="#181B2B"/><rect x="118" y="60" width="16" height="16" rx="3" fill="#F2C14E"/>',
  'pet-care':
    '<path d="M64 114 L64 80 Q64 56 100 56 Q136 56 136 80 L136 114 Q136 144 100 144 Q64 144 64 114 Z" fill="#181B2B" fill-opacity="0.9"/><circle cx="100" cy="100" r="18" fill="#F7F7F4" fill-opacity="0.22"/><rect x="86" y="72" width="28" height="8" rx="4" fill="#F2C14E"/>',
};

function makeDemoSvgUri(deptId: string, label: string, variantIndex: number): string {
  const shape = DEPT_SILHOUETTES[deptId] ?? DEPT_SILHOUETTES.grocery;
  const accentColors = ['#FCFCF8', '#181B2B', '#9E2B25', '#0F3D2E'];
  const ringColor = accentColors[variantIndex % accentColors.length];
  const shortTag = label.slice(0, 12).toUpperCase().replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="400" height="400" role="img" aria-label="${shortTag}">` +
    `<circle cx="100" cy="100" r="76" fill="${ringColor}" fill-opacity="0.14"/>` +
    `<g transform="rotate(${(variantIndex % 3 - 1) * 5} 100 100)">${shape}</g>` +
    `</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

interface DeptSeed {
  id: string;
  illustration: IllustrationKey;
  makers: string[];
  cities: string[];
  items: { name: string; size: string; price?: number; tag?: string }[];
}

const DEPT_SEEDS: DeptSeed[] = [
  {
    id: 'grocery',
    illustration: 'food-drink',
    makers: ['Chakwal Salt Works', 'Hindu Kush Apiary', 'Qissa Khwani Tea', 'Sindh Orchard Co.', 'Margalla Millers'],
    cities: ['Chakwal', 'Chitral', 'Peshawar', 'Mirpurkhas', 'Lahore'],
    items: [
      { name: 'Khewra Coarse Pink Salt Tin', size: '500 g', price: 420 },
      { name: 'Chitral Wildflower Honey', size: '350 g', price: 1850 },
      { name: 'Cardamom Green Kahwa', size: '150 g', price: 490 },
      { name: 'Sun-Dried Mango Slices', size: '200 g', price: 460 },
      { name: 'Stone-Ground Whole Wheat Flour', size: '2 kg', price: 380 },
      { name: 'Basmati Aged Extra Long Rice', size: '1 kg', price: 450 },
      { name: 'Roasted Chickpea Trail Mix', size: '250 g', price: 320 },
      { name: 'Black Cardamom Whole Pods', size: '100 g', price: 480 },
      { name: 'Cold-Pressed Mustard Oil', size: '500 ml', price: 690 },
      { name: 'Organic Jaggery Gur Blocks', size: '500 g', price: 360 },
      { name: 'Hunza Apricot Kernel Butter', size: '250 g', price: 1290 },
      { name: 'Red Chilli Crushed Flakes', size: '200 g', price: 290 },
      { name: 'Spiced Masala Chai Loose', size: '400 g', price: 890 },
    ],
  },
  {
    id: 'kitchen',
    illustration: 'home-kitchen',
    makers: ['Chenab Metalcraft', 'Khyber Forge', 'Gujranwala Foundry', 'Cholistan Kilns', 'Ravi Steelworks'],
    cities: ['Gujranwala', 'Wazirabad', 'Bahawalpur', 'Lahore', 'Karachi'],
    items: [
      { name: 'Three-Tier Stainless Tiffin', size: '1.2 L', price: 2450 },
      { name: 'Carbon Steel Paring Knife', size: '95 mm', price: 1650 },
      { name: 'Heavy Tawa Cast Iron Flat Pan', size: '28 cm', price: 3100 },
      { name: 'Hand-Hammered Brass Chai Pot', size: '700 ml', price: 2900 },
      { name: 'Glazed-Rim Terracotta Jug', size: '1.5 L', price: 1400 },
      { name: 'Forged Chef Utility Cleaver', size: '175 mm', price: 3450 },
      { name: 'Slotted Steel Skimmer Spoon', size: '32 cm', price: 480 },
      { name: 'Stackable Masala Dabba Box', size: '7 cups', price: 1950 },
      { name: 'Wooden Chapati Rolling Pin', size: '40 cm', price: 450 },
      { name: 'Nonstick Deep Karahi', size: '26 cm', price: 3800 },
      { name: 'Steel Mortar & Pestle Set', size: 'Small', price: 1550 },
      { name: 'Cotton Oven Mitt Pair', size: 'Standard', price: 490 },
      { name: 'Steel Tea Strainer Basket', size: '8 cm', price: 280 },
    ],
  },
  {
    id: 'home',
    illustration: 'home-kitchen',
    makers: ['Lyallpur Looms', 'Korangi Weavers', 'Indus Home Studio', 'Multan Textile Co.', 'Potohar Living'],
    cities: ['Faisalabad', 'Karachi', 'Multan', 'Lahore', 'Islamabad'],
    items: [
      { name: 'Waffle Cotton Bath Towel', size: '70×140 cm', price: 1950 },
      { name: 'Slub-Cotton Kitchen Cloths', size: 'Pack of 4', price: 780 },
      { name: 'Percale Cotton Bed Sheet Set', size: 'Queen', price: 4600 },
      { name: 'Hand-Tufted Cotton Bath Mat', size: '50×80 cm', price: 1450 },
      { name: 'Block-Print Table Runner', size: '200 cm', price: 1650 },
      { name: 'Striped Linen Throw Blanket', size: '130×170 cm', price: 3400 },
      { name: 'Woven Jute Laundry Basket', size: '45 L', price: 2850 },
      { name: 'Brass Wall Coat Hook Rail', size: '5 hooks', price: 2200 },
      { name: 'Cotton Canvas Cushion Cover', size: '45×45 cm', price: 650 },
      { name: 'Ceramic Soap Dispenser', size: '300 ml', price: 980 },
      { name: 'Unbleached Napkin Set', size: 'Set of 6', price: 890 },
      { name: 'Cedarwood Drawer Sachets', size: 'Pack of 4', price: 450 },
      { name: 'Steel Spice Shelf Organizer', size: '2-tier', price: 1850 },
    ],
  },
  {
    id: 'fashion',
    illustration: 'clothing-accessories',
    makers: ['Sutlej Tannery', 'Mastuj Loom Co-op', 'Swat Cotton Works', 'Clifton Apparel', 'Ravi Denim Mill'],
    cities: ['Kasur', 'Chitral', 'Lahore', 'Karachi', 'Faisalabad'],
    items: [
      { name: 'Veg-Tanned Cardholder Wallet', size: '4 slots', price: 2800 },
      { name: 'Hand-Spun Wool Watch Cap', size: 'One size', price: 1750 },
      { name: 'Heavy Duck Canvas Market Tote', size: '16 oz', price: 1350 },
      { name: 'Combed Cotton Crew Tee', size: 'S–XXL', price: 1150 },
      { name: 'Selvedge Utility Work Shirt', size: 'M–XL', price: 3900 },
      { name: 'Raw Leather Roller Belt', size: '30–40 in', price: 2650 },
      { name: 'Merino Crewneck Sweater', size: 'S–XL', price: 5400 },
      { name: 'Woven Cotton Kurta Pajama', size: 'S–XXL', price: 4200 },
      { name: 'Hand-Dyed Ajrak Scarf', size: '180 cm', price: 1950 },
      { name: 'Canvas Everyday Crossbody', size: '8 L', price: 2450 },
      { name: 'Peshawari Stitched Chappal', size: 'EU 39–45', price: 4800 },
      { name: 'Ankle Ribbed Cotton Socks', size: 'Pack of 3', price: 480 },
      { name: 'Twill Chino Trousers', size: '28–38', price: 3250 },
    ],
  },
  {
    id: 'beauty',
    illustration: 'personal-care',
    makers: ['Rohi Soapery', 'Mingora Press', 'Shalimar Woodcraft', 'Hazara Apothecary', 'Margalla Botanicals'],
    cities: ['Multan', 'Swat', 'Lahore', 'Abbottabad', 'Islamabad'],
    items: [
      { name: 'Cold-Pressed Neem Soap Bar', size: '120 g', price: 480 },
      { name: 'Apricot Kernel Body Oil', size: '100 ml', price: 1450 },
      { name: 'Carved Neem Wide-Tooth Comb', size: '18 cm', price: 650 },
      { name: 'Cedar & Alum Shaving Puck', size: '95 g', price: 920 },
      { name: 'Rosewater Hydrating Mist', size: '120 ml', price: 590 },
      { name: 'Multani Mitti Clay Mask', size: '150 g', price: 420 },
      { name: 'Beeswax & Almond Lip Balm', size: '15 g', price: 350 },
      { name: 'Black Seed Scalp Serum', size: '50 ml', price: 1250 },
      { name: 'Turmeric & Oat Cleansing Bar', size: '110 g', price: 450 },
      { name: 'Shea & Saffron Hand Cream', size: '75 ml', price: 780 },
      { name: 'Alum Crystal Deodorant Stick', size: '60 g', price: 490 },
      { name: 'Sandalwood Beard Oil', size: '30 ml', price: 1150 },
    ],
  },
  {
    id: 'electronics',
    illustration: 'generic',
    makers: ['Indus Volt Lab', 'Karachi Circuitry', 'Lahore Micro Works', 'Rawal Power Gear', 'Chenab Tech'],
    cities: ['Karachi', 'Lahore', 'Rawalpindi', 'Gujranwala', 'Faisalabad'],
    items: [
      { name: 'Braided USB-C Charging Cable', size: '1.5 m', price: 890 },
      { name: 'GaN 30W Compact Wall Charger', size: '30 W', price: 2450 },
      { name: 'Surge-Protected Power Strip', size: '4 sockets', price: 2950 },
      { name: 'LED Desk Reading Lamp', size: '8 W', price: 3400 },
      { name: 'Rechargeable Mini Desk Fan', size: '12 cm', price: 2650 },
      { name: 'UPS Battery Cable Harness', size: '1.2 m', price: 1350 },
      { name: 'Smart Voltage Stabilizer Plug', size: '13 A', price: 1850 },
      { name: 'Solar Garden Pathway Light', size: 'Pack of 2', price: 2200 },
      { name: 'Aluminum Laptop Riser Stand', size: 'Foldable', price: 3100 },
      { name: 'Cable Organizer Sleeve', size: '2 m', price: 490 },
      { name: 'Digital Kitchen Timer', size: 'Magnetic', price: 950 },
      { name: 'Emergency Rechargeable Lantern', size: '1800 mAh', price: 1950 },
    ],
  },
  {
    id: 'sports',
    illustration: 'sport-outdoors',
    makers: ['Ravi Stitchers Co.', 'Marala Timber Craft', 'Sialkot Athletics', 'Chenab Field Gear', 'Jinnah Sports Guild'],
    cities: ['Sialkot', 'Sialkot', 'Sialkot', 'Lahore', 'Rawalpindi'],
    items: [
      { name: '32-Panel Hand-Stitched Football', size: 'Size 5', price: 3600 },
      { name: 'Seasoned Willow Cricket Bat', size: 'Full size', price: 4900 },
      { name: 'Match Leather Cricket Ball', size: '156 g', price: 1450 },
      { name: 'Padded Batting Gloves Pair', size: 'Adult', price: 2850 },
      { name: 'Speed Skipping Jump Rope', size: '3 m', price: 650 },
      { name: 'Neoprene Wrist Support Pair', size: 'One size', price: 490 },
      { name: 'Hand-Sewn Futsal Low-Bounce', size: 'Size 4', price: 3200 },
      { name: 'Canvas Gym Duffle Bag', size: '35 L', price: 2950 },
      { name: 'Composite Field Hockey Stick', size: '36.5 in', price: 6400 },
      { name: 'Cotton Badminton Grip Tape', size: 'Roll', price: 320 },
      { name: 'Training Cones Marker Set', size: '10 pack', price: 980 },
      { name: 'Heavy Canvas Boxing Wraps', size: '4 m', price: 590 },
      { name: 'Volleyball Indoor Soft-Touch', size: 'Size 5', price: 3400 },
    ],
  },
  {
    id: 'baby',
    illustration: 'clothing-accessories',
    makers: ['Little Indus', 'Faisal Cotton Kids', 'Lahore Toy Workshop', 'Margalla Care', 'Korangi Soft Goods'],
    cities: ['Faisalabad', 'Lahore', 'Karachi', 'Islamabad', 'Multan'],
    items: [
      { name: 'Organic Muslin Swaddle Wrap', size: '120×120 cm', price: 1250 },
      { name: 'Sanded Beechwood Stacking Rings', size: '6 rings', price: 1650 },
      { name: 'Snapped Cotton Romper Trio', size: '3–12 m', price: 1950 },
      { name: 'Soft Terry Hooded Bath Towel', size: '75×75 cm', price: 1450 },
      { name: 'Washable Cotton Bib Set', size: 'Pack of 3', price: 480 },
      { name: 'Quilted Play Floor Mat', size: '100×100 cm', price: 2850 },
      { name: 'Painted Wooden Pull-Along Cart', size: 'Small', price: 1850 },
      { name: 'Gentle Oat Baby Wash Bar', size: '90 g', price: 420 },
      { name: 'Cotton Knit Baby Bonnet', size: '0–6 m', price: 580 },
      { name: 'Linen Toy Storage Cube', size: '30 cm', price: 1150 },
      { name: 'Wooden ABC Alphabet Blocks', size: '26 pcs', price: 2100 },
      { name: 'Unbleached Burp Cloth Pack', size: 'Pack of 4', price: 690 },
    ],
  },
  {
    id: 'stationery',
    illustration: 'stationery',
    makers: ['Anarkali Press', 'Clifton Turning Works', 'Margalla Paper Mill', 'Bolan Joinery', 'Indus Bindery'],
    cities: ['Lahore', 'Karachi', 'Islamabad', 'Quetta', 'Rawalpindi'],
    items: [
      { name: 'Thread-Sewn Pocket Notebook', size: 'A6 · 100gsm', price: 480 },
      { name: 'Machined Solid Brass Hex Pen', size: 'G2 refill', price: 3200 },
      { name: 'Deckle-Edge Cotton Rag Pad', size: '20 sheets', price: 890 },
      { name: 'Oiled Walnut Valet Pen Tray', size: '22 cm', price: 2150 },
      { name: 'Hardcover Lay-Flat Dot Journal', size: 'A5 · 120gsm', price: 1450 },
      { name: 'Brass Ruler Metric Scale', size: '15 cm', price: 980 },
      { name: 'Kraft Archival File Folders', size: 'Pack of 5', price: 450 },
      { name: 'Calligraphy Bamboo Reed Pens', size: 'Set of 3', price: 390 },
      { name: 'Recycled Sticky Note Cube', size: '400 sheets', price: 360 },
      { name: 'Canvas Zip Pencil Case', size: '20 cm', price: 780 },
      { name: 'Weekly Desk Tear-Off Planner', size: '52 sheets', price: 850 },
      { name: 'Fountain Pen Ink Bottle', size: '50 ml', price: 690 },
      { name: 'Magnetic Bookmark Trio', size: 'Pack of 3', price: 280 },
    ],
  },
  {
    id: 'crafts',
    illustration: 'home-kitchen',
    makers: ['Hala Pottery Guild', 'Multan Blue Tile Co.', 'Peshawar Copperworks', 'Sindh Ajrak Collective', 'Taxila Stonecraft'],
    cities: ['Hala', 'Multan', 'Peshawar', 'Hyderabad', 'Taxila'],
    items: [
      { name: 'Hand-Painted Blue Pottery Vase', size: '22 cm', price: 2950 },
      { name: 'Engraved Brass Serving Tray', size: '30 cm', price: 4200 },
      { name: 'Terracotta Incense Holder', size: '10 cm', price: 450 },
      { name: 'Block-Printed Cotton Quilt', size: 'Single', price: 5800 },
      { name: 'Carved Onyx Tea Light Pair', size: 'Set of 2', price: 1450 },
      { name: 'Woven Date-Palm Wall Basket', size: '35 cm', price: 1650 },
      { name: 'Hand-Hammered Copper Cup', size: '300 ml', price: 1250 },
      { name: 'Lacquerware Spice Bowl', size: '14 cm', price: 1100 },
      { name: 'Glazed Ceramic Espresso Cups', size: 'Pair', price: 980 },
      { name: 'Hand-Knotted Kilim Table Mat', size: '40×60 cm', price: 2400 },
      { name: 'Carved Sheesham Bookends', size: 'Pair', price: 2650 },
      { name: 'Indigo Dyed Cotton Wall Flag', size: '45×65 cm', price: 1350 },
    ],
  },
  {
    id: 'tools-hardware',
    illustration: 'generic',
    makers: ['Sialkot Precision', 'Gujrat Toolworks', 'Wazirabad Blades', 'Potohar Garden Co.', 'Lahore Steel Co.'],
    cities: ['Sialkot', 'Gujrat', 'Wazirabad', 'Rawalpindi', 'Lahore'],
    items: [
      { name: 'Forged Pruning Shears', size: '20 cm', price: 1650 },
      { name: 'Carbon Steel Utility Scissors', size: '21 cm', price: 1150 },
      { name: 'Terracotta Planter Trio', size: '12–18 cm', price: 1350 },
      { name: 'Heavy Brass Hose Nozzle', size: 'Adjustable', price: 1250 },
      { name: 'Canvas Tool Apron', size: '6 pockets', price: 2450 },
      { name: 'Stainless Tweezers Set', size: '3 pcs', price: 490 },
      { name: 'Hand Trowel Wooden Handle', size: '28 cm', price: 680 },
      { name: 'Heavy-Duty Padlock Brass', size: '50 mm', price: 1450 },
      { name: 'Galvanized Watering Can', size: '2 L', price: 2150 },
      { name: 'Hex Key Steel Set', size: '9 pcs', price: 1100 },
      { name: 'Cotton Work Gloves Pair', size: 'L', price: 320 },
      { name: 'Oil Stone Sharpening Block', size: 'Dual grit', price: 890 },
    ],
  },
  {
    id: 'pet-care',
    illustration: 'sport-outdoors',
    makers: ['Karakoram Hardware', 'Potohar Canvas', 'North Trail Gear', 'Clifton Pet Craft', 'Indus Pack Co.'],
    cities: ['Skardu', 'Rawalpindi', 'Islamabad', 'Karachi', 'Lahore'],
    items: [
      { name: 'Speckled Enamel Camp Mug', size: '350 ml', price: 980 },
      { name: 'Waxed Cotton Tool Roll', size: '3 pockets', price: 1850 },
      { name: 'Canvas Weekend Backpack', size: '24 L', price: 4900 },
      { name: 'Paracord Utility Dog Leash', size: '1.5 m', price: 1150 },
      { name: 'Steel Travel Water Flask', size: '750 ml', price: 2250 },
      { name: 'Foldable Cotton Picnic Blanket', size: '150×200 cm', price: 3200 },
      { name: 'Stainless Camp Plate Set', size: '4 pcs', price: 1950 },
      { name: 'Webbing Adjustable Collar', size: 'M–L', price: 490 },
      { name: 'Dry-Waxed Firewood Carrier', size: 'Heavy duty', price: 2450 },
      { name: 'Insulated Lunch Cooler Bag', size: '10 L', price: 2650 },
      { name: 'Enamel Mixing Camp Bowl', size: '20 cm', price: 780 },
      { name: 'Ceramic Pet Food Bowl', size: '500 ml', price: 1100 },
    ],
  },
];

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function buildDemoProducts(): ProductRecord[] {
  const result: ProductRecord[] = [];
  let index = 0;

  for (const seed of DEPT_SEEDS) {
    seed.items.forEach((item, itemIdx) => {
      index += 1;
      const maker = seed.makers[itemIdx % seed.makers.length];
      const city = seed.cities[itemIdx % seed.cities.length];
      const stage = (((index - 1) % 4) + 1) as 1 | 2 | 3 | 4;
      const slug = `demo-${seed.id}-${slugify(item.name)}`;
      // Intentionally omit price on ~1 in 20 demo products to test missing-price handling
      const includePrice = index % 19 !== 0 && item.price !== undefined;

      result.push({
        slug,
        name: item.name,
        maker,
        categoryId: seed.id,
        city,
        size: item.size,
        isDemo: true,
        isNew: itemIdx < 2,
        verdict: `Fictional demo listing showcasing a ${item.name.toLowerCase()} from ${maker} in ${city}.`,
        whyItMadeTheList: `Built in ${city} with practical everyday materials as a preview of the full Proudly Pakistani catalog layout.`,
        drawback: 'Demo catalog entry — pricing and specifications are illustrative only.',
        price: includePrice
          ? { amountPkr: item.price!, checkedDate: '2026-12-24' }
          : undefined,
        images: [
          {
            src: makeDemoSvgUri(seed.id, item.name, itemIdx),
            alt: `Illustrated preview of ${item.name} (${seed.id})`,
            fit: 'contain',
            objectPosition: '50% 50%',
          },
        ],
        illustration: seed.illustration,
        stage,
      });
    });
  }

  return result;
}

export const demoProducts: ProductRecord[] = buildDemoProducts();

export const demoFeaturedSlugs: string[] = [
  demoProducts[0]?.slug,
  demoProducts[13]?.slug,
  demoProducts[76]?.slug,
  demoProducts[40]?.slug,
].filter((s): s is string => Boolean(s));
