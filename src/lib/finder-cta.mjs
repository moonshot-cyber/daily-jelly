// Shared settings for the Collagen Finder banner (src/components/FinderCta.astro
// and the mid-article copy inserted by src/lib/rehype-finder-cta.mjs).

export const FINDER_PATH = '/which-collagen-is-right-for-me/';

// Guides that never show the banner. These are the topical-skincare
// disambiguation pages, which Content scope says route readers elsewhere and
// recommend nothing (content-queue.md, "Content scope").
export const FINDER_CTA_EXCLUDED = new Set([
  'collagen-sticks-vs-collagen-wands',
  'can-skin-absorb-collagen',
  'collagen-jelly-cream-vs-collagen-jelly-you-eat',
  'collagen-face-masks-do-they-get-collagen-into-skin',
]);

// Mid-article banner: inserted before the Nth <h2> of a guide body, and only
// in guides with at least MIN_H2 <h2> headings, so it never sits near the
// top or runs into the end-of-article banner.
export const MID_BEFORE_H2 = 3;
export const MIN_H2 = 5;
