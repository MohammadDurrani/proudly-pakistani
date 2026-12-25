/**
 * Dummy Magazine posts & Ghost-style tag definitions for layout preview.
 * Delete this file (or swap the loader in src/lib/magazine.ts for the live
 * Ghost Content API) before going live.
 */

export interface GhostTag {
  slug: string;
  name: string;
  description?: string;
}

export interface GhostAuthor {
  name: string;
  role: string;
}

export interface MagazinePost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  status: 'published' | 'draft';
  published_at: string;
  reading_time: number;
  featured?: boolean;
  stage: 1 | 2 | 3 | 4;
  primary_author: GhostAuthor;
  tags: GhostTag[];
  /** Paragraph blocks for the dummy article reading view */
  body: string[];
  isDummy: true;
}

/**
 * Row 2 taxonomy in exact display order.
 * "Latest" is synthetic and always shown; every other item maps to a Ghost tag
 * slug and is hidden when fewer than 3 published posts carry that tag.
 */
export const MAGAZINE_NAV_TAGS: GhostTag[] = [
  { slug: 'politics', name: 'Politics', description: 'Parliament, provinces, local government, and public life.' },
  { slug: 'economy', name: 'Economy', description: 'Trade, industry, manufacturing, fiscal policy, and everyday costs.' },
  { slug: 'society', name: 'Society', description: 'Cities, schooling, health, labour, and how Pakistan lives now.' },
  { slug: 'ideas', name: 'Ideas', description: 'Essays, criticism, history, technology, and long-horizon thinking.' },
  { slug: 'culture', name: 'Culture', description: 'Music, cinema, craft, architecture, food, and visual art.' },
  { slug: 'books', name: 'Books', description: 'Reviews, excerpts, translations, and conversations with authors.' },
  { slug: 'fiction-poetry', name: 'Fiction & Poetry', description: 'New short stories, serialized prose, and verse in English and translation.' },
];

export const MIN_POSTS_FOR_TAG = 3;

const TAG_MAP = new Map(MAGAZINE_NAV_TAGS.map((tag) => [tag.slug, tag]));

function tag(slug: string): GhostTag {
  const found = TAG_MAP.get(slug);
  if (!found) {
    throw new Error(`Unknown magazine tag slug: ${slug}`);
  }
  return found;
}

const DUMMY_BODY_CLOSER =
  'This is a placeholder preview article generated for layout review. Before launch, replace src/data/magazine-dummy.ts with the live Ghost Content API feed and remove these sample posts.';

export const dummyMagazinePosts: MagazinePost[] = [
  // --- Politics (3 published + 1 draft) ---
  {
    id: 'mag-pol-1',
    slug: 'why-local-councils-decide-how-cities-breathe',
    title: 'Why local councils still decide whether a Pakistani city can breathe',
    excerpt:
      'From stormwater drains in Karachi to bus corridors in Multan, the most consequential political decisions happen far below the federal budget speech.',
    status: 'published',
    published_at: '2026-12-22',
    reading_time: 9,
    featured: true,
    stage: 2,
    primary_author: { name: 'Sana Mir', role: 'Staff Reporter' },
    tags: [tag('politics'), tag('society')],
    body: [
      'Every monsoon, the argument resets to familiar national headlines. Yet the ledger of why one neighbourhood drains in forty minutes while another floods for four days is written inside municipal files that rarely leave district offices.',
      'Across Punjab, Sindh, Khyber Pakhtunkhwa, and Balochistan, elected local representatives routinely inherit responsibility without commensurate control over revenue or utility boards. Voters see the potholes; the signing authority sits three layers higher.',
      'Interviews with former nazims, urban planners, and ward clerks suggest that modest fiscal predictability—even small neighbourhood maintenance grants published online—changes political incentives faster than sweeping constitutional promises.',
      DUMMY_BODY_CLOSER,
    ],
    isDummy: true,
  },
  {
    id: 'mag-pol-2',
    slug: 'inside-the-standing-committee-hearing',
    title: 'What actually happens inside a parliamentary standing committee room',
    excerpt:
      'When television cameras stay outside, bills on consumer standards, tariffs, and digital rights are often rewritten line by line in quiet afternoon sessions.',
    status: 'published',
    published_at: '2026-12-14',
    reading_time: 7,
    stage: 4,
    primary_author: { name: 'Bilal Qureshi', role: 'Islamabad Correspondent' },
    tags: [tag('politics')],
    body: [
      'Public politics looks theatrical from the plenary gallery, but legislation is rarely shaped by speeches. The real work happens around rectangular conference tables where ministry secretaries face skeptical backbenchers.',
      'Over six months of watching committee minutes, a clearer picture emerges: technical preparation matters. When trade associations, consumer groups, or provincial officials bring verifiable numbers, amendments actually pass.',
      'Making draft markup texts easier to read and search would give ordinary citizens—and small businesses—a window into rules long before they reach the gazette.',
      DUMMY_BODY_CLOSER,
    ],
    isDummy: true,
  },
  {
    id: 'mag-pol-3',
    slug: 'water-accords-and-the-quiet-politics-of-canals',
    title: 'Upstream, downstream: the quiet politics of canal maintenance',
    excerpt:
      'Beyond the grand inter-provincial debates lies a daily negotiation between irrigation engineers, farmers, and ageing concrete gates.',
    status: 'published',
    published_at: '2026-12-03',
    reading_time: 8,
    stage: 3,
    primary_author: { name: 'Farah Siddiqui', role: 'Contributing Editor' },
    tags: [tag('politics'), tag('economy')],
    body: [
      'Water policy is usually discussed in crisis years, when reservoirs run low or floodwaters crest. In ordinary seasons, the system relies on thousands of quiet handoffs across the Indus basin.',
      'Measuring flow accurately at the distributary level sounds unglamorous, yet small-holders consistently rank predictable scheduling ahead of almost any subsidy.',
      DUMMY_BODY_CLOSER,
    ],
    isDummy: true,
  },
  {
    id: 'mag-pol-draft',
    slug: 'draft-municipal-bond-primer',
    title: 'Draft: Can mid-sized Pakistani cities ever issue municipal bonds?',
    excerpt: 'Unpublished draft note held back to confirm the published-post filter.',
    status: 'draft',
    published_at: '2026-12-24',
    reading_time: 6,
    stage: 1,
    primary_author: { name: 'Editorial Desk', role: 'Draft' },
    tags: [tag('politics'), tag('economy')],
    body: ['Draft body.'],
    isDummy: true,
  },

  // --- Economy (4 published) ---
  {
    id: 'mag-eco-1',
    slug: 'sialkot-stitching-tables-and-export-margins',
    title: 'Inside the stitching tables that send match balls around the world',
    excerpt:
      'How family-run workshops in Sialkot balance hand-stitching standards, energy bills, raw material swings, and unforgiving European buyers.',
    status: 'published',
    published_at: '2026-12-20',
    reading_time: 8,
    stage: 1,
    primary_author: { name: 'Tariq Mahmood', role: 'Business Editor' },
    tags: [tag('economy')],
    body: [
      'Before a match ball crosses a customs desk in Rotterdam, it passes through dozens of gloved hands in Sialkot. Every panel weight, bladder rebound, and seam tension is checked against specifications that leave little margin for error.',
      'Factory owners speak less about export glory than about cash-flow calendars: gas pressure in winter, container lead times, and how long it takes to reclaim duty drawbacks.',
      'Yet the cluster remains resilient because skills live across streets, not inside a single corporation. When an urgent tournament order lands, workshops still coordinate within hours.',
      DUMMY_BODY_CLOSER,
    ],
    isDummy: true,
  },
  {
    id: 'mag-eco-2',
    slug: 'why-local-makers-are-building-direct-brands',
    title: 'The quiet factories finally building their own consumer brands',
    excerpt:
      'For decades, Faisalabad looms and Gujranwala foundries sold white-label goods abroad. A new generation is learning packaging, pricing, and direct retail at home.',
    status: 'published',
    published_at: '2026-12-16',
    reading_time: 6,
    stage: 3,
    primary_author: { name: 'Amina Raza', role: 'Features Writer' },
    tags: [tag('economy'), tag('ideas')],
    body: [
      'Selling containers of unbranded towels rewards volume and punishes experimentation. Building a household name inside Pakistan forces manufacturers to care about something entirely different: repeat trust.',
      'Founders who grew up on factory floors are discovering that honest sizing, plain care labels, and dependable customer replies win more loyalty than flashy launch campaigns.',
      DUMMY_BODY_CLOSER,
    ],
    isDummy: true,
  },
  {
    id: 'mag-eco-3',
    slug: 'anatomy-of-a-rooftop-solar-payback',
    title: 'What three summers of rooftop solar did to middle-class household budgets',
    excerpt:
      'Behind the boom in panels and inverters sits a massive shift in how families plan savings, credit, and neighbourhood grid sharing.',
    status: 'published',
    published_at: '2026-12-08',
    reading_time: 7,
    stage: 1,
    primary_author: { name: 'Zainab Ali', role: 'Economics Reporter' },
    tags: [tag('economy'), tag('society')],
    body: [
      'In housing schemes from Rawalpindi to Bahawalpur, the blue shimmer of solar arrays has become as common as overhead water tanks. For many households, the decision began as self-defence against summer tariffs.',
      'The second-order effects are only now becoming clear: lower daytime grid demand, informal installer networks, and fresh questions about fair net-metering policy.',
      DUMMY_BODY_CLOSER,
    ],
    isDummy: true,
  },
  {
    id: 'mag-eco-4',
    slug: 'how-wazirabad-cutlery-prices-steel-and-skill',
    title: 'Steel, heat, and patience: a morning in Wazirabad’s cutlery lanes',
    excerpt:
      'From raw bar stock to oil-tempered chef blades, tracking what actually goes into the price of a good Pakistani kitchen knife.',
    status: 'published',
    published_at: '2026-11-29',
    reading_time: 6,
    stage: 2,
    primary_author: { name: 'Tariq Mahmood', role: 'Business Editor' },
    tags: [tag('economy'), tag('culture')],
    body: [
      'A good blade does not hide shortcuts. Hold two similarly priced knives under fluorescent shop lights and the grind angle, spine polish, and handle rivet finish tell you everything about the workshop behind them.',
      'In Wazirabad, third-generation grinders say domestic buyers are finally asking about steel grade instead of only checking the sticker price.',
      DUMMY_BODY_CLOSER,
    ],
    isDummy: true,
  },

  // --- Society (3 published) ---
  {
    id: 'mag-soc-1',
    slug: 'commuter-buses-and-womens-working-hours',
    title: 'How a single reliable bus route reshapes who can work after dark',
    excerpt:
      'Urban mobility is rarely just an engineering problem. When transit runs on schedule, clinic shifts, university labs, and retail jobs open up overnight.',
    status: 'published',
    published_at: '2026-12-18',
    reading_time: 7,
    stage: 4,
    primary_author: { name: 'Hina Bokhari', role: 'Urban Affairs' },
    tags: [tag('society')],
    body: [
      'Ask commuters what they want from public transit and they rarely ask for luxury stations. They ask for predictable headways, safe lighting at the stop, and a fare card that works without arguments.',
      'Along corridors where electric feeder buses hold a steady ten-minute interval, shopkeepers and students alike describe a quieter, steadier evening street life.',
      DUMMY_BODY_CLOSER,
    ],
    isDummy: true,
  },
  {
    id: 'mag-soc-2',
    slug: 'small-town-libraries-that-refused-to-close',
    title: 'The small-town libraries kept alive by retired teachers and WhatsApp groups',
    excerpt:
      'Across districts where bookstores are scarce, modest reading rooms remain the busiest corners for exam prep, newspapers, and quiet conversation.',
    status: 'published',
    published_at: '2026-12-11',
    reading_time: 6,
    stage: 3,
    primary_author: { name: 'Kamran Ashraf', role: 'Features Writer' },
    tags: [tag('society'), tag('books')],
    body: [
      'Open the wooden register at six in the evening and you find the same pattern: medical entrance aspirants sharing tables with retired railway clerks reading the morning Urdu dailies.',
      'With modest community donations and better ventilation, these rooms quietly do the work that grand cultural complexes often promise and rarely sustain.',
      DUMMY_BODY_CLOSER,
    ],
    isDummy: true,
  },
  {
    id: 'mag-soc-3',
    slug: 'night-schools-and-the-second-shift-classroom',
    title: 'Second shift: teaching teenagers who work mornings in workshops',
    excerpt:
      'Inside vocational evenings where carpentry apprentices and delivery riders finish matriculation on their own terms.',
    status: 'published',
    published_at: '2026-12-01',
    reading_time: 8,
    stage: 2,
    primary_author: { name: 'Hina Bokhari', role: 'Urban Affairs' },
    tags: [tag('society')],
    body: [
      'Most education policy imagines a student whose day starts at eight and ends at two. In real commercial quarters, thousands of teenagers learn a trade from sunrise until late afternoon.',
      'Compact evening programmes that respect that schedule see dramatically lower dropout rates—especially when teachers connect arithmetic and reading directly to the work students already know.',
      DUMMY_BODY_CLOSER,
    ],
    isDummy: true,
  },

  // --- Ideas (3 published) ---
  {
    id: 'mag-ide-1',
    slug: 'case-for-boring-digital-public-infrastructure',
    title: 'In praise of boring digital infrastructure that actually works',
    excerpt:
      'Flashy portals come and go. What citizens remember are fast payment rails, readable forms, and receipts that hold up when something goes wrong.',
    status: 'published',
    published_at: '2026-12-19',
    reading_time: 6,
    stage: 4,
    primary_author: { name: 'Omar Farooq', role: 'Essayist' },
    tags: [tag('ideas')],
    body: [
      'Every institution wants to announce a flagship app. Far fewer invest in plain, accessible web pages that load on a slow 3G phone and explain a fee schedule without making you download a 14-megabyte PDF.',
      'Good civic technology disappears into daily habit. It respects your time, keeps clear records, and never requires a second trip to the counter just to verify a screenshot.',
      DUMMY_BODY_CLOSER,
    ],
    isDummy: true,
  },
  {
    id: 'mag-ide-2',
    slug: 'what-we-lose-when-we-ignore-repair-culture',
    title: 'What disappears when a country forgets how to repair things',
    excerpt:
      'From Peshawar’s appliance lanes to cycle mechanics in Lyallpur, repair is not nostalgia—it is practical engineering resilience.',
    status: 'published',
    published_at: '2026-12-09',
    reading_time: 7,
    stage: 1,
    primary_author: { name: 'Nadia Hassan', role: 'Columnist' },
    tags: [tag('ideas'), tag('culture')],
    body: [
      'Before disposability became fashionable, Pakistani households kept ceiling fans, steel tiffins, and leather satchels alive for decades through neighbourhood repair shops.',
      'Supporting spare-parts ecosystems and honest warranties saves foreign exchange and household money at the same time.',
      DUMMY_BODY_CLOSER,
    ],
    isDummy: true,
  },
  {
    id: 'mag-ide-3',
    slug: 'notes-on-writing-clearly-about-pakistan',
    title: 'Notes on writing clearly about ordinary life in Pakistan',
    excerpt:
      'Neither triumphalism nor despair gets us closer to how cities, markets, and families actually function.',
    status: 'published',
    published_at: '2026-11-26',
    reading_time: 5,
    stage: 2,
    primary_author: { name: 'Omar Farooq', role: 'Essayist' },
    tags: [tag('ideas')],
    body: [
      'Too much commentary treats a country of 240 million people as either a crisis headline or a tourism reel. The reality is steadier, stranger, and far more interesting.',
      'Good reporting starts with modest curiosity: who makes this, how much does it cost, who maintains it, and what changed since last year?',
      DUMMY_BODY_CLOSER,
    ],
    isDummy: true,
  },

  // --- Culture (3 published) ---
  {
    id: 'mag-cul-1',
    slug: 'brick-courtyards-and-the-forgotten-science-of-shade',
    title: 'Brick courtyards and the forgotten science of summer shade',
    excerpt:
      'Why older verandahs, deep eaves, and thick lime plaster still outperform glass boxes when June temperatures cross 45°C.',
    status: 'published',
    published_at: '2026-12-21',
    reading_time: 7,
    stage: 3,
    primary_author: { name: 'Marium Javed', role: 'Architecture & Design' },
    tags: [tag('culture'), tag('ideas')],
    body: [
      'Walk from a glass-curtain plaza into a shaded brick courtyard and the temperature drops before you even reach the door. Older builders understood thermal mass and cross-breezes intimately.',
      'A growing circle of young architects is returning to those basics—deep setbacks, terracotta screens, and local brick—without turning homes into museum replicas.',
      DUMMY_BODY_CLOSER,
    ],
    isDummy: true,
  },
  {
    id: 'mag-cul-2',
    slug: 'cassette-archives-and-the-sound-of-old-lahore',
    title: 'Digitizing the dusty cassette archives of Hall Road and beyond',
    excerpt:
      'Independent archivists are racing to rescue regional folk recordings, film rehearsals, and live mehfils before magnetic tape turns brittle.',
    status: 'published',
    published_at: '2026-12-12',
    reading_time: 8,
    stage: 2,
    primary_author: { name: 'Saad Niazi', role: 'Culture Editor' },
    tags: [tag('culture')],
    body: [
      'Stacked inside cardboard shoeboxes across old markets sit decades of sound: Punjabi wedding songs, Sindhi kafi sessions, and rare radio broadcasts recorded once and never pressed to vinyl.',
      'Small volunteer teams are cleaning decks, logging sleeve notes, and publishing high-resolution transfers so the next generation can hear them cleanly.',
      DUMMY_BODY_CLOSER,
    ],
    isDummy: true,
  },
  {
    id: 'mag-cul-3',
    slug: 'multani-blue-pottery-meets-the-modern-table',
    title: 'From shrine tilework to the everyday dinner table',
    excerpt:
      'How kiln masters in Multan and Hala are adapting centuries-old glazes for sturdy mugs, serving bowls, and restaurants.',
    status: 'published',
    published_at: '2026-12-04',
    reading_time: 5,
    stage: 4,
    primary_author: { name: 'Marium Javed', role: 'Architecture & Design' },
    tags: [tag('culture')],
    body: [
      'For craft to stay alive, it cannot live only in glass display cabinets. It has to survive dishwashers, hurried breakfasts, and daily handling.',
      'New food-safe firing techniques are giving classic cobalt and turquoise motifs a second life inside ordinary kitchens.',
      DUMMY_BODY_CLOSER,
    ],
    isDummy: true,
  },

  // --- Books (3 published) ---
  {
    id: 'mag-bok-1',
    slug: 'reading-list-south-asian-histories-worth-revisiting',
    title: 'Six histories of industry and trade that explain the modern map',
    excerpt:
      'From railway workshops to cotton exchanges, books that trace how cities grew around rails, rivers, and ports.',
    status: 'published',
    published_at: '2026-12-17',
    reading_time: 6,
    stage: 1,
    primary_author: { name: 'Ayesha Karim', role: 'Books Editor' },
    tags: [tag('books')],
    body: [
      'Good history feels like putting on glasses in a familiar room. Suddenly the alignment of a bazaar street or the name of a railway colony makes immediate sense.',
      'This seasonal reading list gathers approachable economic histories, memoirs by civil engineers, and classic monographs worth pulling off the back shelf.',
      DUMMY_BODY_CLOSER,
    ],
    isDummy: true,
  },
  {
    id: 'mag-bok-2',
    slug: 'art-of-translating-urdu-prose-without-stiffness',
    title: 'Translating Urdu prose without flattening its humour',
    excerpt:
      'Why idioms, household rhythms, and understatement often vanish when translators reach for overly formal English.',
    status: 'published',
    published_at: '2026-12-06',
    reading_time: 7,
    stage: 2,
    primary_author: { name: 'Ayesha Karim', role: 'Books Editor' },
    tags: [tag('books'), tag('ideas')],
    body: [
      'Every translator knows the temptation to over-explain a joke inside a footnote. Yet the best English editions trust the reader to catch the dryness of a pause or the sting of a polite compliment.',
      'Read aloud, the right translation keeps the pulse of the spoken sentence—sharp, intimate, and slightly mischievous.',
      DUMMY_BODY_CLOSER,
    ],
    isDummy: true,
  },
  {
    id: 'mag-bok-3',
    slug: 'small-independent-presses-finding-their-readers',
    title: 'How small independent presses are keeping serious non-fiction in print',
    excerpt:
      'Short print runs, sturdy paper stock, and direct mail orders are giving essays and monographs a quiet second wind.',
    status: 'published',
    published_at: '2026-11-24',
    reading_time: 5,
    stage: 3,
    primary_author: { name: 'Kamran Ashraf', role: 'Features Writer' },
    tags: [tag('books')],
    body: [
      'Without giant bookstore chains, publishers in Lahore, Karachi, and Islamabad have learned to sell directly to readers through literary festivals, reading circles, and carefully wrapped parcels.',
      'When a book arrives well-typeset and sewn to lie flat on a desk, people notice—and they keep it.',
      DUMMY_BODY_CLOSER,
    ],
    isDummy: true,
  },

  // --- Fiction & Poetry (3 published) ---
  {
    id: 'mag-fic-1',
    slug: 'the-clockmaker-of-anarkali',
    title: 'The Clockmaker of Anarkali',
    excerpt:
      'A short story about an inherited wall clock, an impatient nephew, and the afternoon the rain refused to stop.',
    status: 'published',
    published_at: '2026-12-15',
    reading_time: 10,
    stage: 2,
    primary_author: { name: 'Raza Kazim', role: 'Guest Contributor' },
    tags: [tag('fiction-poetry')],
    body: [
      'Every Thursday before closing, my uncle wound the brass regulator beside the shutter and listened for a beat that only he could hear. If it hesitated by a hair, he blamed the monsoon damp or the generator next door.',
      'When the shop finally passed to me, I expected silence to feel peaceful. Instead, the ticking filled every corner until I learned to answer it with tea and patience.',
      DUMMY_BODY_CLOSER,
    ],
    isDummy: true,
  },
  {
    id: 'mag-fic-2',
    slug: 'three-poems-after-december-fog',
    title: 'Three poems written after the December fog lifted',
    excerpt:
      'Quiet morning verse on brass kettles, train whistles past Shahdara, and the sharp blue sky that returns every January.',
    status: 'published',
    published_at: '2026-12-07',
    reading_time: 4,
    stage: 4,
    primary_author: { name: 'Mehwish Tariq', role: 'Poet' },
    tags: [tag('fiction-poetry')],
    body: [
      'I. By the platform gate, sparrows keep warmer counsel than the timetable / Steam climbs straight into the grey until the whistle cuts a seam through the morning.',
      'II. On the terrace parapet, oranges hold the only lamp in the lane / We peel them slowly, counting quiet houses across the roof.',
      DUMMY_BODY_CLOSER,
    ],
    isDummy: true,
  },
  {
    id: 'mag-fic-3',
    slug: 'letter-from-a-coastal-ferry',
    title: 'Letter from a Coastal Ferry',
    excerpt:
      'A quiet dispatch in prose about salt air, painted bows, and carrying a sack of dried apricots back upcountry.',
    status: 'published',
    published_at: '2026-11-28',
    reading_time: 6,
    stage: 3,
    primary_author: { name: 'Sadia Baloch', role: 'Guest Contributor' },
    tags: [tag('fiction-poetry')],
    body: [
      'The harbour empties before the tea stall shutters rise. Out past the breakwater, the city loses its arguments and turns into a pale band of lime and ochre along the tide.',
      'I have promised my cousin three things before winter ends: a tin of halwa, a notebook with plain paper, and a letter written slowly enough to sound like my own voice.',
      DUMMY_BODY_CLOSER,
    ],
    isDummy: true,
  },
];
