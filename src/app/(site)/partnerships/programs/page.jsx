import Image from 'next/image';
import PageHeader from '@/components/PageHeader';
import { partnershipHeader } from '@/lib/page-header';
import ProgramShowcase from '@/components/partnerships/ProgramShowcase';
import ProgramFaq from '@/components/partnerships/ProgramFaq';
import { SectionNav } from '@/components/partnerships/program-detail/SectionNav';
import { ProgramApplyButton, ProgramApplyProvider } from '@/components/partnerships/ProgramApply';
import { ProgramInquiryButton, ProgramInquiryProvider } from '@/components/partnerships/ProgramInquiry';
import ScrollToButton from '@/components/partnerships/ScrollToButton';

const SECTION_NAV = [
  { id: 'pp-section-01', label: '소개' },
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
      '네. 기업과 기관뿐만 아니라, 학원, 동호회, 가족 모임 등 소규모 모임도 신청할 수 있습니다. 최소 운영 인원 및 비용은 프로그램에 따라 달라질 수 있습니다.',
  },
  {
    question: '강사님이 직접 방문하시나요?',
    answer:
      '네. 문화강사가 신청자가 마련한 장소로 직접 방문하는 방식으로 진행합니다. 방문 가능 지역과 프로그램 운영에 필요한 공간 및 시설 조건은 담당자와 사전에 협의합니다.',
  },
  {
    question: '프로그램을 진행하려면 어떤 공간이 필요한가요?',
    answer:
      '참여 인원과 프로그램의 특성에 따라 필요한 공간과 시설이 다릅니다. 일반적인 체험 프로그램은 테이블과 의자가 마련된 공간에서 진행할 수 있으며, 요리 등 일부 프로그램은 별도의 시설이나 장비가 필요할 수 있습니다. 자세한 준비사항은 사전에 안내해 드립니다.',
  },
  {
    question: '참여자의 연령에 맞게 수업을 구성할 수 있나요?',
    answer:
      '프로그램별 운영 가능 범위 내에서 참여자의 연령과 활동 목적에 맞는 구성을 협의할 수 있습니다.',
  },
  {
    question: '프로그램 진행 시간은 얼마나 되나요?',
    answer:
      '프로그램별로 권장 운영 시간이 다르며, 참여 인원과 활동 내용에 따라 달라질 수 있습니다. 프로그램 상세 페이지에서 기본 운영 시간을 확인하실 수 있으며, 필요한 경우 담당자와 협의할 수 있습니다.',
  },
  {
    question: '프로그램 비용은 어떻게 결정되나요?',
    answer:
      '프로그램의 종류, 참여 인원, 운영 시간, 장소 등 운영 조건에 따라 비용이 달라집니다. 예상 견적을 통해 대략적인 비용을 확인하실 수 있으며, 최종 비용은 담당자와 세부사항을 협의한 후 확정됩니다.',
  },
  {
    question: '체험 재료는 별도로 준비해야 하나요?',
    answer:
      '프로그램 진행에 필요한 기본 체험 재료는 월드라이츠에서 준비합니다. 별도로 준비해야 하는 물품이나 시설이 있는 경우 사전에 안내해 드립니다.',
  },
  {
    question: '프로그램은 얼마나 미리 신청해야 하나요?',
    answer:
      '문화강사의 일정 확인과 재료 준비 등을 위해 희망 일정 일주일 전까지 여유 있게 신청해 주시기 바랍니다. 신청 시점과 프로그램에 따라 운영 가능 여부가 달라질 수 있습니다.',
  },
  {
    question: '견적을 신청하면 예약이 확정되나요?',
    answer:
      '아닙니다. 예상 견적을 확인한 후 프로그램을 신청해 주시면 담당자가 개별적으로 연락드립니다. 일정, 장소, 비용 등 세부 운영 내용을 협의한 후 예약이 확정됩니다.',
  },
  {
    question: '기업의 사회공헌 프로그램으로도 활용할 수 있나요?',
    answer:
      '기업의 임직원 워크숍, 다양성 교육 및 사회공헌 활동과 연계할 수 있으며, 필요한 결과보고 자료는 별도로 협의할 수 있습니다.',
  },
];

const PROGRAMS = [
  {
    id: 'matryoshka',
    href: '/partnerships/programs/matryoshka',
    category: 'Russia · Arts & Craft',
    title: '마트료시카의 세계로 떠나는 여행',
    lede: '작은 인형에 담아보는 러시아의 문화와 나만의 이야기.',
    status: 'open',
    statusLabel: '신청 가능',
    image: { src: '/images/programs/matryoshka.webp', alt: '테이블 위 마트료시카' },
  },
  {
    id: 'tortilla',
    category: 'Costa Rica · Food & Cooking',
    title: '함께 만드는 또띠야',
    lede: '함께 만들고 맛보며 경험하는 새로운 식문화.',
    status: 'soon',
    statusLabel: '준비 중',
    image: { src: '/images/programs/tortilla.webp', alt: '함께 만드는 코스타리카 또띠야' },
  },
  {
    id: 'madugum',
    category: 'Mongolia · Music & Culture',
    title: '초원에서 온 이야기',
    lede: '몽골의 전통 악기 마두금으로 만나는 초원의 문화.',
    status: 'soon',
    statusLabel: '준비 중',
    image: { src: '/images/programs/madugum.webp', alt: '몽골 전통 악기 마두금' },
  },
  {
    id: 'water-puppet',
    category: 'Vietnam · Culture & Art',
    title: '물 위에 펼쳐지는 이야기',
    lede: '베트남 전통 수중 인형극으로 만나는 문화와 예술.',
    status: 'soon',
    statusLabel: '준비 중',
    placeholder: '수중 인형극',
  },
  {
    id: 'watermelon',
    category: 'China · Food & Culture',
    title: '중국 하남성 수박장 이야기',
    lede: '한여름 하남에서 수박으로 담가먹던 된장, 달콤하고 짭짤한 그 맛을 같이 만들어요.',
    status: 'soon',
    statusLabel: '준비 중',
    image: { src: '/images/programs/watermelon.webp', alt: '수박으로 담근 하남 된장' },
  },
  {
    id: 'felt-fox',
    category: 'Mongolia · Arts & Craft',
    title: '몽골 여우 펠트 인형',
    lede: '양털을 다듬어 만드는 작은 여우로 만나는 몽골의 손맛.',
    status: 'soon',
    statusLabel: '준비 중',
    image: { src: '/images/programs/felt-fox.webp', alt: '몽골 여우 펠트 인형' },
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
    <ProgramInquiryProvider locale="ko">
    <main className="pp pp-programs" role="main">
      <PageHeader {...partnershipHeader('ko', 'programs')} />
      <section className="pp-hero">
        <div className="pp-wrap">
          <h1>
            우리의 즐거운 하루가,
            <br />
            누군가의 새로운 기회로.
          </h1>
          <p className="pp-lede">
            함께하는 사람들에게는 특별한 문화 경험을, 이주여성에게는 전문 강사로서 활동할 수 있는 기회를.
            <br />
            월드라이츠와 함께 즐거움에 사회적 가치를 더하는 특별한 시간을 만들어 보세요.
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
      </section>
      <SectionNav items={SECTION_NAV} label="페이지 목차" />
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

      <section className="pp-band" id="pp-section-01" aria-labelledby="pp-section-01-title">
        <div className="pp-wrap pp-split">
          <div>
            <p className="pp-kicker">Section 01 · 소개</p>
            <h2 id="pp-section-01-title">
              문화를 전하는 사람,
              <br />
              새로운 가능성을 만드는 사람.
            </h2>
            <div className="pp-story">
              <p>
                월드라이츠는 이주여성이 자신의 문화적 경험과 역량을 바탕으로 전문 문화강사로
                성장할 수 있도록 지원합니다.
              </p>
              <p>
                문화강사들은 체계적인 교육과정을 통해 자신만의 문화체험 콘텐츠를 개발하고,
                각자의 문화와 이야기를 전합니다.
              </p>
              <p>
                월드라이츠의 문화 프로그램은 이러한 전문성과 다양한 문화적 경험을 더 많은 사람과
                나누기 위해 시작되었습니다.
              </p>
            </div>
            <a className="pp-textlink" href="/projects">
              문화강사 양성과정 알아보기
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
            월드라이츠는 이주여성 전문 문화강사와 함께하는 참여형 문화체험 프로그램을 제공합니다.
            새로운 문화를 경험하고, 함께하는 사람들과 소통하며, 일상 속에서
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
              <p>함께 만들고 이야기를 나누는 과정에서 자연스럽게 소통하고 서로에 대한 이해와 유대감을 높입니다.</p>
            </article>
            <article className="pp-row">
              <b>03</b>
              <h3>일상 속 다양성과 포용</h3>
              <p>서로 다른 문화를 직접 경험하며 문화적 다양성과 상호 존중의 가치를 발견합니다.</p>
            </article>
            <article className="pp-row">
              <b>04</b>
              <h3>참여로 만드는 사회적 가치</h3>
              <p>
                프로그램 참여를 통해 이주여성의 전문 강사 활동과 경제적 자립 기반 마련에
                동참할 수 있습니다.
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
            모임의 규모나 형태에 관계없이, 새로운 문화 경험을 통해 의미 있는 시간을 만들고 싶은 누구나
            월드라이츠와 함께할 수 있습니다.
          </p>
          <div className="pp-cols">
            <article className="pp-col">
              <h3>기업 및 단체</h3>
              <p>임직원 워크숍, 팀빌딩, 사내 복지 프로그램에 특별한 문화 경험을 더합니다.</p>
            </article>
            <article className="pp-col">
              <h3>학교 및 교육기관</h3>
              <p>정규 수업, 방과 후 활동, 방학 특강 등 참여자의 연령과 교육 목적에 맞는 프로그램을 구성합니다.</p>
            </article>
            <article className="pp-col">
              <h3>공공기관 및 지역사회</h3>
              <p>복지관, 도서관, 지역 행사 등에서 지역주민이 함께 즐길 수 있는 문화체험 프로그램을 제공합니다.</p>
            </article>
            <article className="pp-col">
              <h3>소규모 모임 및 커뮤니티</h3>
              <p>동호회, 가족, 친목 모임 등 소규모 모임에도 참여 인원과 목적에 맞는 문화체험 프로그램을 제안합니다.</p>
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
            세계 곳곳의 문화를 전문 문화강사와 함께 경험해 보세요. 참여자의 연령과 관심사,
            모임의 목적에 맞는 다양한 문화체험 프로그램을 만나보실 수 있습니다.
          </p>
          <ProgramShowcase
            programs={PROGRAMS}
            labels={{
              list: '프로그램 목록',
              detail: '프로그램 자세히 보기',
              photo: '사진',
            }}
          />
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
            기업 워크숍부터 소규모 모임까지, 참여 인원과 목적에 맞는 프로그램을 선택해 주세요.
            월드라이츠가 프로그램 준비부터 운영까지 함께합니다.
          </p>
          <div className="pp-steps">
            <article className="pp-step">
              <p className="pp-step__num">Step 01</p>
              <h3>프로그램 선택</h3>
              <p>함께 경험하고 싶은 문화 프로그램을 선택해 주세요.</p>
            </article>
            <article className="pp-step">
              <p className="pp-step__num">Step 02</p>
              <h3>예상 견적 확인</h3>
              <p>참여 인원과 희망 조건을 입력하고 예상 비용을 확인해 보세요.</p>
            </article>
            <article className="pp-step">
              <p className="pp-step__num">Step 03</p>
              <h3>신청 및 세부사항 협의</h3>
              <p>프로그램 신청 후 담당자와 일정, 장소, 비용 및 세부 운영 내용을 협의합니다.</p>
            </article>
            <article className="pp-step">
              <p className="pp-step__num">Step 04</p>
              <h3>특별한 문화 경험</h3>
              <p>전문 문화강사와 함께 즐거움과 사회적 가치를 경험해 보세요.</p>
            </article>
          </div>
          <p className="pp-note">
            예상 견적 확인 및 프로그램 신청만으로 예약이나 결제가 확정되지 않습니다.
          </p>
        </div>
      </section>

      <section className="pp-band" id="pp-section-06" aria-labelledby="pp-section-06-title">
        <div className="pp-wrap">
          <p className="pp-kicker">Section 06 · 자주 묻는 질문</p>
          <h2 id="pp-section-06-title">궁금한 점이 있으신가요?</h2>
          <ProgramFaq
            items={FAQ_ITEMS.map(({ question, answer }) => ({
              question,
              answer: answer.replace(/(?<!^네|^아닙니다)\. /g, '.\n'),
            }))}
          />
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
            <ProgramInquiryButton className="pp-btn">
              프로그램 문의하기
            </ProgramInquiryButton>
          </div>
        </div>
      </section>
    </main>
    </ProgramInquiryProvider>
    </ProgramApplyProvider>
  );
}
