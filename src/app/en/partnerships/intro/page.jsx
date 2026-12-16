import Image from 'next/image';
import PageHeader from '@/components/PageHeader';
import { CollaborateButton, CollaborationProvider } from '@/components/partnerships/CollaborationProposal';
import { partnershipHeader } from '@/lib/page-header';

export const metadata = {
  title: 'About',
  description:
    'World Rights works with companies, institutions, and communities to bring human rights into everyday life.',
};

export default function EnPartnershipsIntroPage() {
  return (
    <main className="pi" role="main">
      <PageHeader {...partnershipHeader('en', 'intro')} />
      <section className="pi-hero pi-wrap">
        <div className="pi-hero__copy">
          <div className="pi-hero__lead">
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
        <div className="pi-photo pi-photo--img">
          <Image
            src="/images/partnerships/intro/01.webp"
            alt="People sharing introductions in a workshop"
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
              We connect possibilities
              <br />
              and create new opportunities.
            </h2>
            <p className="pi-lede">
              World Rights plans collaborative programs in education, culture, and human rights
              with companies, institutions, and communities.<br className="pi-pc-br" />{' '}
              We connect each partner&apos;s strengths with World Rights&apos; program experience
              to realize social value, and to create opportunities for more people to pursue their
              own possibilities.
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

      <CollaborationProvider locale="en">
      <section className="pi-programs" aria-labelledby="pi-programs-title">
        <div className="pi-wrap">
          <div className="pi-programs__head">
            <p className="pi-kicker">Partnership Programs</p>
            <p className="pi-programs__title" id="pi-programs-title">
              Programs to build together
            </p>
          </div>

          <article className="pi-program">
            <div className="pi-photo pi-photo--img">
              <Image
                src="/images/partnerships/intro/03.webp"
                alt="People painting matryoshka dolls at a cultural workshop"
                fill
                sizes="(max-width: 860px) calc(100vw - 40px), 395px"
                quality={85}
                className="pi-photo__img"
              />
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
                cultural instructors.<br className="pi-pc-br" />{' '}
                A joyful experience that opens professional participation and economic opportunities
                for migrant women.
              </p>
              <a className="pi-link" href="/en/partnerships/programs">
                View the program
              </a>
            </div>
          </article>

          <div className="pi-close">
            <div>
              <p className="pi-kicker">Work With Us</p>
              <h2>
                Greater change
                <br />
                begins when we work together.
              </h2>
            </div>
            <div>
              <p className="pi-close__note">
                World Rights welcomes individuals, companies, institutions, and organizations ready
                to discover new possibilities and create social change.
              </p>
              <CollaborateButton>Collaborate with World Rights</CollaborateButton>
            </div>
          </div>
        </div>
      </section>
      </CollaborationProvider>
    </main>
  );
}
