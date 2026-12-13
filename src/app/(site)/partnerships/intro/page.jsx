import Image from 'next/image';
import PageHeader from '@/components/PageHeader';
import { partnershipHeader } from '@/lib/page-header';

export const metadata = {
  title: '소개 | 국제인권연대 월드라이츠(WORLD RIGHTS)',
  description:
    '월드라이츠는 기업, 기관, 그리고 다양한 사회 구성원과 함께 인권의 가치를 일상 속에서 실현합니다.',
};

export default function PartnershipsIntroPage() {
  return (
    <main className="pi" role="main">
      <section className="pi-hero pi-wrap">
        <div className="pi-hero__copy">
          <PageHeader {...partnershipHeader('ko', 'intro')} />
          <div>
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
        <div className="pi-photo" role="img" aria-label="사진 자리">
          <strong>(사진)</strong>
          <span>4:5 · 세로. 사람 또는 워크숍</span>
        </div>
      </section>

      <section className="pi-approach" aria-labelledby="pi-approach-title">
        <div className="pi-wrap pi-approach__grid">
          <div>
            <p className="pi-kicker">Our Approach</p>
            <h2 id="pi-approach-title">
              함께할 때,
              <br />
              변화는 더 커집니다.
            </h2>
            <p className="pi-lede">
              기업과 기관이 가진 역량, 자원, 아이디어를 월드라이츠의 전문성과 연결합니다. 일회성
              지원을 넘어 지속 가능한 사회적 변화를 함께 만들어갑니다.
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

      <section className="pi-programs" aria-labelledby="pi-programs-title">
        <div className="pi-wrap">
          <div className="pi-programs__head">
            <p className="pi-kicker">Partnership Programs</p>
            <p className="pi-programs__title" id="pi-programs-title">
              함께할 수 있는 프로그램
            </p>
          </div>

          <article className="pi-program">
            <div className="pi-photo" role="img" aria-label="사진 자리">
              <strong>(사진)</strong>
              <span>4:5 · 문화 워크숍</span>
            </div>
            <div>
              <p className="pi-index">01 - CULTURE FOR IMPACT</p>
              <h3>
                문화를 경험하고,
                <br />
                가능성을 연결하다.
              </h3>
              <p>
                전문 문화강사와 함께하는 기업·기관 맞춤형 문화 워크숍. 즐거운 경험을 통해 이주여성의
                전문적인 사회참여와 경제활동 기회를 만들어갑니다.
              </p>
              <a className="pi-link" href="/partnerships/programs">
                프로그램 알아보기
              </a>
            </div>
          </article>

          <article className="pi-program pi-program--open">
            <p className="pi-num" aria-hidden="true">
              02
            </p>
            <div>
              <p className="pi-index">02 — Open Partnership</p>
              <h3>새로운 협업의 가능성</h3>
              <p>
                기업 사회공헌, 공동 캠페인, 교육, 콘텐츠 제작 등 월드라이츠와 함께 새로운 변화를
                기획해 보세요.
              </p>
              <button className="pi-btn" type="button">
                협업 제안하기
              </button>
            </div>
          </article>

          <div className="pi-close">
            <p className="pi-kicker">Let&apos;s Work Together</p>
            <h2>
              당신의 아이디어가
              <br />
              새로운 변화의 시작이 됩니다.
            </h2>
            <button className="pi-btn" type="button">
              월드라이츠와 협업하기
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
