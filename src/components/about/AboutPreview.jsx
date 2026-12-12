import { BRAND_COLORS, CI_PARAGRAPHS } from './about-preview-copy';

export function AboutMark({
  alt = '국제인권연대 월드라이츠 CI 로고',
  paragraphs = CI_PARAGRAPHS,
}) {
  return (
    <div className="ao-mark">
      <img src="/images/ci-logo.svg" width={329} height={51} alt={alt} />
      <div className="ao-mark__copy">
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}

export function AboutColors({ label = '브랜드 컬러', colors = BRAND_COLORS }) {
  return (
    <section className="ao-swatches" aria-labelledby="ao-swatches-heading">
      <h2 id="ao-swatches-heading">{label}</h2>
      <ul>
        {colors.map((color) => (
          <li key={color.id}>
            <span
              className="ao-swatches__chip"
              style={{ background: color.hex }}
              aria-hidden="true"
            />
            <div>
              <p className="ao-swatches__meta">
                <span className="ao-swatches__name" lang="en">
                  {color.name}
                </span>
                <span className="ao-swatches__hex" translate="no">
                  {color.hex}
                </span>
              </p>
              <p className="ao-swatches__detail">{color.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
