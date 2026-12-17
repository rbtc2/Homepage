'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/**
 * 관리자 상단 경로(관리자 / ○○ 관리) 표시용.
 * 새 `/admin/...` 콘텐츠 섹션을 만들 때마다 반드시 여기에 키를 추가하세요.
 * 미등록이면 이 컴포넌트가 null을 반환해 상단 네비가 통째로 사라집니다.
 * 사이드바(NAV_ITEMS)와 함께 갱신하는 것을 권장합니다.
 */
const SECTION_LABELS = {
  '/admin/notices':     '공지사항 관리',
  '/admin/archive':     '자료실 관리',
  '/admin/disclosures': '공시자료 관리',
  '/admin/popups':      '팝업 관리',
  '/admin/gallery':     '포토갤러리 관리',
  '/admin/press':       '언론보도 관리',
  '/admin/wr-news':     'WR뉴스 관리',
  '/admin/stats':       '통계',
};

const SUB_LABELS = {
  '/new':  '새 게시물',
  '/edit': '게시물 수정',
  '/en':   '영문 버전',
};

const SETTINGS_BASE = '/admin/settings';

const SETTINGS_SUBPAGE_LABELS = {
  '/admin/settings/site': '사이트 기본 정보',
  '/admin/settings/menus': '메뉴 노출',
  '/admin/settings/history': '연혁',
  '/admin/settings/account': '관리자 계정',
};

export default function AdminBreadcrumb() {
  const pathname = usePathname();

  if (pathname === '/admin/programs' || pathname.startsWith('/admin/programs/')) {
    const section = pathname === '/admin/programs/closed-dates'
      || pathname.startsWith('/admin/programs/closed-dates/')
      ? '일정 설정'
      : pathname === '/admin/programs/quote' || pathname.startsWith('/admin/programs/quote/')
        ? '견적 규칙'
        : pathname === '/admin/programs/manage' || pathname.startsWith('/admin/programs/manage/')
          ? '프로그램 관리'
          : '';
    return (
      <nav className="adm-breadcrumb" aria-label="경로">
        <div className="adm-breadcrumb__inner">
          <Link href="/admin" className="adm-breadcrumb__item">관리자</Link>
          <span className="adm-breadcrumb__sep" aria-hidden="true">/</span>
          {section ? (
            <>
              <Link href="/admin/programs" className="adm-breadcrumb__item">프로그램 설정</Link>
              <span className="adm-breadcrumb__sep" aria-hidden="true">/</span>
              <span className="adm-breadcrumb__current">{section}</span>
            </>
          ) : (
            <span className="adm-breadcrumb__current">프로그램 설정</span>
          )}
        </div>
      </nav>
    );
  }

  if (pathname === '/admin') {
    return (
      <nav className="adm-breadcrumb" aria-label="경로">
        <div className="adm-breadcrumb__inner">
          <span className="adm-breadcrumb__current">대시보드</span>
        </div>
      </nav>
    );
  }

  if (pathname === SETTINGS_BASE) {
    return (
      <nav className="adm-breadcrumb" aria-label="경로">
        <div className="adm-breadcrumb__inner">
          <Link href="/admin" className="adm-breadcrumb__item">관리자</Link>
          <span className="adm-breadcrumb__sep" aria-hidden="true">/</span>
          <span className="adm-breadcrumb__current">사이트 설정</span>
        </div>
      </nav>
    );
  }

  if (pathname.startsWith(`${SETTINGS_BASE}/`)) {
    const settingsKey = Object.keys(SETTINGS_SUBPAGE_LABELS).find(
      (key) => pathname === key || pathname.startsWith(`${key}/`)
    );
    if (!settingsKey) return null;
    const subLabel = SETTINGS_SUBPAGE_LABELS[settingsKey];
    const isEn = pathname.endsWith('/en');

    return (
      <nav className="adm-breadcrumb" aria-label="경로">
        <div className="adm-breadcrumb__inner">
          <Link href="/admin" className="adm-breadcrumb__item">관리자</Link>
          <span className="adm-breadcrumb__sep" aria-hidden="true">/</span>
          <Link href={SETTINGS_BASE} className="adm-breadcrumb__item">사이트 설정</Link>
          <span className="adm-breadcrumb__sep" aria-hidden="true">/</span>
          {isEn ? (
            <>
              <Link href={settingsKey} className="adm-breadcrumb__item">{subLabel}</Link>
              <span className="adm-breadcrumb__sep" aria-hidden="true">/</span>
              <span className="adm-breadcrumb__current">영문 버전</span>
            </>
          ) : (
            <span className="adm-breadcrumb__current">{subLabel}</span>
          )}
        </div>
      </nav>
    );
  }

  const sectionHref = Object.keys(SECTION_LABELS).find(
    (key) => pathname === key || pathname.startsWith(key + '/')
  );
  if (!sectionHref) return null;

  const sectionLabel = SECTION_LABELS[sectionHref];

  const subLabel = Object.entries(SUB_LABELS).find(([suffix]) =>
    pathname.endsWith(suffix)
  )?.[1];

  return (
    <nav className="adm-breadcrumb" aria-label="경로">
      <div className="adm-breadcrumb__inner">
        <Link href="/admin" className="adm-breadcrumb__item">관리자</Link>
        <span className="adm-breadcrumb__sep" aria-hidden="true">/</span>
        {subLabel ? (
          <>
            <Link href={sectionHref} className="adm-breadcrumb__item">{sectionLabel}</Link>
            <span className="adm-breadcrumb__sep" aria-hidden="true">/</span>
            <span className="adm-breadcrumb__current">{subLabel}</span>
          </>
        ) : (
          <span className="adm-breadcrumb__current">{sectionLabel}</span>
        )}
      </div>
    </nav>
  );
}
