# KOPEM website — glossary

**Bahasa version**: The site at `/`, in Bahasa Melayu. It is the default and the
`x-default` locale for search engines.

**English version**: The same pages under `/en`, generated from the same
components with `lang="en"`.

**Chinese version**: The same pages under `/cn`, in Simplified Chinese, with
`lang="zh"` internally and `zh-Hans` in HTML metadata.

**Language toggle**: The BM / EN / CN control in the navbar and footer. It
rewrites the current path with `localizePath()`, preserving anchors such as
`#sejarah`. The internal language codes are `ms`, `en` and `zh`; the Chinese URL
segment is `cn`.

**Mega menu**: A Preline-powered navbar dropdown built from `src/navigation.ts`.
Menus may be `list` (icon + text) or `cards` (image + text). Card images come from
the KOPEM brochure and slide deck.

**Content source**: `src/data/kopem.ts`. One typed object per language; missing
translations are TypeScript errors. Source material lives in
`/Users/o/Desktop/W2AW/KOPEM/`.

**Delivery documents**: The brochure and presentation PDFs in `public/` are the
files linked from the Documents page and the Services page.
