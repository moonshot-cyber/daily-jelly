import { defineCollection, z } from 'astro:content';

const guides = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    // Search-result <title>, when it needs to differ from the on-page H1.
    // Falls back to title.
    metaTitle: z.string().optional(),
    excerpt: z.string(),
    // Search-result description, when it needs to differ from the excerpt.
    // The excerpt also renders as the visible card blurb on every listing
    // page, so keeping the two separate lets the meta description be tuned
    // for search without changing what readers see on the cards.
    metaDescription: z.string().optional(),
    readTime: z.string(),
    publishDate: z.string(),
    // Which cluster hub this article belongs to (see CLUSTERS in
    // src/lib/config.ts for display names/intros) — required, no default,
    // so a new article with no cluster fails the build instead of silently
    // never appearing on any hub or in any "back to cluster" link.
    cluster: z.enum(['types-and-ingredients', 'common-questions', 'korean-imports', 'right-for-me', 'comparisons']),
    // Written but not yet due to ship, per the staggered publish schedule.
    // Filtered out of every collection read (index, [slug] routes, homepage)
    // so committing a draft has zero effect on the live site — publishing is
    // the draft:true -> false flip, not the first commit.
    draft: z.boolean().default(false),
    dateModified: z.string().optional(),
    // Real, already-hotlinked retailer product photography reused for this
    // article's social-share preview and Article schema image — never a new
    // or fabricated image. Omit rather than invent one if nothing fits.
    image: z.string().optional(),
    imageCredit: z.string().optional(),
    // Optional product summary tile, for articles about one specific product
    // (brand reviews). Renders under the title, above the body. Facts only,
    // copied from the article's own tables, never new claims. `tested` says
    // whether we used the product ourselves; untested reviews show a visible
    // "Not tested by us" badge. The image is optional and must come from an
    // approved source: Amazon's own Associates tools (SiteStripe/PA API image,
    // linking back to Amazon), the brand with permission, or our own photo.
    // An image needs both imageCredit and imageHref (where it links) or the
    // build fails; with no image the tile renders text-only.
    product: z.object({
      name: z.string(),
      brand: z.string(),
      tested: z.boolean().default(false),
      facts: z.array(z.object({ label: z.string(), value: z.string() })).min(1).max(6),
      asOf: z.string(),
      // Amazon UK ASIN. When set, the tile shows Amazon's current product
      // image via api/amazon-image.js (Creators API, fetched at request time,
      // never stored), linked to the Amazon listing with our Associates tag.
      // Falls back to the text tile if the API can't supply one. Takes
      // precedence over `image`.
      asin: z.string().regex(/^[A-Z0-9]{10}$/, 'asin must be a 10-character Amazon ASIN').optional(),
      image: z.string().url().optional(),
      imageCredit: z.string().optional(),
      imageHref: z.string().url().optional(),
      links: z.array(z.object({
        name: z.string(),
        href: z.string().url(),
        affiliate: z.boolean().default(false),
        amazon: z.boolean().default(false),
      })).max(3).optional(),
    }).refine(
      (p) => !p.image || (p.imageCredit && p.imageHref),
      { message: 'product.image needs imageCredit and imageHref' },
    ).refine(
      (p) => !p.image || !/amazon|media-amazon/.test(p.image),
      { message: 'Amazon images must use product.asin, not product.image' },
    ).optional(),
    // Optional FAQ block — single source of truth for both the visible FAQ
    // section on the page and its matching FAQPage JSON-LD, so the two can
    // never drift out of sync.
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
  }),
});

export const collections = { guides };
