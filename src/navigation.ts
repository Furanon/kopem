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
    label: { ms: 'Tentang KOPEM', en: 'About KOPEM', zh: '关于 KOPEM' },
    description: {
      ms: 'Koperasi pemandu e-hailing Malaysia sejak 2019',
      en: "Malaysia's e-hailing drivers' cooperative since 2019",
      zh: '马来西亚电召车司机合作社，自 2019 年起',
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
      zh: [
        {
          title: '关于我们',
          items: [
            {
              icon: 'blankDocument',
              title: 'KOPEM 历史',
              description: '从共同理念到正式证书的历程。',
              href: '/tentang#sejarah',
            },
            {
              icon: 'lightbulb',
              title: '愿景与使命',
              description: '我们的方向与对会员的承诺。',
              href: '/tentang#visi-misi',
            },
            {
              icon: 'badge',
              title: 'KOPEM 宗旨',
              description: '我们共同坚持的目标。',
              href: '/tentang#objektif',
            },
          ],
        },
        {
          title: '治理架构',
          items: [
            {
              icon: 'portfolio',
              title: '合作社理事会',
              description: '认识 9 名理事与审计委员会。',
              href: '/tentang#pengurusan',
            },
            {
              icon: 'checkCircle',
              title: '合作社原则',
              description: '每项决策背后的价值。',
              href: '/tentang#prinsip',
            },
          ],
        },
      ],
    },
  },
  {
    id: 'keahlian',
    label: { ms: 'Keahlian', en: 'Membership', zh: '会员资格' },
    description: {
      ms: 'Syarat, faedah dan cara menyertai KOPEM',
      en: 'Requirements, benefits and how to join KOPEM',
      zh: '入会条件、福利与加入方式',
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
      zh: [
        {
          title: '成为会员',
          items: [
            {
              icon: 'checkCircle',
              title: '入会条件',
              description: '谁有资格加入 KOPEM。',
              href: '/keahlian#syarat',
            },
            {
              icon: 'chartPie',
              title: '会员福利',
              description: '每位会员享有七项福利。',
              href: '/keahlian#faedah',
            },
            {
              icon: 'badge',
              title: '会费与股份',
              description: '付款与合作社资本信息。',
              href: '/keahlian#yuran',
            },
          ],
        },
        {
          title: '指南',
          items: [
            {
              icon: 'arrowPath',
              title: '如何加入',
              description: '成为会员的四个简单步骤。',
              href: '/keahlian#cara-daftar',
            },
            {
              icon: 'questionMark',
              title: '常见问题',
              description: '常见问题的解答。',
              href: '/soalan-lazim',
            },
          ],
        },
      ],
    },
  },
  {
    id: 'perkhidmatan',
    label: { ms: 'Perkhidmatan', en: 'Services', zh: '服务' },
    description: {
      ms: 'Perancangan jangka pendek, sederhana dan panjang KOPEM',
      en: 'KOPEM plans for the short, medium and long term',
      zh: 'KOPEM 的短期、中期与长期规划',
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
      zh: [
        {
          items: [
            {
              href: '/perkhidmatan#jangka-pendek',
              title: '短期',
              description: '汽车配件、洗车、伊斯兰保险与流动维修。',
              image: plans,
            },
            {
              href: '/perkhidmatan#jangka-sederhana',
              title: '中期',
              description: '自有电召车应用、民宿与旅行社。',
              image: brochure,
            },
            {
              href: '/perkhidmatan#jangka-panjang',
              title: '长期',
              description: '车辆租购、维修厂、经销商与伊斯兰融资。',
              image: presentation,
            },
            {
              href: '/keahlian#faedah',
              title: '会员福利',
              description: '面向 KOPEM 社群的经济机会与支持。',
              image: benefits,
            },
          ],
        },
      ],
    },
  },
  {
    id: 'sumber',
    label: { ms: 'Sumber', en: 'Resources', zh: '资源' },
    description: {
      ms: 'Dokumen rasmi, sijil dan maklumat hubungan',
      en: 'Official documents, certificate and contact details',
      zh: '官方文件、证书与联系方式',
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
      zh: [
        {
          title: '文件',
          items: [
            {
              icon: 'documentChartBar',
              title: '文件与证书',
              description: '宣传册、演示文稿与注册证书。',
              href: '/dokumen',
            },
            {
              icon: 'email',
              title: '联系我们',
              description: 'KOPEM 代表与联系方式。',
              href: '/hubungi',
            },
          ],
        },
        {
          title: '下载',
          items: [
            {
              icon: 'download',
              title: 'KOPEM 宣传册',
              description: '下载 PDF 版宣传册。',
              href: '/brochure-kopem.pdf',
            },
            {
              icon: 'download',
              title: 'KOPEM 演示文稿',
              description: '下载 KOPEM 演示幻灯片。',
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
  if (lang === 'ms') {
    return [
      { href: '/daftar', label: 'Daftar' },
      { href: '/hubungi', label: 'Hubungi Kami' },
    ];
  }
  if (lang === 'zh') {
    return [
      { href: '/daftar', label: '注册' },
      { href: '/hubungi', label: '联系我们' },
    ];
  }
  return [
    { href: '/daftar', label: 'Register' },
    { href: '/hubungi', label: 'Contact' },
  ];
}

export function getFooterLinks(lang: Lang): { title: string; links: NavLink[] }[] {
  if (lang === 'zh') {
    return [
      {
        title: '合作社',
        links: [
          { href: '/tentang', label: '关于 KOPEM' },
          { href: '/tentang#sejarah', label: '我们的历史' },
          { href: '/tentang#visi-misi', label: '愿景与使命' },
          { href: '/tentang#pengurusan', label: '管理层' },
        ],
      },
      {
        title: '会员',
        links: [
          { href: '/daftar', label: '立即注册' },
          { href: '/keahlian', label: '会员资格' },
          { href: '/keahlian#faedah', label: '会员福利' },
          { href: '/keahlian#yuran', label: '会费与股份' },
          { href: '/soalan-lazim', label: '常见问题' },
        ],
      },
      {
        title: '更多',
        links: [
          { href: '/perkhidmatan', label: '服务与规划' },
          { href: '/dokumen', label: '文件与证书' },
          { href: '/hubungi', label: '联系我们' },
        ],
      },
    ];
  }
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
