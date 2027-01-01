// Site-wide configuration
// Update these values as the project moves from research → live affiliate site

export const SITE = {
  name: 'Daily Jelly',
  tagline: 'Collagen Jelly Sticks – coming to the UK',
  description:
    "An independent UK guide to Korean collagen jelly sticks and inner-beauty snacks — what they are, how they compare to gummies and powders, and where to buy them.",
  url: 'https://dailyjelly.co.uk',
  affiliateDisclosure:
    'This site contains affiliate links. If you buy through one, we may earn a small commission at no extra cost to you. See our disclosure for details.',
  // Amazon's Operating Agreement requires this exact sentence, verbatim, wherever
  // Amazon links are promoted (and site-wide) — no paraphrasing it.
  amazonDisclosure: 'As an Amazon Associate I earn from qualifying purchases.',
  year: new Date().getFullYear(),
};

// Guide cluster hubs — single source of truth for display name, hub intro,
// and slug, used by the hub pages, /guides index, the homepage, each guide's
// "back to cluster" link, and the footer nav. Order here is display order
// everywhere these are listed.
export const CLUSTERS = [
  {
    slug: 'types-and-ingredients',
    name: 'Types & Ingredients',
    intro: 'What\'s actually in a jelly stick — collagen sources, doses, and how the six products we track compare.',
    // Search-result copy only — the nav label, footer link, breadcrumb and
    // H1 keep using `name`. Optional on every cluster; falls back to
    // name/intro when absent.
    metaTitle: 'Collagen Jelly Ingredients, Types and Doses',
    metaDescription: 'What\'s in a collagen jelly stick: marine, bovine and vegan collagen, the dose per stick, and how the six products we track compare.',
    // Optional short section shown above the guide list on page 1 of the hub
    // only. Paragraphs are trusted HTML, so they can carry links.
    introSection: {
      heading: 'What is in a collagen jelly supplement?',
      paragraphs: [
        'Mostly fruit concentrate or flavouring, a gelling agent and collagen peptides. Of the six products we track, four use fish (marine) collagen, one uses bovine collagen, and one is a vegan blend that contains no collagen at all.',
        'The collagen dose varies a lot. The sticks that state one give 1,000mg, 2,500mg or 5,000mg each. Some also add ingredients such as vitamin C or hyaluronic acid, so read the label rather than the front of the box. Our <a href="/guides/collagen-jelly-stick-benefits-and-ingredients/">ingredients guide</a> compares them, and our <a href="/guides/collagen-jelly-stick-side-effects-fish-allergies/">fish allergy guide</a> covers who should be careful.',
      ],
    },
  },
  {
    slug: 'common-questions',
    name: 'Common Questions',
    intro: 'Fast, honest answers to the specific things people actually ask about collagen and this format.',
  },
  {
    slug: 'korean-imports',
    name: 'Korean Imports & UK Availability',
    intro: 'Why this format is everywhere in Korea and still rare here, and what that means for buying one.',
  },
  {
    slug: 'right-for-me',
    name: 'Is It Right For Me?',
    intro: 'Audience-specific evidence and questions — age, sex, diet, and who the research actually applies to.',
    leadLink: {
      href: '/which-collagen-is-right-for-me/',
      text: 'which collagen is right for me',
      prefix: 'Choosing a product? Filter the ones we\'ve checked by format, flavour, source and price:',
    },
  },
  {
    slug: 'comparisons',
    name: 'Buying Comparisons',
    intro: 'Jelly sticks measured against the formats, brands and categories already established in the UK.',
    // Optional link shown first under the intro on page 1 of the hub only.
    leadLink: {
      href: '/guides/best-collagen-jelly-sticks-uk/',
      text: 'the best collagen jelly sticks in the UK',
      prefix: 'Shopping for jelly sticks? See our picks of',
    },
    // Optional link shown under the intro on page 1 of the hub only.
    featuredLink: {
      href: '/guides/elavate-collagen-label-dose-price/',
      text: 'Elavate (Elevate) collagen: price, dose and ingredients',
    },
  },
];

// Associates tracking ID for Daily Jelly, created in Associates Central
// (Account Settings → Manage Your Tracking IDs).
export const AMAZON_ASSOCIATES_TAG = 'dailyjelly-21';

// eBay Partner Network campaign ID — approved 2026-09-06. Generated via
// EPN's own Link Generator tool (not hand-built) — see EBAY_LISTINGS below
// for the actual tracked href. If more eBay listings are added later,
// generate each one's link through the same tool rather than pattern-
// matching this URL's query params.
export const EBAY_PARTNER_CAMPAIGN_ID = '5339204118';

// eBay listings for jelly-stick products, checked individually for seller
// reliability (2026-09-14) — most eBay listings in this niche are private
// sellers with no-returns policies, which don't meet the bar used
// elsewhere on this site. Only list sellers that are registered
// businesses with a real returns policy.
export const EBAY_LISTINGS = [
  {
    name: 'Chunho N Care Pomegranate Collagen Jelly Sticks (50 Pack)',
    seller: 'Mode Global Market (business seller, 272 ratings, 98.2% positive, 30-day returns)',
    priceGBP: '£38.40 + £13.40 delivery from South Korea',
    href: 'https://www.ebay.co.uk/itm/318364144761?mkcid=1&mkrid=710-53481-19255-0&siteid=3&campid=5339204118&customid=&toolid=10001&mkevt=1',
  },
];

// Homepage teaser strip — real jelly-stick product photography, hotlinked
// directly from each retailer's own product page (not downloaded/rehosted).
// Verified live on YesStyle (2026-09-04). Re-check occasionally — retailers
// reshuffle product photography and retire SKUs. For the researched "best
// of" buying guide (different, wider product set), see GUIDE_PRODUCTS below.
export const PRODUCTS = [
  {
    slug: 'everydaze-essential-collagen-jelly-stick',
    name: 'EVERYDAZE Essential Collagen Solution Jelly Stick',
    retailer: 'YesStyle',
    image: 'https://d1flfk77wl2xk4.cloudfront.net/Assets/92/884/XXL_p0211888492.jpg',
    href: 'https://www.awin1.com/cread.php?awinmid=15448&awinaffid=3091169&ued=https%3A%2F%2Fwww.yesstyle.com%2Fen%2Feverydaze-essential-collagen-solution-jelly-stick-4-types-peach%2Finfo.html%2Fpid.1130721642',
  },
  {
    slug: 'grn-volume-up-collagen-jelly',
    name: 'grn+ Volume Up Collagen Jelly',
    retailer: 'YesStyle',
    image: 'https://d1flfk77wl2xk4.cloudfront.net/Assets/grn-volume-up-collagen-jelly-15g-x-14-sticks/12/264/XXL_p0219426412.jpg',
    href: 'https://www.awin1.com/cread.php?awinmid=15448&awinaffid=3091169&ued=https%3A%2F%2Fwww.yesstyle.com%2Fen%2Fgrn-volume-up-collagen-jelly-15g-x-14-sticks%2Finfo.html%2Fpid.1134976961',
  },
  {
    slug: 'foodology-collagen-centella-jelly',
    name: 'FOODOLOGY Collagen Centella Jelly',
    retailer: 'YesStyle',
    image: 'https://d1flfk77wl2xk4.cloudfront.net/Assets/foodology-collagen-centella-jelly-25g-x-10-sticks/25/294/XXL_p0219429425.jpg',
    href: 'https://www.awin1.com/cread.php?awinmid=15448&awinaffid=3091169&ued=https%3A%2F%2Fwww.yesstyle.com%2Fen%2Ffoodology-collagen-centella-jelly-25g-x-10-sticks%2Finfo.html%2Fpid.1134977380',
  },
];

// The researched "where to buy" buying guide — six products, checked live
// against each brand/retailer's own product page (2026-09-05). Facts here
// are sourced from the seller's own listing (pack size, price, labelled
// dose) — treat prices as a snapshot, not a live feed, and re-check before
// publishing an update. Do NOT add invented mg/claims figures — if a fact
// can't be confirmed from the source, say so in the copy instead of guessing.
export const GUIDE_PRODUCTS = [
  {
    slug: 'bb-lab-pomegranate-collagen-s',
    name: 'BB LAB Pomegranate Collagen S',
    brand: 'BB LAB',
    bestFor: 'Best overall — the most "original" Korean stick',
    quickPick: 'overall',
    type: 'Marine (fish) collagen',
    packSize: '14 sticks, 20g each',
    dose: '~1,000mg fish collagen + 18,600mg pomegranate concentrate per stick (as labelled)',
    doseMgPerStick: 1000,
    dailyUse: '1 stick a day',
    // 31 December 2026: the single 14-stick pack was temporarily out of stock
    // at YesStyle, so Stylevana's three-pack set leads. When YesStyle restocks,
    // put it back first and restore the single-pack price wording here, on the
    // homepage and in best-collagen-jelly-sticks-uk.
    priceGBP: 'Set of three 14-stick packs €56.39 at Stylevana (was €70.53), 31 December 2026. Single 14-stick pack temporarily out of stock at YesStyle; last seen at £18–24',
    priceLowGBP: 18,
    priceHighGBP: 24,
    pricePerServing: 'About €1.34 per stick in the Stylevana set (single pack ~£1.30–1.70)',
    ukPath: [
      { name: 'Stylevana (set of three 14-stick packs)', href: 'https://www.awin1.com/cread.php?awinmid=106621&awinaffid=3091169&ued=https%3A%2F%2Fwww.stylevana.com%2Fen_EU%2Fbb-lab-pomegranate-collagen-s-20g-14-packets-3ea-set.html' },
      { name: 'YesStyle (single pack, temporarily out of stock)', href: 'https://www.awin1.com/cread.php?awinmid=15448&awinaffid=3091169&ued=https%3A%2F%2Fwww.yesstyle.com%2Fen%2Fnutrione-bb-lab-pomegranate-collagen-s-20g-x-14-sticks%2Finfo.html%2Fpid.1120234762' },
    ],
    pros: [
      'The Olive Young–famous format — closest thing to "the original" Korean jelly stick',
      'Fish collagen and pomegranate concentrate amounts are clearly labelled',
    ],
    cons: [
      'No UK high-street stockist — international checkout either way',
      'Single 14-stick pack temporarily out of stock at YesStyle on 31 December 2026; Stylevana\'s set is three packs (42 sticks), priced in euros',
      'Contains fish collagen — worth checking against any allergy',
    ],
    image: 'https://d1flfk77wl2xk4.cloudfront.net/Assets/19/869/XXL_p0189986919.jpg',
    imageRetailer: 'YesStyle',
  },
  {
    slug: 'foodology-collagen-centella',
    name: 'FOODOLOGY Collagen Centella Jelly',
    brand: 'FOODOLOGY',
    bestFor: 'Best for wider retailer stock',
    quickPick: 'uk-path',
    type: 'As labelled by FOODOLOGY',
    packSize: '10 sticks, 25g each',
    dose: "Collagen peptides + Centella Asiatica extract — we couldn't confirm an exact mg figure from the listing, check the pack",
    dailyUse: '1 stick a day',
    priceGBP: '£14.40 per pack of 10 at YesStyle on 31 December 2026, on a discount from £18.37',
    priceLowGBP: 14.40,
    priceHighGBP: 18.37,
    pricePerServing: '~£1.44 per stick (~£1.84 at the full price)',
    ukPath: [
      { name: 'YesStyle', href: 'https://www.awin1.com/cread.php?awinmid=15448&awinaffid=3091169&ued=https%3A%2F%2Fwww.yesstyle.com%2Fen%2Ffoodology-collagen-centella-jelly-25g-x-10-sticks%2Finfo.html%2Fpid.1134977380' },
    ],
    pros: [
      'Stocked across several Korean-beauty resellers, so easier to find in stock than most',
      'Centella Asiatica is a well-known, well-studied K-beauty skin-soothing ingredient',
    ],
    cons: [
      'Smaller 10-stick pack — check the price per stick, not just the pack price',
      "Don't confuse with FOODOLOGY's separate 'Cutting' jelly — that's a fibre product, not collagen",
    ],
    image: 'https://d1flfk77wl2xk4.cloudfront.net/Assets/foodology-collagen-centella-jelly-25g-x-10-sticks/25/294/XXL_p0219429425.jpg',
    imageRetailer: 'YesStyle',
  },
  {
    slug: 'cloo9-collagen-jelly',
    name: 'Cloo9 Collagen Jelly',
    brand: 'Cloo9',
    bestFor: 'Best high-dose, UK-facing DTC brand',
    quickPick: false,
    type: 'Marine collagen (hydrolysed, Type I)',
    packSize: '28 sticks per pack (Peach or Cherry)',
    dose: '5,000mg marine collagen per stick, as stated by Cloo9',
    doseMgPerStick: 5000,
    dailyUse: '1 stick a day, no water needed',
    priceGBP: '£64 per pack of 28',
    priceLowGBP: 64,
    priceHighGBP: 64,
    pricePerServing: '~£2.29 per stick',
    ukPath: [
      { name: 'Cloo9 (direct)', href: 'https://www.cloo9.com/products/collagen-jelly-peach' },
    ],
    pros: [
      'The highest labelled dose on this list (5,000mg vs. ~1,000–2,500mg elsewhere)',
      'Sold direct in GBP with UK delivery — no international checkout',
    ],
    cons: [
      'The highest price per stick and the highest pack cost (£64) — though it\'s the cheapest per 1,000mg, since the dose is roughly double the rest',
      "Newer, smaller brand — much less of a track record than the Korean imports",
    ],
    image: 'https://www.cloo9.com/cdn/shop/files/Peach_Collagen_Jelly.1_1919611a-4725-44a0-b1d0-2110b5d05e77.jpg?v=1761239312&width=800',
    imageRetailer: 'Cloo9',
  },
  {
    slug: 'yixo-vegan-collagen-jelly',
    name: 'YIXO Vegan Collagen Jelly',
    brand: 'YIXO',
    bestFor: 'Best vegan option',
    quickPick: 'vegan',
    type: 'Vegan / plant-based',
    packSize: '21 jellies — a "7-day ritual" at 3 per day, not a 1-a-day stick like the others',
    dose: 'Plant-based collagen-support peptides + Vitamin C + Hyaluronic Acid, as labelled',
    collagenNotComparable: true,
    dailyUse: '3 jellies a day for 7 days',
    priceGBP: '£26 per pack of 21',
    priceLowGBP: 26,
    priceHighGBP: 26,
    pricePerServing: '~£1.24 per jelly — but you eat 3 a day, so ~£3.71/day',
    ukPath: [
      { name: 'YIXO (direct)', href: 'https://yixo.co.uk/pages/collagen-jelly' },
    ],
    pros: [
      'UK-based brand — one of the fastest, simplest deliveries here alongside the Amazon UK option',
      'The only genuinely vegan option on this list',
    ],
    cons: [
      '"Vegan collagen" is marketing shorthand — there\'s no plant equivalent of animal collagen, so this is a collagen-support blend, not collagen itself',
      'You eat 3 jellies a day, not 1 — the real daily cost is higher than the pack price suggests',
    ],
    image: 'https://yixo.co.uk/cdn/shop/files/YIXO_vegan_collagen_non-alcoholic_jellies.png?v=1777243406&width=1536',
    imageRetailer: 'YIXO',
  },
  {
    slug: 'now-foods-collagen-jelly-beauty-complex',
    name: 'NOW Foods Collagen Jelly Beauty Complex',
    brand: 'NOW Foods',
    bestFor: 'Best from a retailer you already trust, but sold out at Welzo',
    // Welzo showed both flavours sold out on 30 and 31 December 2026. If it
    // restocks, delete this flag and restore the price and bestFor wording.
    unavailable: true,
    quickPick: false,
    type: 'Bovine collagen (VERISOL)',
    packSize: '10 sticks (Sweet Orange or Sweet Plum)',
    dose: '2.5g hydrolysed bovine collagen (Types I & III, VERISOL) per stick, as labelled',
    doseMgPerStick: 2500,
    dailyUse: '1 stick a day',
    priceGBP: 'Sold out at Welzo on 31 December 2026. Last seen at £16.03 per pack of 10',
    priceLowGBP: 16.03,
    priceHighGBP: 16.03,
    pricePerServing: '~£1.60 per stick',
    ukPath: [
      { name: 'Welzo', href: 'https://welzo.com/products/now-foods-collagen-jelly-beauty-complex-10-jelly-sticks?sca_ref=12272194.sbfvZzpjwCn' },
    ],
    pros: [
      'NOW Foods is an established supplement brand most UK shoppers already recognise',
      'Bought from a UK pharmacy-style retailer, not an international K-beauty importer',
    ],
    cons: [
      'Sold out: Welzo showed both flavours as sold out on 31 December 2026, with no restock date',
      'Bovine, not marine, collagen — a different source if that matters to you',
      "Less of the Korean 'inner beauty snack' framing — closer to a conventional supplement in jelly form",
    ],
    image: 'https://welzo.com/cdn/shop/files/image_2024-07-05_6687c4b04b07d.jpg?v=1752225608&width=1500',
    imageRetailer: 'Welzo',
  },
  {
    slug: 'hamchorok-rg-pomegranate-collagen-jelly',
    name: 'HAMCHOROK Rg+ Pomegranate Collagen Jelly Stick',
    brand: 'HAMCHOROK',
    bestFor: 'Biggest pack, but currently unavailable on Amazon UK',
    // Amazon UK showed "Currently unavailable" on 27 December 2026. This flag
    // relabels the product card and marks its schema out of stock. If it returns,
    // delete it, set quickPick back to 'amazon' and restore the price wording
    // here, on /where-to-buy and in the guides that mention it.
    unavailable: true,
    quickPick: false,
    type: 'Marine (fish) collagen',
    packSize: '30 sticks, 20g each (confirmed from the nutrition label)',
    dose: 'Pomegranate concentrate, fermented black ginseng concentrate, and low-molecular-weight fish collagen. The box states 1,000mg of fish collagen (5% of a 20g stick)',
    doseMgPerStick: 1000,
    dailyUse: '1 stick a day',
    // Deliberately a band, not Amazon's live price, and no rating data, and no
    // product image: Amazon's Associates IP Licence doesn't cover figures or
    // photos copied from a listing. Every other product here is shown as a
    // band too. Omitting `image` renders the typographic fallback tile.
    priceGBP: 'Unavailable on 27 December 2026. Last seen at £36–42 per pack of 30',
    priceLowGBP: 36,
    priceHighGBP: 42,
    pricePerServing: '~£1.20–1.40 per stick',
    ukPath: [
      { name: `Amazon UK`, href: `https://www.amazon.co.uk/dp/B0C4KQPXQ8?tag=${AMAZON_ASSOCIATES_TAG}` },
    ],
    pros: [
      'The biggest pack on this list: 30 sticks, a full month at one a day',
      'The box states its collagen dose: 1,000mg per stick',
    ],
    cons: [
      'Out of stock: Amazon UK listed it as "Currently unavailable" on 27 December 2026 and doesn\'t say when or if it will return',
      "The second-priciest pack on this list after Cloo9's, though with 30 sticks the cost per stick is among the lower on the list",
      'The Amazon listing itself leans on unproven claims (anti-ageing, immunity) — we don\'t repeat those; go by the ingredients, not the title',
    ],
    isAmazon: true,
  },
];

// UK Collagen Price Index — cost per 1,000mg of collagen across real,
// currently-available UK products, jelly sticks and otherwise. Every price
// and dose here is checked against the retailer's own listing (not a brand's
// marketing copy) on the date noted below. This is a living reference page,
// not a one-off — re-check and expand it periodically rather than treating
// it as finished. Entries are ONLY included if a genuine mg dose is stated
// on the listing; several jelly sticks already in GUIDE_PRODUCTS are
// deliberately excluded here: HAMCHOROK because it's unavailable, FOODOLOGY and YIXO because their
// dose isn't stated, and inventing one to compute a cost-per-1000mg figure
// would be exactly the kind of fabricated number this site doesn't do.
export const PRICE_INDEX_LAST_CHECKED = 'September 2026';

export const PRICE_INDEX = [
  {
    name: 'Zooki Marine Collagen (Regular Strength)',
    brand: 'Zooki',
    format: 'Liquid sachet',
    packSize: '14 sachets',
    doseMg: 5000,
    priceGBP: 23.99,
    href: 'https://zooki.com/products/marine-collagen-liquid-5000mg',
    sourceNote: "Brand's own site, one-time price (not the subscription-discounted price)",
  },
  {
    name: 'Absolute Collagen Premium Marine Collagen Powder',
    brand: 'Absolute Collagen',
    format: 'Powder sachet',
    packSize: '14 sachets',
    doseMg: 8000,
    priceGBP: 33.99,
    href: 'https://www.absolutecollagen.com/products/premium-marine-collagen-powder',
    sourceNote: "Brand's own site, one-time price (subscription price is £27.99)",
  },
  {
    name: 'NOW Foods Collagen Jelly Beauty Complex',
    brand: 'NOW Foods',
    format: 'Jelly stick',
    packSize: '10 sticks',
    doseMg: 2500,
    priceGBP: 16.03,
    href: 'https://welzo.com/products/now-foods-collagen-jelly-beauty-complex-10-jelly-sticks?sca_ref=12272194.sbfvZzpjwCn',
    sourceNote: 'Welzo listing — VERISOL bovine collagen peptide',
  },
  {
    name: 'Cloo9 Collagen Jelly',
    brand: 'Cloo9',
    format: 'Jelly stick',
    packSize: '28 sticks',
    doseMg: 5000,
    priceGBP: 64,
    href: 'https://www.cloo9.com/products/collagen-jelly-peach',
    sourceNote: "Brand's own site — marine collagen",
  },
  {
    name: 'BB LAB Pomegranate Collagen S',
    brand: 'BB LAB',
    format: 'Jelly stick',
    packSize: '14 sticks',
    doseMg: 1000,
    priceGBPLow: 18,
    priceGBPHigh: 24,
    href: 'https://www.awin1.com/cread.php?awinmid=15448&awinaffid=3091169&ued=https%3A%2F%2Fwww.yesstyle.com%2Fen%2Fnutrione-bb-lab-pomegranate-collagen-s-20g-x-14-sticks%2Finfo.html%2Fpid.1120234762',
    sourceNote: 'YesStyle listing — marine collagen, price checked as a band not a fixed figure',
  },
];
