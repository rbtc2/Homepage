import Image from 'next/image';
import PageHeader from '@/components/PageHeader';
import { CollaborateButton, CollaborationProvider } from '@/components/partnerships/CollaborationProposal';
import { partnershipHeader } from '@/lib/page-header';

export const metadata = {
  title: '소개 | 국제인권연대 월드라이츠(WORLD RIGHTS)',
  description:
    '월드라이츠는 기업, 기관, 그리고 다양한 사회 구성원과 함께 인권의 가치를 일상 속에서 실현합니다.',
};

export default function PartnershipsIntroPage() {
  return (
    <main className="pi" role="main">
      <PageHeader {...partnershipHeader('ko', 'intro')} />
      <section className="pi-hero pi-wrap">
        <div className="pi-hero__copy">
          <div className="pi-hero__lead">
            <h1>
              더 나은 세상을 만드는
              <br />
              더 좋은 파트너십.
            </h1>
            <p className="pi-lede">
              월드라이츠는 기업, 기관, 그리고 다양한 사회 구성원과 함께 인권의 가치를 일상 속에서
              실현합니다.
            </p>
          </div>
        </div>
        <div className="pi-photo pi-photo--img">
          <Image
            src="/images/partnerships/intro/01.webp"
            alt="워크숍에서 자기소개를 나누는 사람들"
            fill
            priority
            sizes="(max-width: 860px) min(420px, calc(100vw - 40px)), 497px"
            quality={85}
            className="pi-photo__img"
          />
        </div>
      </section>

      <section className="pi-approach" aria-labelledby="pi-approach-title">
        <div className="pi-wrap pi-approach__grid">
          <div>
            <p className="pi-kicker">Our Approach</p>
            <h2 id="pi-approach-title">
              서로의 가능성을 연결해,
              <br />
              새로운 기회를 만듭니다.
            </h2>
            <p className="pi-lede">
              월드라이츠는 기업과 기관, 다양한 사회 구성원과 함께 교육, 문화, 인권을 기반으로 한
              협력 사업을 기획합니다.<br className="pi-pc-br" />{' '}
              각 파트너가 가진 강점과 월드라이츠의 사업 경험을 연결해
              사회적 가치를 실현하고, 더 많은 사람이 자신의 가능성을 펼칠 수 있는 기회를
              만들어갑니다.
            </p>
          </div>
          <div className="pi-photo pi-photo--img">
            <Image
              src="/images/partnerships/intro/02.webp"
              alt="회의 테이블에 앉아 함께 이야기하는 사람들"
              fill
              sizes="(max-width: 860px) calc(100vw - 40px), 503px"
              quality={85}
              className="pi-photo__img"
            />
          </div>
        </div>
      </section>

      <CollaborationProvider locale="ko">
      <section className="pi-programs" aria-labelledby="pi-programs-title">
        <div className="pi-wrap">
          <div className="pi-programs__head">
            <p className="pi-kicker">Partnership Programs</p>
            <p className="pi-programs__title" id="pi-programs-title">
              함께할 수 있는 프로그램
            </p>
          </div>

          <article className="pi-program">
            <div className="pi-photo pi-photo--img">
              <Image
                src="/images/partnerships/intro/03.webp"
                alt="문화 워크숍에서 마트료시카를 색칠하는 사람들"
                fill
                sizes="(max-width: 860px) calc(100vw - 40px), 395px"
                quality={85}
                className="pi-photo__img"
              />
            </div>
            <div>
              <p className="pi-index">01 - CULTURE FOR IMPACT</p>
              <h3>
                문화를 경험하고,
                <br />
                가능성을 연결하다.
              </h3>
              <p>
                전문 문화강사와 함께하는 기업·기관 맞춤형 문화 워크숍.<br className="pi-pc-br" />{' '}
                즐거운 경험을 통해 이주여성의 전문적인 사회참여와 경제활동 기회를 만들어갑니다.
              </p>
              <a className="pi-link" href="/partnerships/programs">
                프로그램 알아보기
              </a>
            </div>
          </article>

          <div className="pi-close">
            <div>
              <p className="pi-kicker">Work With Us</p>
              <h2>
                더 큰 변화는
                <br />
                함께할 때 시작됩니다.
              </h2>
            </div>
            <div>
              <p className="pi-close__note">
                월드라이츠는 새로운 가능성을 발견하고 사회적 변화를 만들어갈 개인, 기업, 기관 및
                단체와의 협력을 기다립니다.
              </p>
              <CollaborateButton>월드라이츠와 협업하기</CollaborateButton>
            </div>
          </div>
        </div>
      </section>
      </CollaborationProvider>
    </main>
  );
}
