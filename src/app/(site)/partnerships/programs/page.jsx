import Image from 'next/image';
import { PartnershipTrail } from '@/components/partnerships/PartnershipTrail';
import ProgramCard from '@/components/partnerships/ProgramCard';
import ProgramFaq from '@/components/partnerships/ProgramFaq';
import ProgramSectionNav from '@/components/partnerships/ProgramSectionNav';
import { ProgramApplyButton, ProgramApplyProvider } from '@/components/partnerships/ProgramApply';
import ScrollToButton from '@/components/partnerships/ScrollToButton';

const SECTION_NAV = [
  { id: 'pp-section-01', label: 'Our Story' },
  { id: 'pp-section-02', label: '프로그램의 차별성' },
  { id: 'pp-section-03', label: '참여 대상' },
  { id: 'pp-section-04', label: '프로그램 소개' },
  { id: 'pp-section-05', label: '이용 안내' },
  { id: 'pp-section-06', label: '자주 묻는 질문' },
];

const FAQ_ITEMS = [
  {
    question: '소규모 모임도 신청할 수 있나요?',
    answer:
      '네. 기업뿐만 아니라 학원, 태권도장, 동호회 등 다양한 모임에서 문의하실 수 있습니다. 최소 운영 인원 및 비용은 프로그램에 따라 달라질 수 있습니다.',
  },
  {
    question: '강사님이 직접 방문하시나요?',
    answer:
      '방문형 프로그램을 기본으로 기획하고 있으며, 진행 가능 지역과 장소 조건은 담당자와 협의합니다.',
  },
  {
    question: '참여자의 연령에 맞게 수업을 구성할 수 있나요?',
    answer:
      '프로그램별 운영 가능 범위 내에서 참여자의 연령과 활동 목적에 맞는 구성을 협의할 수 있습니다.',
  },
  {
    question: '체험 재료는 별도로 준비해야 하나요?',
    answer: '모든 체험 재료는 월드라이츠에서 준비됩니다.',
  },
  {
    question: '견적을 신청하면 예약이 확정되나요?',
    answer:
      '아닙니다. 예상 견적 확인 후 최종 신청을 해주시면 담당자와 개별 연락을 통해 일정 및 세부사항을 협의하여 최종 확정합니다.',
  },
  {
    question: '기업의 사회공헌 프로그램으로도 활용할 수 있나요?',
    answer:
      '기업의 임직원 워크숍, 다양성 교육 및 사회공헌 활동과 연계할 수 있으며, 필요한 결과보고 자료는 별도로 협의할 수 있습니다.',
  },
];

export const metadata = {
  title: 'Culture for Impact | 국제인권연대 월드라이츠(WORLD RIGHTS)',
  description:
    '월드라이츠의 문화 프로그램은 이주여성 전문 문화강사와 함께하는 참여형 문화체험입니다. 기업의 워크숍부터 소규모 모임까지, 즐거움과 사회적 가치를 한 자리에서 만듭니다.',
};

export default function PartnershipProgramsPage() {
  return (
    <ProgramApplyProvider>
    <main className="pp" role="main">
      <ProgramSectionNav items={SECTION_NAV} ariaLabel="페이지 목차" />
      <section className="pp-hero">
        <div className="pp-wrap">
          <PartnershipTrail
            ariaLabel="위치"
            items={[
              { label: '파트너십', href: '/partnerships/intro' },
              { label: 'Culture for Impact' },
            ]}
          />
          <h1>
            우리의 즐거운 하루가,
            <br />
            누군가의 새로운 기회로.
          </h1>
          <p className="pp-lede">
            함께하는 사람들에게는 특별한 문화 경험을, 이주여성에게는 전문 강사로서의 새로운
            가능성을.
            <br />
            월드라이츠와 함께 즐거움과 사회적 가치를 더하는 특별한 시간을 만들어보세요.
          </p>
          <div className="pp-actions">
            <ScrollToButton className="pp-btn" targetId="pp-section-04">
              프로그램 둘러보기
            </ScrollToButton>
            <ProgramApplyButton className="pp-btn pp-btn--solid">
              프로그램 신청
            </ProgramApplyButton>
          </div>
        </div>
        <div className="pp-photo pp-photo--wide">
          <Image
            src="/images/programs/hero.webp"
            alt="월드라이츠 예비 강사진"
            fill
            priority
            sizes="(max-width: 1319px) 100vw, 1160px"
            quality={90}
            className="pp-photo__img"
          />
        </div>
      </section>

      <section className="pp-band" id="pp-section-01" aria-labelledby="pp-section-01-title">
        <div className="pp-wrap pp-split">
          <div>
            <p className="pp-kicker">Section 01 · Our Story</p>
            <h2 id="pp-section-01-title">
              문화를 전하는 사람,
              <br />
              새로운 가능성을 만드는 사람.
            </h2>
            <div className="pp-story">
              <p>
                월드라이츠는 이주여성이 자신이 가진 문화적 경험과 역량을 바탕으로 전문 문화강사로
                성장할 수 있도록 지원합니다.
              </p>
              <p>
                전문 교수법부터 콘텐츠 기획, 강의 실습까지. 체계적인 교육과정을 통해 준비된
                문화강사들이 자신만의 문화와 이야기를 전합니다.
              </p>
              <p>
                월드라이츠의 문화 프로그램은 이러한 전문성과 다양한 문화적 경험을 더 많은 사람과
                나누기 위해 시작되었습니다.
              </p>
            </div>
            <a className="pp-textlink" href="/projects">
              문화강사 양성과정 알아보기
              <span aria-hidden="true"> &gt;</span>
            </a>
          </div>
          <div className="pp-photo pp-photo--portrait" role="img" aria-label="사진 자리">
            <strong>(사진)</strong>
            <span>4:5 · 문화강사</span>
          </div>
        </div>
      </section>

      <section className="pp-band" id="pp-section-02" aria-labelledby="pp-section-02-title">
        <div className="pp-wrap">
          <p className="pp-kicker">Section 02 · 프로그램의 차별성</p>
          <h2 id="pp-section-02-title">
            즐거움과 사회적 가치,
            <br />
            이제 하나의 프로그램으로.
          </h2>
          <p className="pp-lede pp-lede--spaced">
            월드라이츠의 문화 프로그램은 이주여성 전문 문화강사와 함께하는 참여형 문화체험
            프로그램입니다. 새로운 문화를 경험하고, 함께하는 사람들과 소통하며, 일상 속에서
            자연스럽게 사회적 가치를 만들어갈 수 있습니다.
          </p>
          <div className="pp-rows">
            <article className="pp-row">
              <b>01</b>
              <h3>특별한 문화 경험</h3>
              <p>
                익숙한 일상에서 벗어나 세계 곳곳의 문화를 직접 배우고 경험하는 특별한 시간을
                제공합니다.
              </p>
            </article>
            <article className="pp-row">
              <b>02</b>
              <h3>함께하며 쌓는 유대감</h3>
              <p>함께 만들고 이야기를 나누는 과정에서 자연스러운 소통과 교류, 팀빌딩을 경험합니다.</p>
            </article>
            <article className="pp-row">
              <b>03</b>
              <h3>일상 속 다양성과 포용</h3>
              <p>서로 다른 문화를 직접 경험하며 문화적 다양성과 상호 존중의 가치를 발견합니다.</p>
            </article>
            <article className="pp-row">
              <b>04</b>
              <h3>지속 가능한 사회공헌</h3>
              <p>
                프로그램 참여를 통해 이주여성의 전문 강사 활동과 지속적인 경제활동 기회를
                지원합니다.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="pp-band" id="pp-section-03" aria-labelledby="pp-section-03-title">
        <div className="pp-wrap">
          <p className="pp-kicker">Section 03 · 참여 대상 안내</p>
          <h2 id="pp-section-03-title">
            함께하는 곳이라면,
            <br />
            어디든 특별한 문화 경험을.
          </h2>
          <p className="pp-lede pp-lede--spaced">
            조직의 규모나 형태에 관계없이, 함께하는 사람들과 의미 있는 시간을 만들고 싶은 누구나
            월드라이츠와 함께할 수 있습니다.
          </p>
          <div className="pp-cols">
            <article className="pp-col">
              <h3>기업 및 단체</h3>
              <p>모이는 워크숍과 팀빌딩, 사내 복지 자리에 문화 경험을 더합니다.</p>
            </article>
            <article className="pp-col">
              <h3>학교 및 교육기관</h3>
              <p>수업과 방과 후, 방학 특강을 연령과 교육 목적에 맞게 구성합니다.</p>
            </article>
            <article className="pp-col">
              <h3>공공기관 및 지역사회</h3>
              <p>복지관과 도서관, 지역 행사에서 이웃이 함께하는 시간을 엽니다.</p>
            </article>
            <article className="pp-col">
              <h3>소규모 모임 및 커뮤니티</h3>
              <p>동호회와 가족처럼 작은 모임도 인원과 목적에 맞춰 함께 기획합니다.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="pp-band" id="pp-section-04" aria-labelledby="pp-section-04-title">
        <div className="pp-wrap">
          <p className="pp-kicker">Section 04 · 프로그램 소개</p>
          <h2 id="pp-section-04-title">
            다양한 문화,
            <br />
            다채로운 경험.
          </h2>
          <p className="pp-lede pp-lede--spaced">
            세계 곳곳의 문화를 전문 문화강사와 함께 경험해 보세요. 참여 대상과 연령, 모임의
            목적에 따라 다양한 문화 프로그램을 만나보실 수 있습니다.
          </p>
          <div className="pp-progs">
            <ProgramCard href="/partnerships/programs/matryoshka">
              <div className="pp-photo pp-prog__photo">
                <Image
                  src="/images/programs/matryoshka.webp"
                  alt="테이블 위 마트료시카"
                  fill
                  sizes="(max-width: 720px) 100vw, 570px"
                  quality={85}
                  className="pp-prog__img"
                />
              </div>
              <div className="pp-prog__body">
                <p className="pp-prog__cat">Russia · Art &amp; Craft</p>
                <h3>나만의 마트료시카</h3>
                <p className="pp-prog__lede">
                  작은 인형에 담아보는 러시아의 문화와 나만의 이야기.
                </p>
                <span className="pp-prog__status pp-prog__status--open">신청 가능</span>
              </div>
            </ProgramCard>
            <ProgramCard>
              <div className="pp-photo pp-prog__photo" role="img" aria-label="사진 자리">
                <strong>사진</strong>
                <span>또띠야</span>
                <span className="pp-prog__veil" aria-hidden="true">준비 중</span>
              </div>
              <div className="pp-prog__body">
                <p className="pp-prog__cat">Food &amp; Cooking</p>
                <h3>함께 만드는 또띠야</h3>
                <p className="pp-prog__lede">함께 만들고 맛보며 경험하는 새로운 식문화.</p>
                <span className="pp-prog__status pp-prog__status--soon">준비 중</span>
              </div>
            </ProgramCard>
            <ProgramCard>
              <div className="pp-photo pp-prog__photo">
                <Image
                  src="/images/programs/madugum.webp"
                  alt="몽골 전통 악기 마두금"
                  fill
                  sizes="(max-width: 720px) 100vw, 570px"
                  quality={85}
                  className="pp-prog__img"
                />
                <span className="pp-prog__veil" aria-hidden="true">준비 중</span>
              </div>
              <div className="pp-prog__body">
                <p className="pp-prog__cat">Mongolia · Music &amp; Culture</p>
                <h3>초원에서 온 이야기</h3>
                <p className="pp-prog__lede">
                  몽골의 전통 악기 마두금으로 만나는 초원의 문화.
                </p>
                <span className="pp-prog__status pp-prog__status--soon">준비 중</span>
              </div>
            </ProgramCard>
            <ProgramCard>
              <div className="pp-photo pp-prog__photo" role="img" aria-label="사진 자리">
                <strong>사진</strong>
                <span>수중 인형극</span>
                <span className="pp-prog__veil" aria-hidden="true">준비 중</span>
              </div>
              <div className="pp-prog__body">
                <p className="pp-prog__cat">Vietnam · Culture &amp; Art</p>
                <h3>물 위에 펼쳐지는 이야기</h3>
                <p className="pp-prog__lede">
                  베트남 전통 수중 인형극으로 만나는 문화와 예술.
                </p>
                <span className="pp-prog__status pp-prog__status--soon">준비 중</span>
              </div>
            </ProgramCard>
          </div>
        </div>
      </section>

      <section className="pp-band" id="pp-section-05" aria-labelledby="pp-section-05-title">
        <div className="pp-wrap">
          <p className="pp-kicker">Section 05 · 프로그램 이용 안내</p>
          <h2 id="pp-section-05-title">
            특별한 경험,
            <br />
            어렵지 않게 시작하세요.
          </h2>
          <p className="pp-lede pp-lede--spaced">
            기업의 워크숍부터 작은 모임의 특별활동까지. 참여 인원과 목적에 맞는 프로그램을 선택해
            주세요. 월드라이츠가 프로그램 준비부터 운영까지 함께합니다.
          </p>
          <div className="pp-steps">
            <article className="pp-step">
              <p className="pp-step__num">Step 01</p>
              <h3>프로그램 선택</h3>
              <p>함께 경험하고 싶은 문화 프로그램을 선택해 주세요.</p>
            </article>
            <article className="pp-step">
              <p className="pp-step__num">Step 02</p>
              <h3>맞춤 견적 신청</h3>
              <p>참여 인원과 희망 조건을 입력하고 예상 견적을 받아보세요.</p>
            </article>
            <article className="pp-step">
              <p className="pp-step__num">Step 03</p>
              <h3>일정 및 세부사항 협의</h3>
              <p>월드라이츠 담당자와 함께 일정, 장소, 세부 프로그램을 확정합니다.</p>
            </article>
            <article className="pp-step">
              <p className="pp-step__num">Step 04</p>
              <h3>특별한 문화 경험</h3>
              <p>전문 문화강사와 함께 즐거움과 사회적 가치를 경험해 보세요.</p>
            </article>
          </div>
          <p className="pp-note">
            견적 신청만으로 프로그램 예약이나 결제가 확정되지 않습니다.
          </p>
        </div>
      </section>

      <section className="pp-band" id="pp-section-06" aria-labelledby="pp-section-06-title">
        <div className="pp-wrap">
          <p className="pp-kicker">Section 06 · 자주 묻는 질문</p>
          <h2 id="pp-section-06-title">궁금한 점이 있으신가요?</h2>
          <ProgramFaq items={FAQ_ITEMS} />
        </div>
      </section>

      <section className="pp-cta" aria-labelledby="pp-cta-title">
        <div className="pp-wrap">
          <p className="pp-kicker">Let&apos;s create an impact together</p>
          <h2 id="pp-cta-title">
            함께하는 시간,
            <br />
            더 특별한 가치로.
          </h2>
          <p className="pp-lede">
            기업의 워크숍부터 작은 모임의 특별한 하루까지.
            <br />
            월드라이츠와 함께 새로운 문화 경험을 만들어보세요.
          </p>
          <div className="pp-actions">
            <ProgramApplyButton className="pp-btn pp-btn--solid">
              프로그램 신청
            </ProgramApplyButton>
            <button className="pp-btn" type="button">
              프로그램 문의하기
            </button>
          </div>
        </div>
      </section>
    </main>
    </ProgramApplyProvider>
  );
}
