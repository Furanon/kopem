/**
 * Language plumbing for the KOPEM site.
 *
 * Bahasa Melayu is the primary language and lives at the root (`/`). English
 * lives under `/en`. Keeping the language in the URL (rather than in a cookie)
 * makes both versions shareable, indexable and safe with client-side routing.
 */

export type Lang = 'ms' | 'en';

export interface LanguageOption {
  code: Lang;
  label: string;
  name: string;
}

export const LANGUAGES: readonly LanguageOption[] = [
  { code: 'ms', label: 'MS', name: 'Bahasa Melayu' },
  { code: 'en', label: 'EN', name: 'English' },
];

function isLang(value: string | undefined): value is Lang {
  return value === 'ms' || value === 'en';
}

/** Astro's configured base, without a trailing slash (`''` or `/kopem`). */
const BASE = (import.meta.env.BASE_URL ?? '/').replace(/\/$/, '');

/** Remove the deployment base from a URL path. */
function stripBase(path: string): string {
  if (BASE && (path === BASE || path.startsWith(`${BASE}/`))) {
    return path.slice(BASE.length) || '/';
  }
  return path;
}

/** Add the deployment base to a site-root-relative path. */
export function withBase(path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (!BASE) return clean;
  return clean === '/' ? `${BASE}/` : `${BASE}${clean}`;
}

/** Read the language from the first path segment after the base. */
export function langFromPath(pathname: string): Lang {
  const first = stripBase(pathname).split('/').filter(Boolean)[0];
  return isLang(first) ? first : 'ms';
}

/** Strip base and language prefix, returning a site-root-relative path. */
export function barePath(path: string): string {
  const clean = stripBase(path.startsWith('/') ? path : `/${path}`);
  return clean.replace(/^\/(ms|en)(?=\/|$)/, '') || '/';
}

/** Build the full URL path of `path` in the requested language. */
export function localizePath(path: string, lang: Lang): string {
  const bare = barePath(path);
  return withBase(
    lang === 'ms' ? bare : bare === '/' ? '/en' : `/en${bare}`
  );
}

/** The equivalent URL of the current page in the other language. */
export function alternatePath(pathname: string): string {
  return localizePath(pathname, langFromPath(pathname) === 'ms' ? 'en' : 'ms');
}

export interface UiStrings {
  skipToContent: string;
  nav: {
    home: string;
    toggleLabel: string;
    openMenu: string;
    closeMenu: string;
    cta: string;
    languageLabel: string;
  };
  footer: {
    about: string;
    links: string;
    resources: string;
    contact: string;
    copyright: string;
    registration: string;
    backToTop: string;
  };
  common: {
    download: string;
    openDocument: string;
    readMore: string;
    backHome: string;
    notFoundTitle: string;
    notFoundBody: string;
    notFoundCta: string;
  };
}

export const ui: Record<Lang, UiStrings> = {
  ms: {
    skipToContent: 'Pergi ke kandungan utama',
    nav: {
      home: 'Utama',
      toggleLabel: 'Buka / tutup menu',
      openMenu: 'Buka menu navigasi',
      closeMenu: 'Tutup menu navigasi',
      cta: 'Jadi Anggota',
      languageLabel: 'Pilih bahasa',
    },
    footer: {
      about: 'Tentang KOPEM',
      links: 'Pautan Pantas',
      resources: 'Sumber',
      contact: 'Hubungi Kami',
      copyright: 'Hak Cipta Terpelihara',
      registration: 'No. Pendaftaran',
      backToTop: 'Kembali ke atas',
    },
    common: {
      download: 'Muat turun',
      openDocument: 'Lihat dokumen',
      readMore: 'Ketahui lebih lanjut',
      backHome: 'Kembali ke laman utama',
      notFoundTitle: 'Halaman tidak ditemui',
      notFoundBody:
        'Maaf, halaman yang anda cari tidak wujud atau telah dipindahkan.',
      notFoundCta: 'Kembali ke laman utama',
    },
  },
  en: {
    skipToContent: 'Skip to main content',
    nav: {
      home: 'Home',
      toggleLabel: 'Toggle navigation',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      cta: 'Join KOPEM',
      languageLabel: 'Choose a language',
    },
    footer: {
      about: 'About KOPEM',
      links: 'Quick Links',
      resources: 'Resources',
      contact: 'Contact Us',
      copyright: 'All rights reserved',
      registration: 'Registration no.',
      backToTop: 'Back to top',
    },
    common: {
      download: 'Download',
      openDocument: 'View document',
      readMore: 'Learn more',
      backHome: 'Back to home',
      notFoundTitle: 'Page not found',
      notFoundBody:
        'Sorry, the page you are looking for does not exist or has moved.',
      notFoundCta: 'Back to home',
    },
  },
};

/** Shorthand for a component's strings. */
export function strings(lang: Lang): UiStrings {
  return ui[lang];
}
