import { homeHref } from '@/lib/i18n';

const PAGES = {
  about: {
    eyebrow: 'About',
    ko: { title: '소개', href: '/about' },
    en: { title: 'About', href: '/en/about' },
  },
  greeting: {
    eyebrow: 'Greeting',
    ko: { title: '인사말', href: '/greeting' },
    en: { title: 'Greeting', href: '/en/greeting' },
  },
  history: {
    eyebrow: 'History',
    ko: { title: '연혁', href: '/history' },
    en: { title: 'History', href: '/en/history' },
  },
  people: {
    eyebrow: 'People',
    ko: { title: '함께하는 사람들', href: '/people' },
    en: { title: 'People', href: '/en/people' },
  },
  directions: {
    eyebrow: 'Visit',
    ko: { title: '오시는 길', href: '/directions' },
    en: { title: 'Contact', href: '/en/contact', eyebrow: 'Contact' },
  },
  projects: {
    eyebrow: 'Our Projects',
    ko: { title: '진행사업', href: '/projects' },
    en: { title: 'Ongoing projects', href: '/en/projects' },
  },
  wrNews: {
    eyebrow: 'WR News',
    ko: { title: 'WR뉴스', href: '/wr-news', detail: '상세' },
    en: { title: 'WR News', href: '/en/wr-news', detail: 'Article' },
  },
  press: {
    eyebrow: 'Press',
    ko: { title: '언론보도', href: '/press', detail: '상세' },
    en: { title: 'Press', href: '/en/press', detail: 'Article' },
  },
  member: {
    eyebrow: 'Membership',
    ko: { title: '회원가입', href: '/member' },
    en: { title: 'Membership', href: '/en/member' },
  },
  dues: {
    eyebrow: 'Dues',
    ko: { title: '회비납부', href: '/dues' },
    en: { title: 'Dues', href: '/en/dues' },
  },
  notices: {
    eyebrow: 'Notices',
    ko: { title: '공지사항', href: '/notices', detail: '상세' },
    en: { title: 'Notices', href: '/en/notices', detail: 'Article' },
  },
  disclosures: {
    eyebrow: 'Disclosures',
    ko: { title: '공시자료', href: '/disclosures', detail: '상세' },
    en: { title: 'Disclosures', href: '/en/disclosures', detail: 'Article' },
  },
  archive: {
    eyebrow: 'Archive',
    ko: { title: '자료실', href: '/archive', detail: '상세' },
    en: { title: 'Archive', href: '/en/archive', detail: 'Article' },
  },
  gallery: {
    eyebrow: 'Gallery',
    ko: { title: '포토갤러리', href: '/gallery', detail: '상세' },
    en: { title: 'Gallery', href: '/en/gallery', detail: 'Photo' },
  },
};

function copyOf(id, locale) {
  const page = PAGES[id];
  const copy = page[locale] ?? page.ko;
  return {
    eyebrow: copy.eyebrow ?? page.eyebrow,
    title: copy.title,
    href: copy.href,
    detail: copy.detail,
  };
}

export function homeCrumb(locale = 'ko') {
  return { label: 'HOME', href: homeHref(locale) };
}

export function sectionHeader(id, locale = 'ko', options = {}) {
  const copy = copyOf(id, locale);
  const title = options.title ?? copy.title;

  return {
    locale,
    eyebrow: options.eyebrow ?? copy.eyebrow,
    title,
    titleId: options.titleId,
    description: options.description,
    breadcrumbs: [homeCrumb(locale), { label: title }],
  };
}

export function detailHeader(id, locale = 'ko', currentLabel) {
  const copy = copyOf(id, locale);

  return {
    locale,
    eyebrow: copy.eyebrow,
    breadcrumbs: [
      homeCrumb(locale),
      { label: copy.title, href: copy.href },
      { label: currentLabel ?? copy.detail },
    ],
  };
}

const PARTNERSHIP = {
  ko: {
    section: '파트너십',
    intro: '소개',
    programs: '프로그램',
    introHref: '/partnerships/intro',
    programsHref: '/partnerships/programs',
  },
  en: {
    section: 'Partnerships',
    intro: 'About',
    programs: 'Programs',
    introHref: '/en/partnerships/intro',
    programsHref: '/en/partnerships/programs',
  },
};

export function partnershipHeader(locale = 'ko', page = 'intro', currentLabel) {
  const labels = PARTNERSHIP[locale] ?? PARTNERSHIP.ko;
  const home = homeCrumb(locale);

  if (page === 'programs') {
    return {
      locale,
      layout: 'inline',
      eyebrow: 'Programs',
      breadcrumbs: [
        home,
        { label: labels.section, href: labels.introHref },
        { label: labels.programs },
      ],
    };
  }

  if (page === 'detail') {
    return {
      locale,
      layout: 'inset',
      eyebrow: 'Programs',
      breadcrumbs: [
        home,
        { label: labels.section, href: labels.introHref },
        { label: labels.programs, href: labels.programsHref },
        { label: currentLabel },
      ],
    };
  }

  return {
    locale,
    layout: 'inline',
    eyebrow: 'Partnerships',
    breadcrumbs: [home, { label: labels.section }, { label: labels.intro }],
  };
}
