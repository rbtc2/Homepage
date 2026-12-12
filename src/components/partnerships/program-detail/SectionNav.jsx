'use client';

import { useEffect, useState } from 'react';

export function SectionNav({ items, label }) {
  const [current, setCurrent] = useState(items[0]?.id ?? '');
  const ids = items.map((item) => item.id).join('|');

  useEffect(() => {
    const nodes = ids
      .split('|')
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (nodes.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setCurrent(visible.target.id);
      },
      { rootMargin: '-18% 0px -55% 0px', threshold: [0.15, 0.35, 0.6] },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [ids]);

  return (
    <nav className="pd-tabs" aria-label={label}>
      <div className="pd-wrap pd-tabs__row">
        {items.map((item) => {
          const on = current === item.id;
          return (
            <a key={item.id} href={`#${item.id}`} className={on ? 'is-current' : undefined} aria-current={on ? 'true' : undefined}>
              {item.label}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
