import { FINDER_PATH, FINDER_CTA_EXCLUDED, MID_BEFORE_H2, MIN_H2 } from './finder-cta.mjs';

// Inserts a Collagen Finder banner part-way through long guide bodies (see
// finder-cta.mjs for the rules). Markup and classes match
// src/components/FinderCta.astro; styles live in src/styles/global.css.
function slugFromPath(path) {
  const m = /[\\/]content[\\/]guides[\\/]([^\\/]+)\.md$/.exec(path ?? '');
  return m ? m[1] : null;
}

const text = (value) => ({ type: 'text', value });
const el = (tagName, properties, children) => ({ type: 'element', tagName, properties, children });

function banner() {
  return el('a', { className: ['finder-cta', 'finder-cta--inline'], href: FINDER_PATH }, [
    el('span', { className: ['finder-cta__text'] }, [
      el('strong', {}, [text('Not sure which collagen to choose?')]),
      text('Filter jelly sticks, powders, liquids and capsules by format, flavour, source, allergens, dose and price.'),
    ]),
    el('span', { className: ['finder-cta__btn'] }, [text('Use the Collagen Finder →')]),
  ]);
}

export default function rehypeFinderCta() {
  return (tree, file) => {
    const slug = slugFromPath(file.path ?? file.history?.[0]);
    if (!slug || FINDER_CTA_EXCLUDED.has(slug)) return;
    const h2s = tree.children.filter((n) => n.type === 'element' && n.tagName === 'h2');
    if (h2s.length < MIN_H2) return;
    const target = h2s[MID_BEFORE_H2 - 1];
    tree.children.splice(tree.children.indexOf(target), 0, banner());
  };
}
