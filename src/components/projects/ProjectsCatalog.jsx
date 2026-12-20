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
              누구나 자신의 경험과 역량을 발휘하고 사회의 주체로 참여할 수 있도록,
              월드라이츠는 지속 가능한 변화를 만들어갑니다.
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
              개인이 가진 가능성에서 출발하여 전문적인 역량을 키우고, 그 역량이 사회 속
              새로운 기회로 이어지도록 지원합니다.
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
                <span>사업 운영 중</span>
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
