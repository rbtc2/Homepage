import { AboutColors, AboutMark } from '@/components/about/AboutPreview';
import { VALUES, VISIONS } from '@/components/about/about-preview-copy';

export const metadata = {
  title: '소개 | 국제인권연대 월드라이츠(WORLD RIGHTS)',
};

export default function AboutPage() {
  return (
    <main className="ao ao-b" role="main">
      <div className="page-header">
        <div className="page-header__inner">
          <p className="page-header__label">단체 소개</p>
          <h1 className="page-header__title">소개</h1>
        </div>
      </div>
      <div className="ao-b-stage">
        <section className="ao-b-panel" aria-labelledby="ao-b-slogan">
          <div className="ao-b-sticky">
            <p className="ao-b-slogan" id="ao-b-slogan" lang="en" translate="no">
              Beyond
              <br />
              Labels
            </p>
            <p className="ao-b-mission">
              월드라이츠는
              <br />
              권리의 언어가
              <br />
              닿지 않는 곳에
              <br />
              먼저 갑니다.
            </p>
          </div>
        </section>

        <div className="ao-b-read">
          <section aria-labelledby="ao-b-vision">
            <h2 id="ao-b-vision">비전</h2>
            <ol className="ao-b-lines">
              {VISIONS.map((item) => (
                <li key={item.id}>
                  <p className="ao-b-lines__en" lang="en">
                    {item.titleEn}
                  </p>
                  <p className="ao-b-lines__ko">{item.description}</p>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="ao-b-values">
            <h2 id="ao-b-values">핵심가치</h2>
            <ul className="ao-b-values">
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
          </section>
        </div>
      </div>

      <section className="ao-b-mark" aria-label="로고">
        <div className="ao-wrap">
          <div className="ao-identity">
            <AboutMark />
            <AboutColors />
          </div>
        </div>
      </section>
    </main>
  );
}
