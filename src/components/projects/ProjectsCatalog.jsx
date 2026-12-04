const FIELDS = ['음식', '공예', '전통문화', '생활문화'];

const STEPS = [
  { index: '01', title: '강의 콘텐츠 기획' },
  { index: '02', title: '교수법' },
  { index: '03', title: '스피치' },
  { index: '04', title: '강의 실습' },
];

export default function ProjectsCatalog() {
  return (
    <article className="pj" lang="ko" aria-labelledby="pj-title">
      <div className="pj-wrap">
        <header className="pj-open">
          <p className="pj-en" lang="en" translate="no">
            <span className="pj-en__no">01</span>
            Migrant Women Cultural Instructor Program
          </p>
          <h2 className="pj-title" id="pj-title">
            이주여성 문화강사 양성과정
          </h2>
          <p className="pj-lead">
            이주여성이 가진 문화와 솜씨를{' '}
            <span className="pj-lead__emph">하나의 교육 콘텐츠</span>로 발전시키고,{' '}
            <span className="pj-lead__emph">전문 강사</span>로 성장할 수 있도록 지원하는
            프로그램입니다.
          </p>
        </header>

        <div className="pj-body">
          <div className="pj-prose">
            <p>
              출신 국가의 음식, 공예, 전통문화, 생활문화 등 다양한 문화적 경험을 바탕으로
              강의 콘텐츠 기획부터 교수법, 스피치, 강의 실습까지 체계적인 교육을 제공합니다.
              개인별 강의 포트폴리오를 만들고, 실제 강사 활동으로 이어 자립의 발판을 만듭니다.
            </p>
            <p className="pj-close">
              서로 다른 문화가 새로운 배움과 만남으로 이어질 수 있도록, 이주여성의 경험과 역량이
              지역사회 안에서 역할이 되도록 함께합니다.
            </p>
          </div>

          <aside className="pj-index" aria-label="다루는 문화와 교육 순서">
            <p className="pj-index__label">문화적 경험</p>
            <ul className="pj-fields">
              {FIELDS.map((field) => (
                <li key={field}>{field}</li>
              ))}
            </ul>

            <p className="pj-index__label">교육</p>
            <ol className="pj-steps">
              {STEPS.map((step) => (
                <li key={step.index}>
                  <span className="pj-steps__no" aria-hidden="true">
                    {step.index}
                  </span>
                  <span className="pj-steps__title">{step.title}</span>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </div>
    </article>
  );
}
