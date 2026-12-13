'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import LoginModal from '@/components/LoginModal';
import {
  HEADER_UI,
  NAV_ITEMS,
  homeHref,
  hrefForNavItem,
  toEnPath,
  toKoPath,
} from '@/lib/i18n';
import { filterVisibleNav } from '@/lib/nav-visibility';

const TOP_GROUPS = [
  {
    id: 'about',
    label: { ko: '단체소개', en: 'About' },
    landing: '/about',
    sectionIds: ['about'],
  },
  {
    id: 'projects',
    label: { ko: '진행사업', en: 'Projects' },
    landing: '/projects',
    sectionIds: ['work'],
  },
  {
    id: 'partnerships',
    label: { ko: '파트너십', en: 'Partnerships' },
    landing: '/partnerships/intro',
    sectionIds: ['partnerships'],
  },
  {
    id: 'community',
    label: { ko: '커뮤니티', en: 'Community' },
    landing: '/wr-news',
    sectionIds: ['activity', 'community', 'support'],
  },
];

function pathIsUnder(pathname, href) {
  if (!pathname || !href || href === '#') return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

function buildMenu(sections, locale) {
  const byId = new Map(sections.map((section) => [section.id, section]));

  return TOP_GROUPS.flatMap((group) => {
    const children = group.sectionIds.flatMap((id) => byId.get(id)?.children ?? []);
    if (children.length === 0) return [];

    const landingItem = children.find((item) => item.href === group.landing) ?? children[0];
    return [
      {
        id: group.id,
        label: group.label[locale],
        href: hrefForNavItem(landingItem, locale),
        children: children.map((item) => ({
          key: item.href,
          href: hrefForNavItem(item, locale),
          label: item.label[locale],
        })),
      },
    ];
  });
}

function LangSwitch({ locale, href, label, className }) {
  const korean = locale === 'ko';

  return (
    <span className={className}>
      {korean ? (
        <span className="header__lang-current">KOR</span>
      ) : (
        <Link href={href} hrefLang="ko" aria-label={label}>
          KOR
        </Link>
      )}
      <span aria-hidden="true">/</span>
      {korean ? (
        <Link href={href} hrefLang="en" aria-label={label}>
          ENG
        </Link>
      ) : (
        <span className="header__lang-current">ENG</span>
      )}
    </span>
  );
}

function LoginIcon() {
  return (
    <svg
      className="header__glyph"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
      <polyline points="10 17 15 12 10 7" />
      <line x1="15" y1="12" x2="3" y2="12" />
    </svg>
  );
}

export default function Header({ locale = 'ko', hiddenNavKeys = [] }) {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const ui = HEADER_UI[locale] ?? HEADER_UI.ko;
  const langHref = locale === 'en' ? toKoPath(pathname) : toEnPath(pathname);
  const items = buildMenu(filterVisibleNav(NAV_ITEMS, hiddenNavKeys), locale);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  useEffect(() => {
    fetch('/api/auth/check')
      .then((res) => res.json())
      .then((data) => setIsAdmin(data.isAdmin))
      .catch(() => setIsAdmin(false));
  }, []);

  const handleLogout = async () => {
    await fetch('/api/logout', { method: 'POST' });
    setIsAdmin(false);
    router.refresh();
  };

  const closeMenu = () => setMenuOpen(false);

  const account = isAdmin ? (
    <>
      <Link href="/admin" className="header__action">
        <span className="header__action-text">{ui.admin}</span>
      </Link>
      <button type="button" className="header__action" onClick={handleLogout} aria-label={ui.logoutAria}>
        <span className="header__action-text">{ui.logout}</span>
      </button>
    </>
  ) : (
    <button
      type="button"
      className="header__action header__action--login"
      id="login-open-btn"
      onClick={() => setIsLoginOpen(true)}
      aria-haspopup="dialog"
      aria-controls="login-dialog"
      aria-expanded={isLoginOpen ? 'true' : 'false'}
      aria-label={ui.loginAria}
    >
      <LoginIcon />
      <span className="header__action-text">{ui.login}</span>
    </button>
  );

  return (
    <>
      <header className="header" role="banner">
        <div className="header__inner">
          <Link href={homeHref(locale)} className="header__brand" aria-label={ui.homeAria}>
            <img
              className="header__logo"
              src="/images/ci-logo.svg"
              width="329"
              height="51"
              alt=""
              decoding="async"
            />
          </Link>

          {items.length > 0 ? (
            <nav className="header__nav" aria-label={ui.navAria}>
              {items.map((item) => {
                const current = item.children.some((child) => pathIsUnder(pathname, child.href));
                const hasMenu = item.children.length > 1;
                return (
                  <div className="header__item" key={item.id}>
                    <Link
                      href={item.href}
                      className={current ? 'header__link is-active' : 'header__link'}
                      aria-current={current ? 'page' : undefined}
                    >
                      {item.label}
                    </Link>
                    {hasMenu ? (
                      <div className="header__sub" role="group" aria-label={`${item.label} ${ui.submenuSuffix}`}>
                        {item.children.map((child) => {
                          const childCurrent = pathIsUnder(pathname, child.href);
                          return (
                            <Link
                              key={child.key}
                              href={child.href}
                              className={childCurrent ? 'is-active' : undefined}
                              aria-current={childCurrent ? 'page' : undefined}
                            >
                              {child.label}
                            </Link>
                          );
                        })}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </nav>
          ) : null}

          <div className="header__tools">
            {account}
            <LangSwitch locale={locale} href={langHref} label={ui.langAria} className="header__lang" />
            <button
              type="button"
              className="header__toggle"
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              aria-label={menuOpen ? ui.menuClose : ui.menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? '×' : '☰'}
            </button>
          </div>
        </div>

        <nav
          id="site-menu"
          className={menuOpen ? 'header__drawer is-open' : 'header__drawer'}
          hidden={!menuOpen}
          aria-label={ui.drawerAria}
        >
          {items.map((item) => {
            const current = item.children.some((child) => pathIsUnder(pathname, child.href));
            const hasMenu = item.children.length > 1;
            return (
              <div key={item.id}>
                <Link
                  href={item.href}
                  className={current ? 'header__drawer-link is-active' : 'header__drawer-link'}
                  aria-current={current ? 'page' : undefined}
                  onClick={closeMenu}
                >
                  {item.label}
                </Link>
                {hasMenu ? (
                  <div className="header__drawer-sub">
                    {item.children.map((child) => {
                      const childCurrent = pathIsUnder(pathname, child.href);
                      return (
                        <Link
                          key={child.key}
                          href={child.href}
                          className={childCurrent ? 'is-active' : undefined}
                          aria-current={childCurrent ? 'page' : undefined}
                          onClick={closeMenu}
                        >
                          {child.label}
                        </Link>
                      );
                    })}
                  </div>
                ) : null}
              </div>
            );
          })}
          <LangSwitch
            locale={locale}
            href={langHref}
            label={ui.langAria}
            className="header__drawer-lang"
          />
        </nav>
      </header>
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </>
  );
}
