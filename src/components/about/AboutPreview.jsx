import Link from 'next/link';
import { BRAND_COLORS, CI_PARAGRAPHS } from './about-preview-copy';

const OPTIONS = [
  { id: 'a', href: '/about/options/a', label: '안 A 문장' },
  { id: 'b', href: '/about/options/b', label: '안 B 마주봄' },
  { id: 'c', href: '/about/options/c', label: '안 C 선언문' },
];

export function AboutOptionNav({ current }) {
  return (
    <nav className="ao-nav" aria-label="소개 시안 이동">
      <p className="ao-nav__note">비교용 시안</p>
      {OPTIONS.map((option) => (
        <Link
          key={option.id}
          href={option.href}
          aria-current={current === option.id ? 'page' : undefined}
        >
          {option.label}
        </Link>
      ))}
      <Link className="ao-nav__live" href="/about">
        지금 소개
      </Link>
    </nav>
  );
}

export function AboutMark({ stacked = false }) {
  return (
    <div className={stacked ? 'ao-mark ao-mark--stack' : 'ao-mark'}>
      <img
        src="/images/ci-logo.svg"
        width={329}
        height={51}
        alt="국제인권연대 월드라이츠"
      />
      <div className="ao-mark__copy">
        {CI_PARAGRAPHS.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}

export function AboutColors({ compact = false }) {
  return (
    <div
      className={compact ? 'ao-colors ao-colors--compact' : 'ao-colors'}
      aria-label="브랜드 컬러"
    >
      {BRAND_COLORS.map((color) => (
        <article key={color.id} className={color.className}>
          <p className="ao-colors__name" lang="en">
            {color.name}
          </p>
          <p className="ao-colors__line">{color.line}</p>
        </article>
      ))}
    </div>
  );
}
