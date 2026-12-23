import Image from 'next/image';
import Link from 'next/link';
import { SectionNav } from '@/components/partnerships/program-detail/SectionNav';

const SECTIONS = [
  { id: 'approach', label: '사업 접근 방식' },
  { id: 'introduce', label: '사업 소개' },
];

const APPROACH = [
  {
    word: 'Discover',
    title: '가능성 발견',
    body: '개인이 가진 고유한 경험과 잠재력에 주목하고, 이를 새로운 가치로 발전시킬 수 있는 가능성을 탐색합니다',
  },
  {
    word: 'Empower',
    title: '역량 강화',
    body: '체계적인 교육과 맞춤형 지원을 통해 자신의 가능성을 차별화된 역량으로 발전시킬 수 있도록 지원합니다.',
  },
  {
    word: 'Connect',
    title: '기회 연결',
    body: '개인이 발전시킨 역량을 발휘할 수 있는 활동의 장을 마련하고, 실질적인 사회 참여와 자립의 기회를 확대합니다.',
  },
];

const TAGS = ['이주여성', '역량 강화', '사회 참여', '자립 지원'];

export default function ProjectsCatalog() {
  return (
    <>
      <section className="pp-hero pj-hero">
        <div className="pp-wrap pj-hero__grid">
          <div className="pj-hero__copy">
            <h1 id="projects-heading">
              가능성을 발견하고,
              <br />
              <em>변화의 기회를</em>
              <br />
              <em>만듭니다.</em>
            </h1>
            <p className="pp-lede">
              누구나 자신의 경험과 역량을 발휘하며 사회의 주체로 참여할 수 있도록,
              월드라이츠는 지속 가능한 변화의 기반을 마련합니다.
            </p>
            <div className="pp-actions">
              <a className="pp-btn" href="#introduce">
                진행사업 살펴보기
              </a>
            </div>
          </div>
          <div className="pj-photo pj-hero__photo">
            <Image
              src="/images/projects/hero.webp"
              alt="월드라이츠 예비 강사진"
              fill
              priority
              sizes="(max-width: 900px) 100vw, 800px"
              quality={90}
              className="pj-hero__img"
            />
          </div>
        </div>
      </section>

      <SectionNav items={SECTIONS} label="페이지 내 이동" />

      <section className="pj-approach" id="approach" aria-labelledby="approach-heading">
        <div className="pp-wrap">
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
              개인의 가능성에서 출발하여 역량을 강화하고, 이를 바탕으로 사회에 참여할 수 있는
              새로운 기회를 만들어갑니다.
            </p>
          </div>
          <div className="pj-steps">
            {APPROACH.map((step) => (
              <article className="pj-step" key={step.word}>
                <p className="pj-step__word">{step.word}</p>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pj-introduce" id="introduce" aria-labelledby="introduce-heading">
        <div className="pp-wrap">
          <div className="pj-sectionhead">
            <div>
              <p className="pj-eyebrow">Project Introduction</p>
              <h2 id="introduce-heading">변화를 만들어가는 사업</h2>
            </div>
            <p>월드라이츠가 현재 추진하고 있는 공익사업을 소개합니다.</p>
          </div>

          <article className="pj-feature" id="cultural-instructors">
            <div className="pj-photo pj-feature__photo">
              <Image
                src="/images/projects/cultural-instructors.webp"
                alt="문화강사 양성 수업에서 강사가 참여자들에게 설명하는 장면"
                fill
                sizes="(max-width: 900px) 100vw, 750px"
                quality={90}
                className="pj-feature__img"
              />
            </div>
            <div className="pj-feature__copy">
              <p className="pj-status">
                <span>운영 중</span>
                <span>2026 — 현재</span>
              </p>
              <h3>
                이주여성
                <br />
                문화강사 양성과정
              </h3>
              <p className="pj-en" lang="en">
                Migrant Women Cultural Instructor Program
              </p>
              <p>
                이주여성이 자신의 문화적 경험과 지식을 교육 콘텐츠로 발전시키고,
                문화강사로 활동하며 사회 참여의 기회를 넓혀갈 수 있도록 지원합니다.
              </p>
              <div className="pj-tags">
                {TAGS.map((tag) => (
                  <span className="pj-tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
              <Link className="pj-btn" href="/projects/cultural-instructors">
                사업 자세히 보기
              </Link>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
