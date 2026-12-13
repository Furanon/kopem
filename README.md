# KOPEM website

Bilingual website for **Koperasi Pemandu-Pemandu E-Hailing Malaysia Berhad (W-6-1225)**.
Bahasa Melayu is the primary language at the site root. The English version lives
under `/en` and the Simplified Chinese version under `/cn`. The BM / EN / CN
language switcher sits in the navigation bar and in the footer.

Published with GitHub Pages at **https://furanon.github.io/kopem/**. `base: '/kopem'`
in `astro.config.mjs` and the helpers in `src/i18n.ts` keep every internal link,
asset and canonical URL inside that subpath. `.github/workflows/deploy.yml` builds
and publishes on every push to `main`; `public/.nojekyll` keeps the `_astro` assets
from being skipped by Pages.

## Run locally

```bash
cd /Users/o/Desktop/W2AW/DataNova-main
pnpm install
pnpm dev          # http://localhost:4321
pnpm check        # astro check
pnpm build        # static output in dist/
pnpm preview
```

Node 22+ is required. `pnpm` is available at `/Users/o/Desktop/W2AW/bin/pnpm`.

## Where things live

| File | Purpose |
| --- | --- |
| `src/i18n.ts` | Language detection, URL helpers, BM/EN/CN toggle and shared strings |
| `src/data/kopem.ts` | All editorial copy in both languages (source: KOPEM brochure, slides and certificate) |
| `src/navigation.ts` | Mega menus, footer link columns and menu card images |
| `src/components/pages/` | One component per page; each receives `lang="ms"` or `lang="en"` |
| `src/components/pages/Register.astro` | Minimal registration form; `WHATSAPP_NUMBER` sets the message recipient |
| `src/pages/index.astro`, `src/pages/[...slug].astro` | Bahasa Melayu routes |
| `src/pages/en/` | The same routes in English |
| `src/pages/cn/` | The same routes in Simplified Chinese |
| `src/components/sections/Navbar.astro` | Floating navigation with Preline mega menus and language toggle |
| `src/assets/images/kopem/` | Logo, certificate and images rendered from KOPEM PDFs |
| `public/` | Brochure/PDF downloads, icons, social sharing image |

To add a page, add a component in `src/components/pages/`, register its slug in both
`[...slug].astro` files, and add translated copy to `src/data/kopem.ts`.

## Before deploying to a different host

- Change `site` and `base` in `astro.config.mjs`, then check links with `pnpm build`.
  Set `base: '/'` for a root-level domain or Vercel deployment.
- Update contact names/phones in `src/data/kopem.ts` if the brochure details change.
- The site is fully static; any static host works. The original template's CMS,
  database, forms and travel-app features were removed.

The untouched original template source is backed up at
`/Users/o/Desktop/W2AW/backup-datanova-<timestamp>/`.
