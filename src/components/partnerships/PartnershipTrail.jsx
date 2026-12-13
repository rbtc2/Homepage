import Link from 'next/link';

export function PartnershipTrail({ items, ariaLabel }) {
  const last = items.length - 1;

  return (
    <nav className="ps-trail" aria-label={ariaLabel}>
      <ol>
        {items.map((item, index) => {
          const current = index === last;
          return (
            <li key={item.label}>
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
  );
}
