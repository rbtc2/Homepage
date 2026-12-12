'use client';

import Link from 'next/link';

export default function ProgramCard({ children, href }) {
  if (href) {
    return (
      <Link className="pp-prog" href={href}>
        {children}
      </Link>
    );
  }

  return (
    <a className="pp-prog" href="#" onClick={(event) => event.preventDefault()}>
      {children}
    </a>
  );
}
