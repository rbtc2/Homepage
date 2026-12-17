import Link from 'next/link';
import ProjectsSectionNav from '@/components/projects/ProjectsSectionNav';
import { homeCrumb } from '@/lib/page-header';

const APPROACH = [
  {
    word: 'Discover',
    title: '가능성 발견',
    body: '개인이 가진 경험과 잠재력에 주목하고 사회가 미처 발견하지 못한 가능성을 발견합니다.',
  },
  {
    word: 'Empower',
    title: '역량 강화',
    body: '체계적인 교육과 전문적인 지원을 통해 스스로 성장할 수 있는 기반을 마련합니다.',
  },
  {
    word: 'Connect',
    title: '기회 연결',
    body: '성장한 역량이 사회 참여와 실질적인 기회로 이어질 수 있도록 연결합니다.',
  },
];

const TAGS = ['이주여성', '역량 강화', '자립 기반'];

export default function ProjectsCatalog() {
  const home = homeCrumb('ko');

  return (
    <>
      <header className="pj-hero">
        <div className="pj-wrap">
          <nav className="ph__crumb" aria-label="현재 위치">
            <ol>
              <li>
                <Link href={home.href}>{home.label}</Link>
              </li>
              <li>
                <span aria-current="page">진행사업</span>
              </li>
            </ol>
          </nav>

          <div className="pj-hero__grid">
            <div>
              <p className="pj-eyebrow">Our Projects</p>
              <h1 className="pj-hero__title" id="projects-heading">
                가능성을 발견하고,
                <br />
                <em>변화의 기회를</em>
                <br />
                <em>만듭니다.</em>
              </h1>
              <p className="pj-lead">
                누구나 자신의 경험과 역량을 발휘하고 사회의 주체로 참여할 수 있도록,
                월드라이츠는 지속 가능한 변화를 만들어갑니다.
              </p>
              <a className="pj-hero__link" href="#introduce">
                진행사업 살펴보기
              </a>
            </div>
            <div>
              <div
                className="pj-photo pj-photo--hero"
                role="img"
                aria-label="활동 사진 자리"
              />
              <div className="pj-photo-note">
                <span>월드라이츠 문화강사 양성과정 활동 현장</span>
                <span>WORLD RIGHTS</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <ProjectsSectionNav />

      <section id="approach" className="pj-approach" aria-labelledby="approach-heading">
        <div className="pj-wrap">
          <div className="pj-sectionhead">
            <div>
              <p className="pj-eyebrow">Our Approach</p>
              <h2 id="approach-heading">
                우리가 변화를
                <br />
                만드는 방법.
              </h2>
            </div>
            <p>
              개인이 가진 가능성에서 출발하여 전문적인 역량을 키우고, 그 역량이 사회 속
              새로운 기회로 이어지도록 지원합니다.
            </p>
          </div>
          <div className="pj-approach__grid">
            {APPROACH.map((step) => (
              <article className="pj-step" key={step.word}>
                <div className="pj-step__word">{step.word}</div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="introduce" className="pj-introduce" aria-labelledby="introduce-heading">
        <div className="pj-wrap">
          <div className="pj-sectionhead">
            <div>
              <p className="pj-eyebrow">Project Introduce</p>
              <h2 id="introduce-heading">변화를 만들어가는 사업</h2>
            </div>
            <p>월드라이츠가 현재 추진하고 있는 공익사업을 소개합니다.</p>
          </div>

          <article className="pj-project" id="cultural-instructors">
            <div
              className="pj-photo pj-photo--project"
              role="img"
              aria-label="사업 사진 자리"
            />
            <div className="pj-project__copy">
              <div className="pj-meta">
                <span className="pj-status">사업 운영 중</span>
                <span>2026 — 현재</span>
              </div>
              <h3>
                이주여성
                <br />
                문화강사 양성과정
              </h3>
              <p className="pj-en" lang="en">
                Migrant Women Cultural Instructor Program
              </p>
              <p>
                이주여성이 가진 문화적 경험을 전문적인 교육 콘텐츠로 발전시키고, 전문
                문화강사로서 사회에 참여할 수 있도록 지원합니다.
              </p>
              <div className="pj-tags">
                {TAGS.map((tag) => (
                  <span className="pj-tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
              <a className="pj-btn pj-btn--primary" href="#cultural-instructors">
                사업 자세히 보기
              </a>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
