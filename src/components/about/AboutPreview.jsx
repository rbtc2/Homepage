import { BRAND_COLORS, CI_PARAGRAPHS } from './about-preview-copy';

export function AboutMark() {
  return (
    <div className="ao-mark">
      <img
        src="/images/ci-logo.svg"
        width={329}
        height={51}
        alt="국제인권연대 월드라이츠 CI 로고"
      />
      <div className="ao-mark__copy">
        {CI_PARAGRAPHS.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}

export function AboutColors() {
  return (
    <div className="ao-colors" aria-label="브랜드 컬러">
      {BRAND_COLORS.map((color) => (
        <article key={color.id} className={color.className}>
          <p className="ao-colors__name" lang="en">
            {color.name}
          </p>
          <p className="ao-colors__hex" translate="no">
            {color.hex}
          </p>
          <p className="ao-colors__line">{color.detail}</p>
        </article>
      ))}
    </div>
  );
}
