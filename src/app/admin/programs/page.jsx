import Link from 'next/link';

export const metadata = { title: '개요 | 프로그램 설정 | 관리자' };

const HUB_LINKS = [
  {
    href: '/admin/programs/closed-dates',
    title: '불가 일정',
    desc: '희망 진행일에서 뺄 날짜와 월',
  },
];

export default function AdminProgramsPage() {
  return (
    <>
      <header className="adm-main__hd adm-settings-hub__hd">
        <h1 className="adm-main__title">프로그램 설정</h1>
      </header>
      <ul className="adm-settings-hub">
        {HUB_LINKS.map(({ href, title, desc }) => (
          <li key={href} className="adm-settings-hub__item">
            <Link href={href} className="adm-settings-hub__card">
              <span className="adm-settings-hub__title">{title}</span>
              <span className="adm-settings-hub__desc">{desc}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
