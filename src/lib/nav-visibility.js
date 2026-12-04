import { NAV_ITEMS } from './i18n';

const SECTION_IDS = new Set(NAV_ITEMS.map((section) => section.id));
const CHILD_HREFS = new Set(
  NAV_ITEMS.flatMap((section) =>
    section.children.map((child) => child.href).filter((href) => href && href !== '#')
  )
);

/** 관리 화면용. 대분류 id와 소메뉴 href가 저장 키입니다. */
export function navVisibilityTree() {
  return NAV_ITEMS.map((section) => ({
    id: section.id,
    label: section.label.ko,
    children: section.children
      .filter((child) => child.href && child.href !== '#')
      .map((child) => ({
        key: child.href,
        label: child.label.ko,
      })),
  }));
}

export function isKnownNavKey(key) {
  return SECTION_IDS.has(key) || CHILD_HREFS.has(key);
}

/** 비밀번호는 소메뉴 href만 저장합니다. */
export function normalizeLockedNavKeys(raw) {
  if (!Array.isArray(raw)) return [];
  const seen = new Set();
  const out = [];
  for (const item of raw) {
    if (typeof item !== 'string') continue;
    const key = item.trim();
    if (!key || seen.has(key) || !CHILD_HREFS.has(key)) continue;
    seen.add(key);
    out.push(key);
  }
  return out;
}

/** 공개 경로를 소메뉴 href로 바꿉니다. 해당 없으면 null. */
export function navKeyForPath(pathname) {
  const path = (pathname || '/').split('?')[0] || '/';
  if (path === '/en/contact' || path.startsWith('/en/contact/')) return '/directions';
  const ko = path === '/en' ? '/' : path.startsWith('/en/') ? path.slice(3) || '/' : path;
  const hrefs = [...CHILD_HREFS].sort((a, b) => b.length - a.length);
  for (const href of hrefs) {
    if (ko === href || ko.startsWith(`${href}/`)) return href;
  }
  return null;
}

/** 알 수 없는 값과 중복을 버리고, 숨긴 키만 남깁니다. */
export function normalizeHiddenNavKeys(raw) {
  if (!Array.isArray(raw)) return [];
  const seen = new Set();
  const out = [];
  for (const item of raw) {
    if (typeof item !== 'string') continue;
    const key = item.trim();
    if (!key || seen.has(key) || !isKnownNavKey(key)) continue;
    seen.add(key);
    out.push(key);
  }
  return out;
}

/**
 * 헤더에 그릴 메뉴. 대분류 키가 숨김이면 하위는 그리지 않습니다.
 * 보이는 소메뉴가 없으면 대분류도 빠집니다.
 */
export function filterVisibleNav(items, hiddenKeys) {
  const hidden = new Set(normalizeHiddenNavKeys(hiddenKeys));
  const visible = [];
  for (const section of items) {
    if (hidden.has(section.id)) continue;
    const children = section.children.filter((child) => !hidden.has(child.href));
    if (children.length === 0) continue;
    visible.push({ ...section, children });
  }
  return visible;
}
