'use client';

import { useEffect, useState } from 'react';

const LINKS = [
  { href: '#approach', label: '사업 접근 방식' },
  { href: '#introduce', label: '사업 소개' },
];

export default function ProjectsSectionNav() {
  const [current, setCurrent] = useState('');

  useEffect(() => {
    const sections = LINKS.map((link) => ({
      href: link.href,
      node: document.querySelector(link.href),
    }));

    function update() {
      let active = '';
      for (const section of sections) {
        if (section.node && section.node.getBoundingClientRect().top <= 125) {
          active = section.href;
        }
      }
      setCurrent(active);
    }

    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <nav className="pj-nav" aria-label="페이지 내 이동">
      <div className="pj-wrap pj-nav__row">
        {LINKS.map((link) => {
          const on = current === link.href;
          return (
            <a
              key={link.href}
              href={link.href}
              className={on ? 'is-current' : undefined}
              aria-current={on ? 'location' : undefined}
            >
              {link.label}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
