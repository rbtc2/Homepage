import Link from 'next/link';

function HubArrow() {
  return (
    <svg className="adm-settings-hub__go" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path
        d="M6 3.5 10.5 8 6 12.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function AdminHub({ title, subtitle, links }) {
  return (
    <>
      <header className="adm-main__hd adm-settings-hub__hd">
        <h1 className="adm-main__title">{title}</h1>
        <p className="adm-main__sub">{subtitle}</p>
      </header>
      <ul className="adm-settings-hub">
        {links.map(({ href, title: cardTitle, desc, status }) => (
          <li key={href} className="adm-settings-hub__item">
            <Link href={href} className="adm-settings-hub__card">
              <span className="adm-settings-hub__top">
                <span className="adm-settings-hub__title">{cardTitle}</span>
                <HubArrow />
              </span>
              <span className="adm-settings-hub__status">{status}</span>
              <span className="adm-settings-hub__desc">{desc}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
