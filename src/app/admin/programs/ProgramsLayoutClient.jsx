'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const PROGRAMS_NAV = [
  { href: '/admin/programs', label: '개요', exact: true },
  { href: '/admin/programs/manage', label: '프로그램 관리' },
  { href: '/admin/programs/quote', label: '견적 규칙' },
  { href: '/admin/programs/closed-dates', label: '일정 설정' },
];

export default function ProgramsLayoutClient({ children }) {
  const pathname = usePathname();

  return (
    <main className="adm-main">
      <div className="adm-main__inner adm-settings">
        <nav className="adm-settings-nav" aria-label="프로그램 설정 하위 메뉴">
          <ul className="adm-settings-nav__list">
            {PROGRAMS_NAV.map(({ href, label, exact }) => {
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
        {children}
      </div>
    </main>
  );
}
