/**
 * The site's navigation tree.
 *
 * Every menu is defined once with both languages; the navbar, expanded footer
 * and 404 page all read from here. Cards use real KOPEM imagery rendered from
 * the brochure and slide deck supplied with the brand materials.
 */
import type { ImageMetadata } from 'astro';
import type { Icons } from '@ui/icons/icons';
import { localizePath, type Lang } from '@/i18n';

import brochure from '@images/kopem/brochure-1.webp';
import presentation from '@images/kopem/brochure-2.webp';
import plans from '@images/kopem/slide-plans.webp';
import benefits from '@images/kopem/slide-benefits.webp';
import certificate from '@images/kopem/sijil.webp';

export type IconName = keyof typeof Icons;

export interface NavLink {
  label: string;
  href: string;
}

export interface MenuLink {
  title: string;
  description: string;
  href: string;
  icon: IconName;
}

export interface MenuCard {
  title: string;
  description: string;
  href: string;
  image: ImageMetadata;
}

export interface MenuSection<Item> {
  title?: string;
  items: readonly Item[];
}

interface MenuBase {
  id: string;
  label: string;
  description?: string;
  pathPrefix?: string;
}

export type Menu = MenuBase &
  (
    | { layout: 'list'; sections: readonly MenuSection<MenuLink>[] }
    | { layout: 'cards'; sections: readonly MenuSection<MenuCard>[] }
  );

type Localized<T> = Record<Lang, T>;

interface MenuDefinition {
  id: string;
  label: Localized<string>;
  pathPrefix?: string;
  description?: Localized<string>;
  sections: Localized<readonly MenuSection<MenuLink>[]> | Localized<readonly MenuSection<MenuCard>[]>;
  layout: 'list' | 'cards';
}

const definitions: readonly MenuDefinition[] = [
  {
    id: 'tentang',
    label: { ms: 'Tentang KOPEM', en: 'About KOPEM' },
    description: {
      ms: 'Koperasi pemandu e-hailing Malaysia sejak 2019',
      en: "Malaysia's e-hailing drivers' cooperative since 2019",
    },
    pathPrefix: '/tentang',
    layout: 'list',
    sections: {
      ms: [
        {
          title: 'Siapa Kami',
          items: [
            {
              icon: 'blankDocument',
              title: 'Sejarah KOPEM',
              description: 'Perjalanan dari idea bersama hingga sijil rasmi.',
              href: '/tentang#sejarah',
            },
            {
              icon: 'lightbulb',
              title: 'Visi & Misi',
              description: 'Hala tuju dan komitmen kami untuk anggota.',
              href: '/tentang#visi-misi',
            },
            {
              icon: 'badge',
              title: 'Objektif KOPEM',
              description: 'Matlamat yang kami bawa bersama.',
              href: '/tentang#objektif',
            },
          ],
        },
        {
          title: 'Tadbir Urus',
          items: [
            {
              icon: 'portfolio',
              title: 'Lembaga Koperasi',
              description: 'Kenali 9 ahli lembaga dan jawatankuasa audit.',
              href: '/tentang#pengurusan',
            },
            {
              icon: 'checkCircle',
              title: 'Prinsip Koperasi',
              description: 'Nilai yang menjadi asas setiap keputusan.',
              href: '/tentang#prinsip',
            },
          ],
        },
      ],
      en: [
        {
          title: 'Who We Are',
          items: [
            {
              icon: 'blankDocument',
              title: 'Our History',
              description: 'From a shared idea to an official certificate.',
              href: '/tentang#sejarah',
            },
            {
              icon: 'lightbulb',
              title: 'Vision & Mission',
              description: 'Our direction and commitment to members.',
              href: '/tentang#visi-misi',
            },
            {
              icon: 'badge',
              title: 'Our Objectives',
              description: 'The goals we carry together.',
              href: '/tentang#objektif',
            },
          ],
        },
        {
          title: 'Governance',
          items: [
            {
              icon: 'portfolio',
              title: 'Cooperative Board',
              description: 'Meet the 9 board members and audit committee.',
              href: '/tentang#pengurusan',
            },
            {
              icon: 'checkCircle',
              title: 'Cooperative Principles',
              description: 'The values behind every decision.',
              href: '/tentang#prinsip',
            },
          ],
        },
      ],
    },
  },
  {
    id: 'keahlian',
    label: { ms: 'Keahlian', en: 'Membership' },
    description: {
      ms: 'Syarat, faedah dan cara menyertai KOPEM',
      en: 'Requirements, benefits and how to join KOPEM',
    },
    pathPrefix: '/keahlian',
    layout: 'list',
    sections: {
      ms: [
        {
          title: 'Jadi Anggota',
          items: [
            {
              icon: 'checkCircle',
              title: 'Syarat Keahlian',
              description: 'Siapa yang layak menyertai KOPEM.',
              href: '/keahlian#syarat',
            },
            {
              icon: 'chartPie',
              title: 'Faedah Anggota',
              description: 'Tujuh faedah untuk setiap warga anggota.',
              href: '/keahlian#faedah',
            },
            {
              icon: 'badge',
              title: 'Yuran & Syer',
              description: 'Maklumat bayaran dan modal koperasi.',
              href: '/keahlian#yuran',
            },
          ],
        },
        {
          title: 'Panduan',
          items: [
            {
              icon: 'arrowPath',
              title: 'Cara Daftar',
              description: 'Empat langkah mudah untuk menyertai.',
              href: '/keahlian#cara-daftar',
            },
            {
              icon: 'questionMark',
              title: 'Soalan Lazim',
              description: 'Jawapan untuk soalan yang biasa ditanya.',
              href: '/soalan-lazim',
            },
          ],
        },
      ],
      en: [
        {
          title: 'Become a Member',
          items: [
            {
              icon: 'checkCircle',
              title: 'Requirements',
              description: 'Who is eligible to join KOPEM.',
              href: '/keahlian#syarat',
            },
            {
              icon: 'chartPie',
              title: 'Member Benefits',
              description: 'Seven benefits for every member.',
              href: '/keahlian#faedah',
            },
            {
              icon: 'badge',
              title: 'Fees & Shares',
              description: 'Payment details and cooperative capital.',
              href: '/keahlian#yuran',
            },
          ],
        },
        {
          title: 'Guides',
          items: [
            {
              icon: 'arrowPath',
              title: 'How to Join',
              description: 'Four simple steps to become a member.',
              href: '/keahlian#cara-daftar',
            },
            {
              icon: 'questionMark',
              title: 'FAQ',
              description: 'Answers to the questions we hear most.',
              href: '/soalan-lazim',
            },
          ],
        },
      ],
    },
  },
  {
    id: 'perkhidmatan',
    label: { ms: 'Perkhidmatan', en: 'Services' },
    description: {
      ms: 'Perancangan jangka pendek, sederhana dan panjang KOPEM',
      en: 'KOPEM plans for the short, medium and long term',
    },
    pathPrefix: '/perkhidmatan',
    layout: 'cards',
    sections: {
      ms: [
        {
          items: [
            {
              href: '/perkhidmatan#jangka-pendek',
              title: 'Jangka Pendek',
              description: 'Aksesori automotif, cucian kenderaan, takaful dan mekanik bergerak.',
              image: plans,
            },
            {
              href: '/perkhidmatan#jangka-sederhana',
              title: 'Jangka Sederhana',
              description: 'Aplikasi e-hailing sendiri, homestay dan agensi pelancongan.',
              image: brochure,
            },
            {
              href: '/perkhidmatan#jangka-panjang',
              title: 'Jangka Panjang',
              description: 'Sewa-beli kenderaan, bengkel, pengedar dan skim kewangan Islam.',
              image: presentation,
            },
            {
              href: '/keahlian#faedah',
              title: 'Faedah Anggota',
              description: 'Peluang ekonomi dan sokongan untuk warga KOPEM.',
              image: benefits,
            },
          ],
        },
      ],
      en: [
        {
          items: [
            {
              href: '/perkhidmatan#jangka-pendek',
              title: 'Short Term',
              description: 'Auto accessories, car wash, takaful and mobile mechanic services.',
              image: plans,
            },
            {
              href: '/perkhidmatan#jangka-sederhana',
              title: 'Medium Term',
              description: 'Our own e-hailing app, homestays and a travel agency.',
              image: brochure,
            },
            {
              href: '/perkhidmatan#jangka-panjang',
              title: 'Long Term',
              description: 'Rent-to-own vehicles, workshop, dealership and Islamic financing.',
              image: presentation,
            },
            {
              href: '/keahlian#faedah',
              title: 'Member Benefits',
              description: 'Economic opportunities and support for the KOPEM community.',
              image: benefits,
            },
          ],
        },
      ],
    },
  },
  {
    id: 'sumber',
    label: { ms: 'Sumber', en: 'Resources' },
    description: {
      ms: 'Dokumen rasmi, sijil dan maklumat hubungan',
      en: 'Official documents, certificate and contact details',
    },
    layout: 'list',
    sections: {
      ms: [
        {
          title: 'Dokumen',
          items: [
            {
              icon: 'documentChartBar',
              title: 'Dokumen & Sijil',
              description: 'Brosur, pembentangan dan sijil pendaftaran.',
              href: '/dokumen',
            },
            {
              icon: 'email',
              title: 'Hubungi Kami',
              description: 'Senarai wakil dan maklumat hubungan KOPEM.',
              href: '/hubungi',
            },
          ],
        },
        {
          title: 'Muat Turun',
          items: [
            {
              icon: 'download',
              title: 'Brosur KOPEM',
              description: 'Muat turun brosur dalam format PDF.',
              href: '/brochure-kopem.pdf',
            },
            {
              icon: 'download',
              title: 'Pembentangan KOPEM',
              description: 'Muat turun slaid pembentangan KOPEM.',
              href: '/pembentangan-kopem.pdf',
            },
          ],
        },
      ],
      en: [
        {
          title: 'Documents',
          items: [
            {
              icon: 'documentChartBar',
              title: 'Documents & Certificate',
              description: 'Brochure, presentation and registration certificate.',
              href: '/dokumen',
            },
            {
              icon: 'email',
              title: 'Contact Us',
              description: 'KOPEM representatives and contact details.',
              href: '/hubungi',
            },
          ],
        },
        {
          title: 'Downloads',
          items: [
            {
              icon: 'download',
              title: 'KOPEM Brochure',
              description: 'Download the brochure as a PDF.',
              href: '/brochure-kopem.pdf',
            },
            {
              icon: 'download',
              title: 'KOPEM Presentation',
              description: 'Download the KOPEM presentation slides.',
              href: '/pembentangan-kopem.pdf',
            },
          ],
        },
      ],
    },
  },
];

/** Mega menus in navbar order, localized and with localized internal links. */
export function getMenus(lang: Lang): Menu[] {
  return definitions.map(definition => {
    const base: MenuBase = {
      id: definition.id,
      label: definition.label[lang],
      description: definition.description?.[lang],
      pathPrefix: definition.pathPrefix,
    };

    const sections = definition.sections[lang].map(section => ({
      title: section.title,
      items: section.items.map(item => ({
        ...item,
        href: item.href.startsWith('/') ? localizePath(item.href, lang) : item.href,
      })),
    }));

    if (definition.layout === 'cards') {
      return {
        ...base,
        layout: 'cards',
        sections: sections as readonly MenuSection<MenuCard>[],
      } satisfies Menu;
    }

    return {
      ...base,
      layout: 'list',
      sections: sections as readonly MenuSection<MenuLink>[],
    } satisfies Menu;
  });
}

/** Plain top-level links rendered after the mega menus. */
export function getNavLinks(lang: Lang): NavLink[] {
  return lang === 'ms'
    ? [
        { href: '/daftar', label: 'Daftar' },
        { href: '/hubungi', label: 'Hubungi Kami' },
      ]
    : [
        { href: '/daftar', label: 'Register' },
        { href: '/hubungi', label: 'Contact' },
      ];
}

export function getFooterLinks(lang: Lang): { title: string; links: NavLink[] }[] {
  return lang === 'ms'
    ? [
        {
          title: 'Koperasi',
          links: [
            { href: '/tentang', label: 'Tentang KOPEM' },
            { href: '/tentang#sejarah', label: 'Sejarah' },
            { href: '/tentang#visi-misi', label: 'Visi & Misi' },
            { href: '/tentang#pengurusan', label: 'Pengurusan' },
          ],
        },
        {
          title: 'Anggota',
          links: [
            { href: '/daftar', label: 'Daftar Sekarang' },
            { href: '/keahlian', label: 'Keahlian' },
            { href: '/keahlian#faedah', label: 'Faedah Anggota' },
            { href: '/keahlian#yuran', label: 'Yuran & Syer' },
            { href: '/soalan-lazim', label: 'Soalan Lazim' },
          ],
        },
        {
          title: 'Lain-lain',
          links: [
            { href: '/perkhidmatan', label: 'Perkhidmatan' },
            { href: '/dokumen', label: 'Dokumen & Sijil' },
            { href: '/hubungi', label: 'Hubungi Kami' },
          ],
        },
      ]
    : [
        {
          title: 'Cooperative',
          links: [
            { href: '/tentang', label: 'About KOPEM' },
            { href: '/tentang#sejarah', label: 'Our History' },
            { href: '/tentang#visi-misi', label: 'Vision & Mission' },
            { href: '/tentang#pengurusan', label: 'Management' },
          ],
        },
        {
          title: 'Members',
          links: [
            { href: '/daftar', label: 'Register Now' },
            { href: '/keahlian', label: 'Membership' },
            { href: '/keahlian#faedah', label: 'Member Benefits' },
            { href: '/keahlian#yuran', label: 'Fees & Shares' },
            { href: '/soalan-lazim', label: 'FAQ' },
          ],
        },
        {
          title: 'More',
          links: [
            { href: '/perkhidmatan', label: 'Services' },
            { href: '/dokumen', label: 'Documents & Certificate' },
            { href: '/hubungi', label: 'Contact Us' },
          ],
        },
      ];
}

/** Certificate image used on the documents page. */
export { certificate };
