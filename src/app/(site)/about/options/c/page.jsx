import { AboutColors, AboutMark, AboutOptionNav } from '@/components/about/AboutPreview';
import { VALUES, VISIONS } from '@/components/about/about-preview-copy';

export const metadata = {
  title: '소개 시안 C | 국제인권연대 월드라이츠(WORLD RIGHTS)',
  robots: { index: false, follow: false },
};

export default function AboutOptionCPage() {
  return (
    <main className="ao ao-c" role="main">
      <AboutOptionNav current="c" />

      <article className="ao-c-sheet">
        <h1 lang="en" translate="no">
          Beyond
          <br />
          Labels
        </h1>
        <p className="ao-c-mission">
          월드라이츠는 권리의 언어가 닿지 않는 곳에 먼저 갑니다.
        </p>

        <section aria-label="비전">
          <ol className="ao-c-visions">
            {VISIONS.map((item) => (
              <li key={item.id}>
                <span lang="en">{item.titleEn}</span>
                <p>{item.description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-label="핵심가치">
          <ul className="ao-c-values">
            {VALUES.map((item) => (
              <li key={item.id}>
                <strong>{item.titleKo}</strong>
                <span>{item.description}</span>
              </li>
            ))}
          </ul>
        </section>

        <AboutMark stacked />
      </article>

      <AboutColors compact />
    </main>
  );
}
