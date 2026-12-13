# KOPEM website — glossary

**Bahasa version**: The site at `/`, in Bahasa Melayu. It is the default and the
`x-default` locale for search engines.

**English version**: The same pages under `/en`. Each page is generated from the
same component with `lang="en"`, so the two versions cannot drift structurally.

**Language toggle**: The MS/EN control in the navbar and footer. It rewrites the
current path with `localizePath()`, preserving anchors such as `#sejarah`.

**Mega menu**: A Preline-powered navbar dropdown built from `src/navigation.ts`.
Menus may be `list` (icon + text) or `cards` (image + text). Card images come from
the KOPEM brochure and slide deck.

**Content source**: `src/data/kopem.ts`. One typed object per language; missing
translations are TypeScript errors. Source material lives in
`/Users/o/Desktop/W2AW/KOPEM/`.

**Delivery documents**: The brochure and presentation PDFs in `public/` are the
files linked from the Documents page and the Services page.
