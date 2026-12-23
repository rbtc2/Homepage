import Image from 'next/image';
import GalleryMedia from '@/components/gallery/GalleryMedia';
import { getLatestGallery } from '@/lib/gallery';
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
    value: '출신국가의 문화적 경험·지식·기술을 바탕으로 문화강사 활동을 희망하는 국내 거주 이주여성',
  },
  { label: '사업 기간', value: '2026년부터 지속 운영' },
  {
    label: '사업 목적',
    value: '문화강사로서의 전문 역량 강화, 사회 참여 기회 확대 및 경제적 자립 기반 마련',
  },
];

const CULTURES = ['음식', '공예', '전통문화', '생활문화'];

const COURSES = [
  {
    stage: '기초과정',
    title: '나만의 문화 콘텐츠를 강의로',
    summary: '자신의 문화적 경험과 지식을 바탕으로 교육 콘텐츠를 기획하고, 강사로서 필요한 기본 역량을 갖추는 과정입니다.',
    goal: '개인별 문화체험형 강의 콘텐츠 개발 및 기본 강의 역량 함양',
  },
  {
    stage: '심화과정',
    title: '나만의 강의를 실제 교육 현장으로',
    summary: '기초과정에서 개발한 강의 콘텐츠를 발전시키고, 실습과 피드백을 통해 실제 교육 현장에서 필요한 역량을 강화하는 과정입니다.',
    goal: '개인별 강의 콘텐츠 완성도 향상 및 실전 강의 역량 강화',
  },
];

const SUPPORT = [
  {
    title: '전문 교육 지원',
    body: '문화 콘텐츠 개발부터 실전 강의 역량 강화까지, 문화강사 양성을 위한 체계적인 교육 지원',
  },
  {
    title: '개인별 코칭 및 피드백',
    body: '참여자 개개인의 강점과 특성을 고려한 맞춤형 콘텐츠 개발 및 강의 역량 강화 지원',
  },
  {
    title: '포트폴리오 제작 지원',
    body: '개인의 문화적 전문성과 강의 콘텐츠를 효과적으로 소개할 수 있는 포트폴리오 제작 지원',
  },
  {
    title: '강사 활동 연계',
    body: '교육과정 수료 후 강의 준비도와 콘텐츠 특성 등을 고려한 실제 문화교육 활동 기회 연계',
  },
];

export default async function CulturalInstructorsDetail() {
  const stories = await getLatestGallery(3);
  return (
    <>
      <section className="pj-detail-hero" aria-labelledby="cultural-instructors-heading">
        <div className="pp-wrap">
          <div className="pj-detail-hero__grid">
            <div>
              <p className="pj-status">
                <span>운영 중</span>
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

          <div className="pj-photo pj-slot--banner">
            <Image
              src="/images/projects/cultural-instructors/hero.webp"
              alt="이주여성 문화강사 양성과정 2기 교육 현장"
              fill
              preload
              unoptimized
              style={{ objectFit: 'cover' }}
            />
          </div>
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
              이주여성이 가진 고유한 문화적 경험과 지식은 지역사회와 나눌 수 있는 소중한 자원입니다.
              월드라이츠는 이러한 문화적 역량이 전문적인 교육 콘텐츠로 발전할 수 있도록 지원합니다.
            </p>
            <p>
              출신 국가의 음식, 공예, 전통문화, 생활문화 등 다양한 문화적 경험을 바탕으로{' '}
              <strong>자신만의 문화체험형 강의를 개발하고,</strong> 전문 문화강사로 필요한 역량을
              갖출 수 있도록 체계적인 교육과 개인별 지원을 제공합니다.
            </p>
            <p>
              나아가 교육을 통해 개발한 콘텐츠가 실제 강사 활동으로 이어질 수 있도록 지원하여
              이주여성의 사회 참여와 자립의 기회를 확대합니다.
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
                  <p className="pj-culture-note">
                    이외에도 자신만의 문화적 경험을 다양한 강의 주제로 발전시킬 수 있습니다.
                  </p>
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
              <p className="pj-eyebrow">TRAINING PROGRAM</p>
              <h2 id="curriculum-heading">
                경험에서 강의로,
                <br />
                단계별로 성장합니다.
              </h2>
            </div>
            <p>
              개인의 문화적 경험을 교육 콘텐츠로 발전시키는 기초과정부터 실전 강의 역량을
              강화하는 심화과정까지, 단계별 교육을 통해 문화강사로서의 성장을 지원합니다.
            </p>
          </div>

          <div className="pj-courses">
            {COURSES.map((course, index) => (
              <article className="pj-course" key={course.stage}>
                <h3>
                  <span className="pj-course__stage">
                    <span aria-hidden="true">0{index + 1}</span>
                    {course.stage}
                  </span>
                  {course.title}
                </h3>
                <p className="pj-course__summary">{course.summary}</p>
                <dl className="pj-course__goal">
                  <dt>교육 목표</dt>
                  <dd>{course.goal}</dd>
                </dl>
              </article>
            ))}
          </div>
          <p className="pj-note">
            * 세부 교육 내용은 기수별 운영 계획 및 참여자의 특성에 따라 조정됩니다.
          </p>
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
              교육과정 수료를 넘어, 이주여성이 자신의 전문성을 발휘하며 문화강사로 활동할 수
              있도록 단계별 지원을 제공합니다.
            </p>
          </div>

          <div className="pj-support">
            <figure className="pj-support__figure">
              <div className="pj-photo pj-slot--support">
                <Image
                  src="/images/projects/cultural-instructors/lecture.webp"
                  alt="문화 콘텐츠 강사 양성과정 특강"
                  fill
                  unoptimized
                  style={{ objectFit: 'cover' }}
                />
              </div>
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
            {stories.map((story) => (
              <Link className="pj-story" href={`/gallery/${story.id}`} key={story.id}>
                <div className="pj-slot--story" style={{ position: 'relative' }}>
                  <GalleryMedia post={story} sizes="(max-width: 768px) 100vw, 33vw" />
                </div>
                {story.createdAt && <p className="pj-story__date">{story.createdAt}</p>}
                <h3>{story.title}</h3>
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
