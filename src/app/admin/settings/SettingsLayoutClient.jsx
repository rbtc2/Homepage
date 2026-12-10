'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const SETTINGS_NAV = [
  { href: '/admin/settings', label: '개요', exact: true },
  { href: '/admin/settings/account', label: '관리자 계정' },
  { href: '/admin/settings/site', label: '사이트 기본 정보' },
  { href: '/admin/settings/menus', label: '메뉴 노출' },
  { href: '/admin/settings/history', label: '연혁' },
];

export default function SettingsLayoutClient({ children }) {
  const pathname = usePathname();
  const onOverview = pathname === '/admin/settings';

  return (
    <main className="adm-main">
      <div className="adm-main__inner adm-settings">
        <nav className="adm-settings-nav" aria-label="설정 하위 메뉴">
          <ul className="adm-settings-nav__list">
            {SETTINGS_NAV.map(({ href, label, exact }) => {
              const isActive = exact
                ? pathname === href
                : pathname === href || pathname.startsWith(`${href}/`);
              return (
                <li key={href} className="adm-settings-nav__item">
                  <Link
                    href={href}
                    className={`adm-settings-nav__link${isActive ? ' adm-settings-nav__link--active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {onOverview ? null : (
          <p className="adm-settings__notice" role="status">
            「사이트 기본 정보」, 「메뉴 노출」, 「연혁」은 저장 시 반영됩니다.
          </p>
        )}

        {children}
      </div>
    </main>
  );
}
