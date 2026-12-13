import Image from 'next/image';
import PageHeader from '@/components/PageHeader';
import { partnershipHeader } from '@/lib/page-header';

export const metadata = {
  title: 'About',
  description:
    'World Rights works with companies, institutions, and communities to bring human rights into everyday life.',
};

export default function EnPartnershipsIntroPage() {
  return (
    <main className="pi" role="main">
      <section className="pi-hero pi-wrap">
        <div className="pi-hero__copy">
          <PageHeader {...partnershipHeader('en', 'intro')} />
          <div>
            <h1>
              A better partnership
              <br />
              for a better world.
            </h1>
            <p className="pi-lede">
              World Rights works with companies, institutions, and communities to bring human rights
              into everyday life.
            </p>
          </div>
        </div>
        <div className="pi-photo" role="img" aria-label="Photo placeholder">
          <strong>(Photo)</strong>
          <span>4:5 · portrait, people or a workshop</span>
        </div>
      </section>

      <section className="pi-approach" aria-labelledby="pi-approach-title">
        <div className="pi-wrap pi-approach__grid">
          <div>
            <p className="pi-kicker">Our Approach</p>
            <h2 id="pi-approach-title">
              Change grows
              <br />
              when we work together.
            </h2>
            <p className="pi-lede">
              We connect the capabilities, resources, and ideas of companies and institutions with
              World Rights&apos; expertise. Beyond one-off support, we build lasting social change
              together.
            </p>
          </div>
          <div className="pi-photo pi-photo--img">
            <Image
              src="/images/partnerships/intro/02.webp"
              alt="People sitting around a meeting table in discussion"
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
              Programs to build together
            </p>
          </div>

          <article className="pi-program">
            <div className="pi-photo" role="img" aria-label="Photo placeholder">
              <strong>(Photo)</strong>
              <span>4:5 · cultural workshop</span>
            </div>
            <div>
              <p className="pi-index">01 - CULTURE FOR IMPACT</p>
              <h3>
                Experience culture,
                <br />
                and connect possibility.
              </h3>
              <p>
                A tailored cultural workshop for companies and institutions, led by professional
                cultural instructors. A joyful experience that opens professional participation and
                economic opportunities for migrant women.
              </p>
              <a className="pi-link" href="/en/partnerships/programs">
                View the program
              </a>
            </div>
          </article>

          <article className="pi-program pi-program--open">
            <p className="pi-num" aria-hidden="true">
              02
            </p>
            <div>
              <p className="pi-index">02 — Open Partnership</p>
              <h3>New possibilities for collaboration</h3>
              <p>
                Corporate social contribution, joint campaigns, education, content — plan a new
                change with World Rights.
              </p>
              <button className="pi-btn" type="button">
                Propose a collaboration
              </button>
            </div>
          </article>

          <div className="pi-close">
            <p className="pi-kicker">Let&apos;s Work Together</p>
            <h2>
              Your idea
              <br />
              is where a new change begins.
            </h2>
            <button className="pi-btn" type="button">
              Collaborate with World Rights
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
