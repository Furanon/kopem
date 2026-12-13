/**
 * All editorial content for the KOPEM site, in both languages.
 *
 * The Malaysian brochure, presentation slides and certificate in `/KOPEM`
 * are the source of truth. Keep the two language objects structurally identical
 * so a missing translation is a compile error, not a blank section.
 */
import type { Lang } from '@/i18n';

export interface Item {
  title: string;
  description?: string;
}

export interface Step {
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Person {
  name: string;
  role?: string;
}

export interface PhoneContact extends Person {
  phone: string;
  display: string;
}

export interface KopemContent {
  site: {
    name: string;
    shortName: string;
    registration: string;
    email: string;
    facebook: string;
    facebookLabel: string;
    location: string;
    tagline: string;
    description: string;
  };
  home: {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    stats: { value: string; label: string }[];
    introTitle: string;
    introBody: string;
    highlights: Item[];
    journeyTitle: string;
    journeyBody: string;
    journey: Step[];
    quote: string;
    quoteAttribution: string;
    ctaTitle: string;
    ctaBody: string;
    ctaButton: string;
  };
  about: {
    eyebrow: string;
    title: string;
    intro: string;
    historyTitle: string;
    historyIntro: string;
    timeline: { year: string; title: string; description: string }[];
    visionTitle: string;
    vision: string;
    missionTitle: string;
    mission: string[];
    objectivesTitle: string;
    objectives: string[];
    principlesTitle: string;
    principles: Item[];
    managementTitle: string;
    managementIntro: string;
    board: Person[];
    audit: Person[];
    certificateCaption: string;
  };
  membership: {
    eyebrow: string;
    title: string;
    intro: string;
    requirementsTitle: string;
    requirements: string[];
    benefitsTitle: string;
    benefits: Item[];
    feesTitle: string;
    feesIntro: string;
    feeRows: { label: string; value: string }[];
    paymentNote: string;
    stepsTitle: string;
    steps: Step[];
    closingTitle: string;
    closingBody: string;
    closingCta: string;
  };
  services: {
    eyebrow: string;
    title: string;
    intro: string;
    plans: {
      id: string;
      term: string;
      title: string;
      intro: string;
      items: string[];
    }[];
    note: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    intro: string;
    items: FaqItem[];
    moreTitle: string;
    moreBody: string;
    moreCta: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    intro: string;
    emailLabel: string;
    facebookLabel: string;
    phoneLabel: string;
    phones: PhoneContact[];
    note: string;
  };
  documents: {
    eyebrow: string;
    title: string;
    intro: string;
    items: {
      title: string;
      description: string;
      href: string;
      kind: string;
      local: boolean;
    }[];
    certificateTitle: string;
    certificateBody: string;
  };
  notFound: {
    title: string;
    body: string;
    cta: string;
  };
  registration: {
    eyebrow: string;
    title: string;
    intro: string;
    firstName: string;
    lastName: string;
    fullName: string;
    nric: string;
    whatsapp: string;
    firstNamePlaceholder: string;
    lastNamePlaceholder: string;
    nricPlaceholder: string;
    whatsappPlaceholder: string;
    nricHint: string;
    whatsappHint: string;
    submit: string;
    note: string;
    recipientLabel: string;
    messageIntro: string;
    personalDataNote: string;
  };
}

export const content: Record<Lang, KopemContent> = {
  ms: {
    site: {
      name: 'Koperasi Pemandu-Pemandu E-Hailing Malaysia Berhad',
      shortName: 'KOPEM',
      registration: 'W-6-1225',
      email: 'kopem.malaysia@gmail.com',
      facebook: 'https://www.facebook.com/groups/kopem',
      facebookLabel: 'facebook.com/groups/kopem',
      location: 'Malaysia',
      tagline: 'Bersatu hati, berganding bahu untuk kebajikan anggota.',
      description:
        'KOPEM ialah koperasi pemandu-pemandu e-hailing yang ditubuhkan secara rasmi pada 2019 untuk memperjuangkan kebajikan, ekonomi dan profesionalisme warga pemandu di seluruh Malaysia.',
    },
    home: {
      eyebrow: 'KOPERASI PEMANDU E-HAILING MALAYSIA',
      titleLead: 'Pemandu e-hailing Malaysia,',
      titleAccent: 'bersatu untuk masa depan yang lebih baik.',
      subtitle:
        'KOPEM ialah koperasi rasmi pemandu e-hailing di Malaysia. Kami mewujudkan peluang ekonomi, melindungi kebajikan anggota dan membina suara bersama untuk industri ini.',
      primaryCta: 'Jadi Anggota',
      secondaryCta: 'Ketahui KOPEM',
      stats: [
        { value: '2019', label: 'Tahun penubuhan rasmi' },
        { value: 'W-6-1225', label: 'No. pendaftaran koperasi' },
        { value: '9', label: 'Ahli Lembaga Koperasi' },
        { value: 'Seluruh Malaysia', label: 'Jangkauan komuniti' },
      ],
      introTitle: 'Koperasi ini milik anda.',
      introBody:
        'KOPEM bukan sekadar pertubuhan. Ia adalah tempat pemandu bergabung, berkongsi peluang dan membina perniagaan bersama. Setiap anggota mempunyai hak yang sama dalam menentukan hala tuju koperasi.',
      highlights: [
        {
          title: 'Milik Anggota',
          description:
            'Modal syer dan yuran menjadikan anda pemilik bersama koperasi, bukan sekadar pelanggan.',
        },
        {
          title: 'Harga Istimewa',
          description:
            'Produk dan perkhidmatan KOPEM ditawarkan kepada anggota pada kadar istimewa.',
        },
        {
          title: 'Dividen Tahunan',
          description:
            'Pulangan dibagikan berdasarkan keuntungan bersih dan jumlah syer anggota.',
        },
        {
          title: 'Sokongan Kebajikan',
          description:
            'Tabung kebajikan anggota membantu pendidikan anak, khairat kematian dan aktiviti komuniti.',
        },
      ],
      journeyTitle: 'Tiga langkah untuk bersama KOPEM',
      journeyBody:
        'Keahlian terbuka kepada warga Malaysia berumur 18 tahun ke atas yang memandu atau berminat memandu e-hailing.',
      journey: [
        {
          title: 'Mohon keahlian',
          description: 'Hubungi pasukan KOPEM dan lengkapkan pendaftaran anggota.',
        },
        {
          title: 'Bayar yuran & syer',
          description:
            'Yuran pendaftaran RM30 dan syer dalam gandaan RM100 ke akaun KOPEM.',
        },
        {
          title: 'Nikmati faedah',
          description:
            'Sertai komuniti, dapatkan latihan dan peluang perniagaan untuk anggota.',
        },
      ],
      quote:
        'Bersatu hati, berganding bahu bagi memastikan kebajikan, keadilan dan kehendak anggota terjaga.',
      quoteAttribution: 'Objektif KOPEM',
      ctaTitle: 'Jadi sebahagian daripada KOPEM',
      ctaBody:
        'Keahlian kini dibuka. Sertai komuniti pemandu e-hailing seluruh Malaysia dan bina masa depan bersama.',
      ctaButton: 'Daftar Sekarang',
    },
    about: {
      eyebrow: 'TENTANG KOPEM',
      title: 'Dari aspirasi bersama ke koperasi rasmi',
      intro:
        'Koperasi Pemandu-Pemandu E-Hailing Malaysia Berhad (W-6-1225) ditubuhkan di bawah Akta Koperasi 1993. Kami berusaha mengangkat martabat profesion pemandu e-hailing dan meningkatkan taraf ekonomi anggota.',
      historyTitle: 'Sejarah penubuhan',
      historyIntro:
        'Perancangan untuk menubuhkan koperasi pemandu e-hailing bermula sejak 2017, sebelum semua pihak bersetuju bergabung di bawah satu koperasi.',
      timeline: [
        {
          year: '2017',
          title: 'Idea bermula',
          description:
            'Perancangan penubuhan koperasi pemandu e-hailing dirancang dan permohonan dihantar kepada SKM.',
        },
        {
          year: '2018',
          title: 'Satu koperasi, satu suara',
          description:
            '23 April: sesi temuduga dengan SKM. Semua pihak bersetuju bergabung di bawah KOPEM.',
        },
        {
          year: '2018',
          title: 'Kelulusan penubuhan',
          description: '19 Oktober: KOPEM diberikan kelulusan untuk menubuhkan koperasi.',
        },
        {
          year: '2018',
          title: 'Mesyuarat Agung Permulaan',
          description:
            '17 November: 9 Ahli Lembaga Koperasi dan Jawatankuasa Audit Dalaman dilantik.',
        },
        {
          year: '2019',
          title: 'Sijil rasmi',
          description:
            '15 Januari: KOPEM menerima sijil pendaftaran rasmi daripada Suruhanjaya Koperasi Malaysia.',
        },
      ],
      visionTitle: 'Visi KOPEM',
      vision:
        'Menjadikan Koperasi Pemandu-Pemandu E-Hailing Malaysia sebagai koperasi yang terunggul dan terus berdaya saing secara kompetitif di Malaysia.',
      missionTitle: 'Misi KOPEM',
      mission: [
        'Meletakkan profesion pemandu e-hailing di tahap tertinggi dengan mengekalkan disiplin dan profesionalisme pemanduan.',
        'Meningkatkan tahap ekonomi, kesejahteraan dan kebajikan pemandu e-hailing di Malaysia.',
        'Menjadi model koperasi pemandu e-hailing yang mampan dan membanggakan di Malaysia.',
      ],
      objectivesTitle: 'Objektif KOPEM',
      objectives: [
        'Menjalankan perniagaan dan menubuhkan aplikasi e-hailing sendiri yang mampu bersaing di Malaysia.',
        'Mewujudkan peluang kerjaya dan keusahawanan kepada anggota seterusnya meningkatkan taraf ekonomi mereka.',
        'Menjalankan perniagaan dan perkhidmatan yang berkaitan dengan industri e-hailing.',
        'Bersatu hati, berganding bahu bagi memastikan kebajikan, keadilan dan kehendak anggota terjaga.',
      ],
      principlesTitle: 'Prinsip koperasi',
      principles: [
        { title: 'Keahlian sukarela', description: 'Keahlian terbuka dan sukarela.' },
        { title: 'Kawalan demokratik', description: 'Anggota mengawal koperasi secara demokratik.' },
        { title: 'Penyertaan ekonomi', description: 'Anggota mengambil bahagian dalam aktiviti ekonomi.' },
        { title: 'Autonomi', description: 'Koperasi berautonomi dan berdikari.' },
        {
          title: 'Pendidikan & latihan',
          description: 'Pendidikan, latihan dan maklumat untuk anggota.',
        },
        {
          title: 'Kerjasama antara koperasi',
          description: 'Bekerjasama dengan koperasi-koperasi lain.',
        },
        { title: 'Prihatin komuniti', description: 'Koperasi prihatin terhadap komuniti.' },
      ],
      managementTitle: 'Pengurusan KOPEM',
      managementIntro:
        'KOPEM diurus oleh Ahli Lembaga Koperasi yang dilantik pada Mesyuarat Agung Permulaan, dengan sokongan Jawatankuasa Audit Dalaman.',
      board: [
        { name: 'Hasbullah Mohamad Salih' },
        { name: 'Mohamad Iswady Putera' },
        { name: 'Mohamed Radzwan Abd. Wahab' },
        { name: 'Amir Iqbal Bin Husni' },
        { name: 'Abdul Rahim Bin Syahril' },
        { name: 'Muhammad Fazal Kamarudin' },
        { name: 'Khairul Nizam Bin Rohani' },
        { name: 'Ahmad Azri Bin Ahmad Zaini' },
        { name: 'Ahmad Bin Omar' },
      ],
      audit: [
        { name: 'Azhar Bin Ismail' },
        { name: 'Riduan Bin Ayub' },
        { name: 'Arun Anthony' },
      ],
      certificateCaption: 'Sijil pendaftaran koperasi, 15 Januari 2019',
    },
    membership: {
      eyebrow: 'KEAHLIAN',
      title: 'Kenapa perlu menjadi anggota KOPEM?',
      intro:
        'Keahlian dibuka kepada pemandu dan mereka yang berminat memandu e-hailing. Sebagai anggota, anda mempunyai hak, peluang dan sokongan yang sama.',
      requirementsTitle: 'Syarat keahlian',
      requirements: [
        'Warganegara Malaysia',
        'Berumur 18 tahun ke atas',
        'Tidak muflis',
        'Pemandu atau mereka yang berminat untuk memandu e-hailing',
      ],
      benefitsTitle: 'Faedah menjadi anggota',
      benefits: [
        {
          title: 'Aktiviti ekonomi',
          description: 'Melibatkan diri dengan perniagaan dan aktiviti ekonomi yang dijalankan KOPEM.',
        },
        {
          title: 'Wakil jualan',
          description: 'Menjadi wakil jualan bagi produk dan perkhidmatan KOPEM.',
        },
        {
          title: 'Latihan & kursus',
          description: 'Peluang menghadiri kursus anjuran Institut Koperasi Malaysia.',
        },
        {
          title: 'Pasaran lebih luas',
          description: 'Memasarkan produk atau perkhidmatan anda kepada seluruh warga KOPEM.',
        },
        {
          title: 'Kadar istimewa',
          description: 'Menikmati produk dan perkhidmatan KOPEM pada kadar istimewa.',
        },
        {
          title: 'Komuniti nasional',
          description: 'Menyertai komuniti warga KOPEM dari seluruh Malaysia.',
        },
        {
          title: 'Dividen tahunan',
          description: 'Dividen berdasarkan keuntungan bersih mengikut jumlah syer anggota.',
        },
      ],
      feesTitle: 'Yuran & syer anggota',
      feesIntro:
        'Setiap pembayaran hendaklah dibuat terus ke akaun KOPEM. Syer anggota adalah modal perniagaan koperasi.',
      feeRows: [
        { label: 'Yuran pendaftaran', value: 'RM30' },
        { label: 'Syer anggota', value: 'Gandaan RM100' },
        { label: 'Akaun KOPEM', value: 'Maybank 564397123649' },
      ],
      paymentNote:
        'Setiap pembayaran hendaklah dimaklumkan kepada Bendahari KOPEM, En. Radzwan. Pihak KOPEM tidak membenarkan mana-mana pihak mengambil bayaran secara tunai kecuali kepada Bendahari sahaja.',
      stepsTitle: 'Cara menjadi anggota',
      steps: [
        {
          title: 'Hubungi KOPEM',
          description: 'Bertanya dan nyatakan minat anda kepada mana-mana wakil KOPEM.',
        },
        {
          title: 'Lengkapkan pendaftaran',
          description: 'Berikan maklumat diri dan bayar yuran pendaftaran RM30.',
        },
        {
          title: 'Sumbang syer',
          description: 'Bayar syer anggota dalam gandaan RM100 ke akaun KOPEM.',
        },
        {
          title: 'Maklumkan Bendahari',
          description: 'Hantar bukti bayaran kepada En. Radzwan, Bendahari KOPEM.',
        },
      ],
      closingTitle: 'Sedia untuk menyertai kami?',
      closingBody:
        'Keahlian dibuka sekarang. Hubungi kami untuk maklumat lanjut atau sertai kumpulan Facebook KOPEM.',
      closingCta: 'Hubungi KOPEM',
    },
    services: {
      eyebrow: 'PERKHIDMATAN & PERANCANGAN',
      title: 'Peluang yang kami bina bersama',
      intro:
        'KOPEM telah mengenal pasti aktiviti perniagaan untuk dilaksanakan dalam jangka pendek, sederhana dan panjang, mengikut kesesuaian masa dan perbelanjaan yang diperlukan.',
      plans: [
        {
          id: 'jangka-pendek',
          term: 'Jangka Pendek',
          title: 'Keperluan harian pemandu',
          intro: 'Perkhidmatan dan produk yang memberi nilai serta-merta kepada anggota.',
          items: [
            'Memborong dan memasarkan aksesori serta peralatan automotif',
            'Membuka pusat cucian kenderaan',
            'Menjadi panel insurans takaful kenderaan',
            'Perkhidmatan mekanik bergerak',
          ],
        },
        {
          id: 'jangka-sederhana',
          term: 'Jangka Sederhana',
          title: 'Membina ekosistem sendiri',
          intro: 'Melangkah ke platform, penginapan dan pelancongan.',
          items: [
            'Melancarkan aplikasi e-hailing sendiri',
            'Homestay di bandar-bandar utama dan tempat tumpuan',
            'Membuka agensi pelancongan',
          ],
        },
        {
          id: 'jangka-panjang',
          term: 'Jangka Panjang',
          title: 'Kemampanan jangka panjang',
          intro: 'Memiliki infrastruktur dan skim kewangan sendiri.',
          items: [
            'Menawarkan skim sewa-beli kenderaan',
            'Bengkel membaiki kenderaan',
            'Pengedar Proton dan Perodua',
            'Skim Kewangan Islam',
          ],
        },
      ],
      note:
        'Aktiviti-aktiviti ini akan dilaksanakan mengikut kesesuaian masa dan perbelanjaan yang diperlukan.',
    },
    faq: {
      eyebrow: 'SOALAN LAZIM',
      title: 'Soalan Lazim',
      intro: 'Jawapan ringkas mengenai koperasi, keahlian dan bayaran KOPEM.',
      items: [
        {
          question: 'Apakah beza koperasi dan persatuan?',
          answer:
            'Dalam bahasa yang mudah, koperasi ialah pertubuhan sosio-ekonomi yang berasaskan semangat kerjasama untuk kepentingan anggotanya. Persatuan pula ialah perkumpulan individu yang mempunyai tujuan dan matlamat yang sama.',
        },
        {
          question: 'Apakah syarat menjadi anggota KOPEM?',
          answer:
            'Anda mestilah warganegara Malaysia, berumur 18 tahun ke atas, tidak muflis, dan merupakan pemandu atau berminat untuk memandu e-hailing.',
        },
        {
          question: 'Bagaimana dengan bayaran?',
          answer:
            'Yuran pendaftaran ialah RM30 dan syer anggota dalam gandaan RM100. Setiap bayaran mesti dibuat terus ke akaun KOPEM di Maybank 564397123649 dan dimaklumkan kepada Bendahari, En. Radzwan.',
        },
        {
          question: 'Apakah maksud syer anggota?',
          answer:
            'Syer anggota ialah sumbangan modal untuk menjalankan perniagaan koperasi. Jumlah dividen bergantung kepada jumlah syer yang disumbangkan.',
        },
        {
          question: 'Bagaimana untuk mengetahui dengan lebih lanjut?',
          answer:
            'Hubungi senarai wakil KOPEM di laman Hubungi Kami, atau sertai kumpulan Facebook kami di facebook.com/groups/kopem.',
        },
        {
          question: 'Adakah KOPEM koperasi yang sah?',
          answer:
            'Ya. KOPEM didaftarkan di bawah subseksyen 7(1) Akta Koperasi 1993 dengan nombor pendaftaran W-6-1225. Sijil pendaftaran dikeluarkan pada 15 Januari 2019.',
        },
      ],
      moreTitle: 'Masih ada soalan?',
      moreBody: 'Pasukan KOPEM sedia membantu anda.',
      moreCta: 'Hubungi kami',
    },
    contact: {
      eyebrow: 'HUBUNGI KAMI',
      title: 'Bertanya? Kami sedia membantu.',
      intro:
        'Hubungi mana-mana wakil KOPEM di bawah untuk maklumat keahlian, bayaran atau peluang perniagaan.',
      emailLabel: 'E-mel',
      facebookLabel: 'Kumpulan Facebook',
      phoneLabel: 'Wakil KOPEM',
      phones: [
        { name: 'Hasbullah', phone: '+60182067080', display: '+6018-206 7080' },
        { name: 'Radzwan', phone: '+60196425525', display: '+6019-642 5525' },
        { name: 'Amir Iqbal', phone: '+60138656179', display: '+6013-865 6179' },
        { name: 'Nizam', phone: '+60107972800', display: '+6010-797 2800' },
        { name: 'Fazal', phone: '+60173840838', display: '+6017-384 0838' },
        { name: 'Rahim', phone: '+60192903608', display: '+6019-290 3608' },
        { name: 'Ahmad', phone: '+60133537939', display: '+6013-353 7939' },
        { name: 'Azri', phone: '+60123609399', display: '+6012-360 9399' },
        { name: 'Azhar', phone: '+60168181307', display: '+6016-818 1307' },
        { name: 'Kasyah', phone: '+60162929369', display: '+6016-292 9369' },
        { name: 'Riduan', phone: '+60112683154', display: '+6011-2683 1542' },
      ],
      note: 'Keanggotaan dibuka sekarang.',
    },
    documents: {
      eyebrow: 'DOKUMEN & SIJIL',
      title: 'Rujukan rasmi KOPEM',
      intro:
        'Muat turun brosur dan pembentangan KOPEM, atau lihat sijil pendaftaran koperasi.',
      items: [
        {
          title: 'Brosur KOPEM',
          description: 'Objektif, faedah keahlian dan soalan lazim.',
          href: '/brochure-kopem.pdf',
          kind: 'PDF',
          local: true,
        },
        {
          title: 'Pembentangan KOPEM',
          description: 'Sejarah, visi, misi dan perancangan koperasi.',
          href: '/pembentangan-kopem.pdf',
          kind: 'PDF',
          local: true,
        },
        {
          title: 'Sijil Pendaftaran Koperasi',
          description: 'Sijil pendaftaran rasmi KOPEM, 15 Januari 2019.',
          href: '/dokumen#sijil',
          kind: 'Imej',
          local: true,
        },
      ],
      certificateTitle: 'Sijil Pendaftaran Koperasi',
      certificateBody:
        'Koperasi Pemandu-Pemandu E-Hailing Malaysia Berhad didaftarkan di bawah subseksyen 7(1) Akta Koperasi 1993. No. Daftar: W-6-1225.',
    },
    notFound: {
      title: 'Halaman tidak ditemui',
      body: 'Maaf, halaman yang anda cari tidak wujud atau telah dipindahkan.',
      cta: 'Kembali ke laman utama',
    },
    registration: {
      eyebrow: 'PENDAFTARAN KEAHLIAN',
      title: 'Daftar sebagai anggota KOPEM',
      intro:
        'Lengkapkan maklumat di bawah. Mesej akan terus dihantar melalui WhatsApp kepada wakil KOPEM untuk tindakan selanjutnya.',
      firstName: 'Nama pertama',
      lastName: 'Nama terakhir',
      fullName: 'Nama penuh',
      nric: 'No. Kad Pengenalan (NRIC)',
      whatsapp: 'Nombor WhatsApp',
      firstNamePlaceholder: 'Contoh: Hasbullah',
      lastNamePlaceholder: 'Contoh: Mohamad Salih',
      nricPlaceholder: 'Contoh: 900101-12-1234',
      whatsappPlaceholder: 'Contoh: +6018-206 7080',
      nricHint: 'Gunakan format NRIC anda yang biasa, dengan atau tanpa tanda sempang.',
      whatsappHint: 'Pastikan nombor ini aktif di WhatsApp supaya kami dapat menghubungi anda.',
      submit: 'Hantar melalui WhatsApp',
      note: 'Selepas mesej dihantar, wakil KOPEM akan menghubungi anda untuk langkah seterusnya.',
      recipientLabel: 'Mesej akan dihantar kepada',
      messageIntro: 'Assalamualaikum. Saya ingin mendaftar sebagai anggota KOPEM.',
      personalDataNote:
        'Maklumat peribadi anda hanya digunakan untuk urusan pendaftaran keahlian KOPEM.',
    },
  },
  en: {
    site: {
      name: 'Malaysia E-Hailing Drivers Cooperative Berhad',
      shortName: 'KOPEM',
      registration: 'W-6-1225',
      email: 'kopem.malaysia@gmail.com',
      facebook: 'https://www.facebook.com/groups/kopem',
      facebookLabel: 'facebook.com/groups/kopem',
      location: 'Malaysia',
      tagline: 'United as one, working together for the welfare of our members.',
      description:
        'KOPEM is the cooperative for e-hailing drivers in Malaysia, officially established in 2019 to advance the welfare, economy and professionalism of drivers across the country.',
    },
    home: {
      eyebrow: 'MALAYSIA E-HAILING DRIVERS COOPERATIVE',
      titleLead: "Malaysia's e-hailing drivers,",
      titleAccent: 'united for a better future.',
      subtitle:
        'KOPEM is the official cooperative for e-hailing drivers in Malaysia. We create economic opportunities, protect members’ welfare and build a shared voice for the industry.',
      primaryCta: 'Join KOPEM',
      secondaryCta: 'Discover KOPEM',
      stats: [
        { value: '2019', label: 'Officially established' },
        { value: 'W-6-1225', label: 'Cooperative registration no.' },
        { value: '9', label: 'Cooperative board members' },
        { value: 'Nationwide', label: 'Community reach' },
      ],
      introTitle: 'A cooperative that belongs to you.',
      introBody:
        'KOPEM is more than an organisation. It is where drivers come together, share opportunities and build a business collectively. Every member has an equal say in shaping the cooperative.',
      highlights: [
        {
          title: 'Member-owned',
          description:
            'Your share capital and fees make you a co-owner of the cooperative, not just a customer.',
        },
        {
          title: 'Special rates',
          description:
            'KOPEM products and services are offered to members at preferential rates.',
        },
        {
          title: 'Annual dividends',
          description:
            'Returns are shared based on net profit and each member’s shareholding.',
        },
        {
          title: 'Welfare support',
          description:
            'The members’ welfare fund supports children’s education, bereavement and community activities.',
        },
      ],
      journeyTitle: 'Three steps to join KOPEM',
      journeyBody:
        'Membership is open to Malaysian citizens aged 18 and above who drive, or wish to drive, for e-hailing platforms.',
      journey: [
        {
          title: 'Apply',
          description: 'Contact the KOPEM team and complete the membership form.',
        },
        {
          title: 'Pay fees & shares',
          description:
            'RM30 registration fee and shares in multiples of RM100 into the KOPEM account.',
        },
        {
          title: 'Enjoy the benefits',
          description:
            'Join the community and access training and business opportunities for members.',
        },
      ],
      quote:
        'United as one, working together to safeguard the welfare, fairness and needs of every member.',
      quoteAttribution: 'A KOPEM objective',
      ctaTitle: 'Become part of KOPEM',
      ctaBody:
        'Membership is open now. Join the nationwide e-hailing driver community and build the future together.',
      ctaButton: 'Register now',
    },
    about: {
      eyebrow: 'ABOUT KOPEM',
      title: 'From a shared idea to a registered cooperative',
      intro:
        'Malaysia E-Hailing Drivers Cooperative Berhad (W-6-1225) was established under the Cooperative Act 1993. We work to elevate the e-hailing driving profession and improve members’ economic standing.',
      historyTitle: 'Our history',
      historyIntro:
        'Planning for an e-hailing drivers’ cooperative began in 2017, before all parties agreed to unite under one cooperative.',
      timeline: [
        {
          year: '2017',
          title: 'The idea begins',
          description:
            'Plans for an e-hailing drivers’ cooperative were drawn up and applications were sent to the Cooperative Commission.',
        },
        {
          year: '2018',
          title: 'One cooperative, one voice',
          description:
            '23 April: an interview session with the Cooperative Commission. All parties agreed to merge under KOPEM.',
        },
        {
          year: '2018',
          title: 'Approval granted',
          description: '19 October: KOPEM was approved to establish the cooperative.',
        },
        {
          year: '2018',
          title: 'Inaugural General Meeting',
          description:
            '17 November: 9 board members and an internal audit committee were appointed.',
        },
        {
          year: '2019',
          title: 'Official certificate',
          description:
            '15 January: KOPEM received its official registration certificate from the Malaysia Cooperative Commission.',
        },
      ],
      visionTitle: 'Our vision',
      vision:
        'To make the Malaysia E-Hailing Drivers Cooperative a leading cooperative that remains competitive in Malaysia.',
      missionTitle: 'Our mission',
      mission: [
        'Elevate the e-hailing driving profession by upholding discipline and professional driving standards.',
        'Improve the economy, wellbeing and welfare of e-hailing drivers in Malaysia.',
        'Become a model of a sustainable and proud e-hailing drivers’ cooperative in Malaysia.',
      ],
      objectivesTitle: 'Our objectives',
      objectives: [
        'Run a business and establish our own e-hailing application that can compete in Malaysia.',
        'Create careers and entrepreneurship opportunities for members, raising their economic standing.',
        'Run businesses and services related to the e-hailing industry.',
        'Work together to safeguard the welfare, fairness and needs of members.',
      ],
      principlesTitle: 'Cooperative principles',
      principles: [
        { title: 'Voluntary membership', description: 'Membership is open and voluntary.' },
        { title: 'Democratic control', description: 'Members control the cooperative democratically.' },
        { title: 'Economic participation', description: 'Members take part in economic activity.' },
        { title: 'Autonomy', description: 'The cooperative is autonomous and self-reliant.' },
        {
          title: 'Education & training',
          description: 'Education, training and information for members.',
        },
        {
          title: 'Cooperation among cooperatives',
          description: 'Working together with other cooperatives.',
        },
        { title: 'Concern for community', description: 'Caring for the wider community.' },
      ],
      managementTitle: 'KOPEM management',
      managementIntro:
        'KOPEM is managed by the board members appointed at the Inaugural General Meeting, supported by the Internal Audit Committee.',
      board: [
        { name: 'Hasbullah Mohamad Salih' },
        { name: 'Mohamad Iswady Putera' },
        { name: 'Mohamed Radzwan Abd. Wahab' },
        { name: 'Amir Iqbal Bin Husni' },
        { name: 'Abdul Rahim Bin Syahril' },
        { name: 'Muhammad Fazal Kamarudin' },
        { name: 'Khairul Nizam Bin Rohani' },
        { name: 'Ahmad Azri Bin Ahmad Zaini' },
        { name: 'Ahmad Bin Omar' },
      ],
      audit: [
        { name: 'Azhar Bin Ismail' },
        { name: 'Riduan Bin Ayub' },
        { name: 'Arun Anthony' },
      ],
      certificateCaption: 'Cooperative registration certificate, 15 January 2019',
    },
    membership: {
      eyebrow: 'MEMBERSHIP',
      title: 'Why become a KOPEM member?',
      intro:
        'Membership is open to drivers and those who wish to drive for e-hailing platforms. As a member, you share the same rights, opportunities and support.',
      requirementsTitle: 'Membership requirements',
      requirements: [
        'A Malaysian citizen',
        'Aged 18 and above',
        'Not bankrupt',
        'An e-hailing driver, or interested in becoming one',
      ],
      benefitsTitle: 'Member benefits',
      benefits: [
        {
          title: 'Economic activity',
          description: 'Take part in the business and economic activities run by KOPEM.',
        },
        {
          title: 'Sales representative',
          description: 'Represent KOPEM products and services as a sales agent.',
        },
        {
          title: 'Training & courses',
          description: 'Attend courses organised by the Malaysian Cooperative Institute.',
        },
        {
          title: 'Wider market',
          description: 'Market your own products or services to the whole KOPEM community.',
        },
        {
          title: 'Special rates',
          description: 'Enjoy KOPEM products and services at preferential rates.',
        },
        {
          title: 'National community',
          description: 'Join a community of KOPEM members from across Malaysia.',
        },
        {
          title: 'Annual dividends',
          description: 'Dividends based on net profit and your shareholding.',
        },
      ],
      feesTitle: 'Fees & member shares',
      feesIntro:
        'All payments must be made directly into the KOPEM account. Member shares are the capital that runs the cooperative.',
      feeRows: [
        { label: 'Registration fee', value: 'RM30' },
        { label: 'Member shares', value: 'Multiples of RM100' },
        { label: 'KOPEM account', value: 'Maybank 564397123649' },
      ],
      paymentNote:
        'Notify the KOPEM Treasurer, Mr. Radzwan, of every payment. KOPEM does not permit anyone to collect cash payments except the Treasurer.',
      stepsTitle: 'How to become a member',
      steps: [
        {
          title: 'Contact KOPEM',
          description: 'Ask any KOPEM representative about joining.',
        },
        {
          title: 'Complete registration',
          description: 'Provide your details and pay the RM30 registration fee.',
        },
        {
          title: 'Contribute shares',
          description: 'Pay member shares in multiples of RM100 into the KOPEM account.',
        },
        {
          title: 'Notify the Treasurer',
          description: 'Send proof of payment to Mr. Radzwan, the KOPEM Treasurer.',
        },
      ],
      closingTitle: 'Ready to join us?',
      closingBody:
        'Membership is open now. Contact us for more information or join the KOPEM Facebook group.',
      closingCta: 'Contact KOPEM',
    },
    services: {
      eyebrow: 'SERVICES & PLANS',
      title: 'Opportunities we build together',
      intro:
        'KOPEM has identified business activities for the short, medium and long term, subject to timing and the resources required.',
      plans: [
        {
          id: 'jangka-pendek',
          term: 'Short term',
          title: "Drivers' everyday needs",
          intro: 'Products and services that deliver immediate value to members.',
          items: [
            'Wholesale and market automotive accessories and equipment',
            'Open a vehicle wash centre',
            'Become a panel provider for vehicle takaful insurance',
            'Mobile mechanic services',
          ],
        },
        {
          id: 'jangka-sederhana',
          term: 'Medium term',
          title: 'Building our own ecosystem',
          intro: 'Moving into our own platform, homestays and tourism.',
          items: [
            'Launch our own e-hailing application',
            'Homestays in major cities and tourist destinations',
            'Open a travel agency',
          ],
        },
        {
          id: 'jangka-panjang',
          term: 'Long term',
          title: 'Long-term sustainability',
          intro: 'Owning our infrastructure and Islamic financing schemes.',
          items: [
            'Offer a rent-to-own vehicle scheme',
            'Vehicle repair workshop',
            'Proton and Perodua dealership',
            'Islamic financing scheme',
          ],
        },
      ],
      note: 'These activities will be carried out as timing and resources allow.',
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Frequently asked questions',
      intro: 'Quick answers about the cooperative, membership and KOPEM payments.',
      items: [
        {
          question: 'What is the difference between a cooperative and an association?',
          answer:
            'A cooperative is a socio-economic organisation built on cooperation for the benefit of its members. An association is a group of individuals who share the same purpose and goals.',
        },
        {
          question: 'What are the requirements to join KOPEM?',
          answer:
            'You must be a Malaysian citizen, aged 18 and above, not bankrupt, and an e-hailing driver or interested in becoming one.',
        },
        {
          question: 'What about payments?',
          answer:
            'The registration fee is RM30 and member shares are in multiples of RM100. All payments must go directly into the KOPEM Maybank account 564397123649 and be notified to the Treasurer, Mr. Radzwan.',
        },
        {
          question: 'What do member shares mean?',
          answer:
            'Member shares are capital contributed to run the cooperative business. The amount of dividends depends on the number of shares held.',
        },
        {
          question: 'How can I find out more?',
          answer:
            'Contact any KOPEM representative on our Contact page, or join our Facebook group at facebook.com/groups/kopem.',
        },
        {
          question: 'Is KOPEM a registered cooperative?',
          answer:
            'Yes. KOPEM is registered under subsection 7(1) of the Cooperative Act 1993 with registration number W-6-1225. The certificate was issued on 15 January 2019.',
        },
      ],
      moreTitle: 'Still have a question?',
      moreBody: 'The KOPEM team is happy to help.',
      moreCta: 'Contact us',
    },
    contact: {
      eyebrow: 'CONTACT US',
      title: 'Questions? We are here to help.',
      intro:
        'Contact any KOPEM representative below for membership, payment or business opportunities.',
      emailLabel: 'Email',
      facebookLabel: 'Facebook group',
      phoneLabel: 'KOPEM representatives',
      phones: [
        { name: 'Hasbullah', phone: '+60182067080', display: '+6018-206 7080' },
        { name: 'Radzwan', phone: '+60196425525', display: '+6019-642 5525' },
        { name: 'Amir Iqbal', phone: '+60138656179', display: '+6013-865 6179' },
        { name: 'Nizam', phone: '+60107972800', display: '+6010-797 2800' },
        { name: 'Fazal', phone: '+60173840838', display: '+6017-384 0838' },
        { name: 'Rahim', phone: '+60192903608', display: '+6019-290 3608' },
        { name: 'Ahmad', phone: '+60133537939', display: '+6013-353 7939' },
        { name: 'Azri', phone: '+60123609399', display: '+6012-360 9399' },
        { name: 'Azhar', phone: '+60168181307', display: '+6016-818 1307' },
        { name: 'Kasyah', phone: '+60162929369', display: '+6016-292 9369' },
        { name: 'Riduan', phone: '+60112683154', display: '+6011-2683 1542' },
      ],
      note: 'Membership is open now.',
    },
    documents: {
      eyebrow: 'DOCUMENTS & CERTIFICATE',
      title: 'Official KOPEM references',
      intro:
        'Download the KOPEM brochure and presentation, or view the cooperative registration certificate.',
      items: [
        {
          title: 'KOPEM Brochure',
          description: 'Objectives, membership benefits and frequently asked questions.',
          href: '/brochure-kopem.pdf',
          kind: 'PDF',
          local: true,
        },
        {
          title: 'KOPEM Presentation',
          description: 'History, vision, mission and cooperative plans.',
          href: '/pembentangan-kopem.pdf',
          kind: 'PDF',
          local: true,
        },
        {
          title: 'Cooperative Registration Certificate',
          description: 'Official KOPEM registration certificate, 15 January 2019.',
          href: '/dokumen#sijil',
          kind: 'Image',
          local: true,
        },
      ],
      certificateTitle: 'Cooperative Registration Certificate',
      certificateBody:
        'Malaysia E-Hailing Drivers Cooperative Berhad is registered under subsection 7(1) of the Cooperative Act 1993. Registration no.: W-6-1225.',
    },
    notFound: {
      title: 'Page not found',
      body: 'Sorry, the page you are looking for does not exist or has moved.',
      cta: 'Back to home',
    },
    registration: {
      eyebrow: 'MEMBERSHIP REGISTRATION',
      title: 'Register as a KOPEM member',
      intro:
        'Fill in the details below. Your message will be sent straight to a KOPEM representative on WhatsApp for next steps.',
      firstName: 'First name',
      lastName: 'Last name',
      fullName: 'Full name',
      nric: 'NRIC number',
      whatsapp: 'WhatsApp number',
      firstNamePlaceholder: 'e.g. Hasbullah',
      lastNamePlaceholder: 'e.g. Mohamad Salih',
      nricPlaceholder: 'e.g. 900101-12-1234',
      whatsappPlaceholder: 'e.g. +6018-206 7080',
      nricHint: 'Use your usual NRIC format, with or without dashes.',
      whatsappHint: 'Make sure this number is active on WhatsApp so we can reach you.',
      submit: 'Send via WhatsApp',
      note: 'After the message is sent, a KOPEM representative will contact you for the next steps.',
      recipientLabel: 'Your message will go to',
      messageIntro: 'Hello. I would like to register as a member of KOPEM.',
      personalDataNote:
        'Your personal details are used only for KOPEM membership registration.',
    },
  },
};

export function kopem(lang: Lang): KopemContent {
  return content[lang];
}
