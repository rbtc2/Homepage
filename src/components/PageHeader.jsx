import Link from 'next/link';

export default function PageHeader({
  breadcrumbs = [],
  eyebrow,
  title,
  description,
  titleId,
  locale = 'ko',
  layout = 'page',
}) {
  const last = breadcrumbs.length - 1;
  const hasHeading = Boolean(title || description);
  const ariaLabel = locale === 'en' ? 'Breadcrumb' : '현재 위치';

  return (
    <header className={`ph ph--${layout}${hasHeading ? '' : ' ph--crumb'}`}>
      <div className="ph__inner">
        {breadcrumbs.length > 0 ? (
          <nav className="ph__crumb" aria-label={ariaLabel}>
            <ol>
              {breadcrumbs.map((item, index) => {
                const current = index === last;
                return (
                  <li key={`${item.label}-${index}`}>
                    {item.href && !current ? (
                      <Link href={item.href}>{item.label}</Link>
                    ) : (
                      <span aria-current={current ? 'page' : undefined}>{item.label}</span>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        ) : null}
        {eyebrow || hasHeading ? (
          <div className="ph__body">
            {eyebrow ? <p className="ph__eyebrow">{eyebrow}</p> : null}
            {title ? (
              <h1 className="ph__title" id={titleId}>
                {title}
              </h1>
            ) : null}
            {description ? <p className="ph__desc">{description}</p> : null}
          </div>
        ) : null}
      </div>
    </header>
  );
}
