import Link from 'next/link';
import { SectionNav } from '@/components/partnerships/program-detail/SectionNav';

const SECTIONS = [
  { id: 'overview', label: '사업 소개' },
  { id: 'curriculum', label: '교육과정' },
  { id: 'support', label: '지원 내용' },
  { id: 'stories', label: '활동 소식' },
  { id: 'participate', label: '사업 참여' },
];

const FACTS = [
  {
    label: '사업 대상',
    value: '본국의 문화와 관련된 기술·경험을 보유하고 문화강사 활동을 희망하는 국내 거주 이주여성',
  },
  { label: '사업 기간', value: '2026년부터 지속 운영' },
  {
    label: '사업 목적',
    value: '전문 교수 역량 개발, 지속 가능한 자립 기반 형성 및 지역사회 참여 기회 확대',
  },
];

const CULTURES = ['음식', '공예', '전통문화', '생활문화'];

const COURSES = [
  {
    id: 'foundation',
    kicker: 'Foundation Course',
    title: '기초과정',
    summary: '강사로서의 기본 역량과 콘텐츠 설계',
    items: [
      {
        title: '강의 콘텐츠 기획',
        body: '문화적 경험을 교육 주제로 발전시키고 대상에 맞는 강의 흐름 구성',
      },
      {
        title: '전문 교수법',
        body: '참여자 특성, 학습목표와 활동에 맞는 수업 설계',
      },
      {
        title: '스피치 및 커뮤니케이션',
        body: '강사의 전문적인 표현과 효과적인 전달 방식 연습',
      },
      {
        title: '강의 실습',
        body: '강의자료 및 발표 실습을 통한 기본 강의 역량 강화',
      },
    ],
  },
  {
    id: 'advanced',
    kicker: 'Advanced Course',
    title: '심화과정',
    summary: '실전 출강을 위한 전문성 강화',
    items: [
      {
        title: '개인별 콘텐츠 고도화',
        body: '강의 주제, 구성 및 교육 자료를 구체화하고 보완',
      },
      {
        title: '강의 시연 및 피드백',
        body: '실제 강의에 가까운 환경에서 발표하고 개선점 점검',
      },
      {
        title: '강의 포트폴리오 제작',
        body: '강사 소개와 강의 계획 등 전문 강사 활동을 위한 자료 정리',
      },
      {
        title: '강사 활동 연계',
        body: '우수 수료자의 전문 강사 활동 기회 연계',
      },
    ],
  },
];

const SUPPORT = [
  { title: '전문 교육 지원', body: '강의 콘텐츠 기획, 교수법 및 실습 등 교육 과정 전액 지원' },
  { title: '컨설팅 및 피드백', body: '개인별 강의 콘텐츠와 역량을 발전시키기 위한 전문적인 피드백' },
  { title: '포트폴리오 제작', body: '개인의 강점과 전문성을 소개할 수 있는 강의 포트폴리오 제작 지원' },
  { title: '출강 기회 연계', body: '우수 수료자가 문화교육 현장에서 강사로 활동할 수 있도록 기회 연계' },
];

const STORIES = [
  {
    href: '/gallery/4',
    date: '2026.12.05',
    title: ['이주여성 문화강사 양성과정', '2기 기초과정 수료'],
    slot: '2기 기초과정 수료식',
  },
  {
    href: '/gallery/3',
    date: '2026.11.07',
    title: ['이주여성 문화강사 양성과정', '2기 수업 공개'],
    slot: '2기 수업 모습',
  },
  {
    href: '/gallery/2',
    date: '2026.08.21',
    title: ['이주여성 문화 콘텐츠 강사', '양성과정 3주차 특강'],
    slot: '3주차 특강',
  },
];

function PhotoSlot({ label, className = '' }) {
  return (
    <div className={`pj-slot ${className}`.trim()} role="img" aria-label={`${label} 사진 자리`}>
      <span className="pj-slot__mark">사진 자리</span>
      <span className="pj-slot__label">{label}</span>
    </div>
  );
}

export default function CulturalInstructorsDetail() {
  return (
    <>
      <section className="pj-detail-hero" aria-labelledby="cultural-instructors-heading">
        <div className="pp-wrap">
          <div className="pj-detail-hero__grid">
            <div>
              <p className="pj-status">
                <span>사업 운영 중</span>
                <span>2026 — 현재</span>
              </p>
              <h1 id="cultural-instructors-heading">
                이주여성
                <br />
                문화강사 양성과정
              </h1>
              <p className="pj-en" lang="en">
                Migrant Women Cultural Instructor Program
              </p>
            </div>
            <div className="pj-detail-hero__aside">
              <p className="pj-eyebrow">Project Overview</p>
              <p>
                자신의 문화와 경험을 전문성으로, 새로운 사회 참여의 기회로. 월드라이츠는
                이주여성이 전문 문화강사로 성장할 수 있도록 함께합니다.
              </p>
            </div>
          </div>

          <PhotoSlot className="pj-slot--banner" label="이주여성 문화강사 양성과정 2기 교육 현장" />
          <p className="pj-caption">
            <span>이주여성 문화강사 양성과정 2기 · 교육 현장</span>
            <span>2026</span>
          </p>
        </div>
      </section>

      <SectionNav items={SECTIONS} label="페이지 내 이동" />

      <section className="pj-detail-section" id="overview" aria-labelledby="overview-heading">
        <div className="pp-wrap pj-split">
          <div>
            <p className="pj-eyebrow">About the Project</p>
            <h2 id="overview-heading">
              문화적 경험이
              <br />
              전문성이 되도록.
            </h2>
          </div>
          <div className="pj-prose">
            <p>
              이주여성이 가진 문화와 솜씨가 단순한 개인의 경험에 머무르지 않고, 지역사회와
              나눌 수 있는 전문적인 역량으로 발전하도록 지원합니다.
            </p>
            <p>
              출신 국가의 음식, 공예, 전통문화, 생활문화 등 다양한 문화적 경험을 바탕으로{' '}
              <strong>교육 콘텐츠 기획부터 교수법, 스피치, 강의 실습까지</strong> 체계적인
              교육을 제공합니다. 개인별 강의 포트폴리오를 만들고, 실제 강사 활동으로 이어질
              수 있는 자립 기반을 마련합니다.
            </p>
            <dl className="pj-facts">
              {FACTS.map((fact) => (
                <div className="pj-fact" key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
              <div className="pj-fact">
                <dt>문화 콘텐츠</dt>
                <dd>
                  <div className="pj-tags">
                    {CULTURES.map((item) => (
                      <span className="pj-tag" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section
        className="pj-detail-section pj-detail-section--pale"
        id="curriculum"
        aria-labelledby="curriculum-heading"
      >
        <div className="pp-wrap">
          <div className="pj-sectionhead">
            <div>
              <p className="pj-eyebrow">Curriculum</p>
              <h2 id="curriculum-heading">
                경험에서 강의로,
                <br />
                단계별로 성장합니다.
              </h2>
            </div>
            <p>
              기초과정에서 강사의 기본 역량과 강의 콘텐츠를 발전시키고, 심화과정을 통해
              시연과 피드백을 바탕으로 실전 강의 역량을 높입니다.
            </p>
          </div>

          <div className="pj-courses">
            {COURSES.map((course) => (
              <article
                className={`pj-course${course.id === 'advanced' ? ' pj-course--advanced' : ''}`}
                key={course.id}
              >
                <header className="pj-course__head">
                  <p className="pj-eyebrow">{course.kicker}</p>
                  <h3>{course.title}</h3>
                  <p>{course.summary}</p>
                </header>
                <ol className="pj-course__list">
                  {course.items.map((item, index) => (
                    <li key={item.title}>
                      <span className="pj-course__num">{String(index + 1).padStart(2, '0')}</span>
                      <div>
                        <h4>{item.title}</h4>
                        <p>{item.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
          <p className="pj-note">교육과정은 기수별 운영 계획에 따라 조정될 수 있습니다.</p>
        </div>
      </section>

      <section className="pj-detail-section" id="support" aria-labelledby="support-heading">
        <div className="pp-wrap">
          <div className="pj-sectionhead">
            <div>
              <p className="pj-eyebrow">Our Support</p>
              <h2 id="support-heading">
                배움이 새로운
                <br />
                기회로 이어지도록.
              </h2>
            </div>
            <p>
              교육에 참여하는 것에서 그치지 않고, 전문 문화강사로서 활동할 수 있는 기반까지
              함께 만들어갑니다.
            </p>
          </div>

          <div className="pj-support">
            <figure className="pj-support__figure">
              <PhotoSlot className="pj-slot--support" label="문화 콘텐츠 강사 양성과정 특강" />
              <figcaption className="pj-note">문화 콘텐츠 강사 양성과정 · 교육 활동</figcaption>
            </figure>
            <div className="pj-support__list">
              {SUPPORT.map((item) => (
                <article className="pj-support__item" key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        className="pj-detail-section pj-detail-section--pale"
        id="stories"
        aria-labelledby="stories-heading"
      >
        <div className="pp-wrap">
          <div className="pj-storyhead">
            <div>
              <p className="pj-eyebrow">Project Stories</p>
              <h2 id="stories-heading">함께 성장하는 사람들.</h2>
            </div>
            <Link className="pj-textlink" href="/gallery">
              활동사진 전체 보기
            </Link>
          </div>

          <div className="pj-stories">
            {STORIES.map((story) => (
              <Link className="pj-story" href={story.href} key={story.href}>
                <PhotoSlot className="pj-slot--story" label={story.slot} />
                <p className="pj-story__date">{story.date} · 활동사진</p>
                <h3>
                  {story.title[0]}
                  <br />
                  {story.title[1]}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="pj-detail-section" id="participate" aria-labelledby="participate-heading">
        <div className="pp-wrap">
          <div className="pj-sectionhead">
            <div>
              <p className="pj-eyebrow">Get Involved</p>
              <h2 id="participate-heading">
                새로운 기회를
                <br />
                함께 만들어갑니다.
              </h2>
            </div>
            <p>
              문화강사로서 성장하고 싶은 분과 전문 문화강사와 함께 교육·문화 프로그램을
              기획하고 싶은 기관을 연결합니다.
            </p>
          </div>

          <div className="pj-join">
            <article className="pj-join__card">
              <p className="pj-eyebrow">For Instructors</p>
              <h3>문화강사에 도전하고 싶다면</h3>
              <p>
                차기 양성과정의 모집 일정, 지원 대상 및 신청 방법은 월드라이츠 공지사항에서
                확인하실 수 있습니다.
              </p>
              <Link className="pj-btn" href="/notices">
                모집 공고 확인
              </Link>
            </article>
            <article className="pj-join__card">
              <p className="pj-eyebrow">For Partners</p>
              <h3>문화강사와 함께하고 싶다면</h3>
              <p>
                기업, 학교, 기관 및 다양한 모임을 위한 전문 문화강사의 문화체험 프로그램을
                만나보세요.
              </p>
              <Link className="pj-btn" href="/partnerships/programs">
                문화체험 프로그램 보기
              </Link>
            </article>
          </div>
        </div>
      </section>

      <div className="pj-back">
        <Link className="pj-btn pj-btn--ghost" href="/projects">
          진행사업 목록으로 돌아가기
        </Link>
      </div>
    </>
  );
}
