import { AboutColors, AboutMark, AboutOptionNav } from '@/components/about/AboutPreview';
import { VALUES, VISIONS } from '@/components/about/about-preview-copy';

export const metadata = {
  title: '소개 시안 A | 국제인권연대 월드라이츠(WORLD RIGHTS)',
  robots: { index: false, follow: false },
};

export default function AboutOptionAPage() {
  return (
    <main className="ao ao-a" role="main">
      <AboutOptionNav current="a" />

      <section className="ao-a-hero">
        <div className="ao-wrap">
          <h1>
            월드라이츠는
            <br />
            권리의 언어가
            <br />
            닿지 않는 곳에
            <br />
            먼저 갑니다.
          </h1>
        </div>
      </section>

      <section className="ao-a-slogan" aria-label="슬로건">
        <p className="ao-a-slogan__word" lang="en" translate="no">
          Beyond
          <br />
          Labels
        </p>
      </section>

      <section className="ao-a-block" aria-labelledby="ao-a-vision">
        <div className="ao-wrap">
          <h2 id="ao-a-vision">비전</h2>
          <ol className="ao-a-rows">
            {VISIONS.map((item) => (
              <li key={item.id}>
                <span className="ao-a-rows__num">{item.index}</span>
                <div>
                  <h3>{item.description}</h3>
                  <p>
                    <span lang="en">{item.titleEn}</span>
                    <span>{item.titleKo}</span>
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ao-a-values" aria-labelledby="ao-a-values">
        <div className="ao-wrap">
          <h2 id="ao-a-values">핵심가치</h2>
          <ul className="ao-a-cols">
            {VALUES.map((item) => (
              <li key={item.id}>
                <h3>
                  {item.titleKo}
                  <span lang="en">{item.titleEn}</span>
                </h3>
                <p>{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ao-a-mark" aria-label="로고">
        <div className="ao-wrap">
          <AboutMark />
        </div>
      </section>

      <AboutColors />
    </main>
  );
}
