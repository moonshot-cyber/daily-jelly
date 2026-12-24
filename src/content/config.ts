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
    // Optional FAQ block — single source of truth for both the visible FAQ
    // section on the page and its matching FAQPage JSON-LD, so the two can
    // never drift out of sync.
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
  }),
});

export const collections = { guides };
