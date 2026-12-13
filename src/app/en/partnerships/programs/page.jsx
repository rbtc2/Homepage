import Image from 'next/image';
import { PartnershipTrail } from '@/components/partnerships/PartnershipTrail';
import ProgramCard from '@/components/partnerships/ProgramCard';
import ProgramFaq from '@/components/partnerships/ProgramFaq';
import ProgramSectionNav from '@/components/partnerships/ProgramSectionNav';
import ScrollToButton from '@/components/partnerships/ScrollToButton';

const SECTION_NAV = [
  { id: 'pp-section-01', label: 'Our Story' },
  { id: 'pp-section-02', label: 'What sets it apart' },
  { id: 'pp-section-03', label: "Who it's for" },
  { id: 'pp-section-04', label: 'Programs' },
  { id: 'pp-section-05', label: 'How to take part' },
  { id: 'pp-section-06', label: 'FAQ' },
];

const FAQ_ITEMS = [
  {
    question: 'Can a small gathering apply?',
    answer:
      'Yes. Inquiries are welcome from companies, academies, taekwondo studios, clubs, and other groups. Minimum group size and cost can vary by program.',
  },
  {
    question: 'Does the instructor visit in person?',
    answer:
      'Programs are planned as in-person visits by default. Where we can go, and what the space needs, is agreed with a coordinator.',
  },
  {
    question: "Can the session be shaped around participants' ages?",
    answer:
      'Within what each program can support, we can discuss a plan that fits participants’ ages and the purpose of the gathering.',
  },
  {
    question: 'Do we need to prepare materials ourselves?',
    answer: 'World Rights prepares all materials for the experience.',
  },
  {
    question: 'Does requesting a quote confirm a booking?',
    answer:
      'No. After you review the estimate and make a final request, a coordinator will contact you to agree the date and details, and only then is it confirmed.',
  },
  {
    question: 'Can this be used as a corporate social-contribution program?',
    answer:
      'It can sit alongside employee workshops, diversity education, and social-contribution work. Any reporting materials needed can be discussed separately.',
  },
];

export const metadata = {
  title: 'Culture for Impact',
  description:
    'World Rights cultural programs are hands-on experiences led by migrant women who teach as professional instructors. From company workshops to small gatherings, enjoyment and social value meet in one place.',
};

export default function EnPartnershipProgramsPage() {
  return (
    <main className="pp" role="main">
      <ProgramSectionNav items={SECTION_NAV} ariaLabel="Page sections" />
      <section className="pp-hero">
        <div className="pp-wrap">
          <PartnershipTrail
            ariaLabel="Breadcrumb"
            items={[
              { label: 'Partnerships', href: '/en/partnerships/intro' },
              { label: 'Culture for Impact' },
            ]}
          />
          <h1>
            A joyful day for us,
            <br />
            a new chance for someone.
          </h1>
          <p className="pp-lede">
            A cultural experience set apart for the people who take part, and a new path as
            professional instructors for migrant women.
            <br />
            With World Rights, make time that adds both enjoyment and social value.
          </p>
          <div className="pp-actions">
            <ScrollToButton className="pp-btn" targetId="pp-section-04">
              Browse programs
            </ScrollToButton>
            <button className="pp-btn pp-btn--solid" type="button">
              Apply for a program
            </button>
          </div>
        </div>
        <div className="pp-photo pp-photo--wide">
          <Image
            src="/images/programs/hero.webp"
            alt="Prospective instructors at World Rights"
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
              People who pass a culture on,
              <br />
              people who open a new possibility.
            </h2>
            <div className="pp-story">
              <p>
                World Rights supports migrant women so they can grow into professional cultural
                instructors, drawing on the cultural experience and ability they already have.
              </p>
              <p>
                From teaching methods to content planning and practice in the classroom. Instructors
                prepared through a structured course pass on a culture and a story of their own.
              </p>
              <p>
                World Rights cultural programs began so this expertise, and a range of cultural
                experience, could be shared with more people.
              </p>
            </div>
            <a className="pp-textlink" href="/en/projects">
              Learn about the instructor course
              <span aria-hidden="true"> &gt;</span>
            </a>
          </div>
          <div className="pp-photo pp-photo--portrait" role="img" aria-label="Photo placeholder">
            <strong>(Photo)</strong>
            <span>4:5 · a cultural instructor</span>
          </div>
        </div>
      </section>

      <section className="pp-band" id="pp-section-02" aria-labelledby="pp-section-02-title">
        <div className="pp-wrap">
          <p className="pp-kicker">Section 02 · What sets it apart</p>
          <h2 id="pp-section-02-title">
            Enjoyment and social value,
            <br />
            now in one program.
          </h2>
          <p className="pp-lede pp-lede--spaced">
            World Rights cultural programs are hands-on cultural experiences led by migrant women
            who teach as professional instructors. You encounter a culture that is new to you, talk
            with the people beside you, and create social value in the course of an ordinary day.
          </p>
          <div className="pp-rows">
            <article className="pp-row">
              <b>01</b>
              <h3>A cultural experience set apart</h3>
              <p>
                Time to step out of a familiar day and learn, firsthand, from cultures around the
                world.
              </p>
            </article>
            <article className="pp-row">
              <b>02</b>
              <h3>A bond built together</h3>
              <p>
                Making something together and talking along the way becomes communication, exchange,
                and team-building.
              </p>
            </article>
            <article className="pp-row">
              <b>03</b>
              <h3>Diversity and inclusion, lived</h3>
              <p>
                Experiencing cultures different from your own is where cultural diversity and mutual
                respect become tangible.
              </p>
            </article>
            <article className="pp-row">
              <b>04</b>
              <h3>Social contribution that lasts</h3>
              <p>
                Taking part supports migrant women in their work as professional instructors and in
                ongoing economic activity.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="pp-band" id="pp-section-03" aria-labelledby="pp-section-03-title">
        <div className="pp-wrap">
          <p className="pp-kicker">Section 03 · Who it&apos;s for</p>
          <h2 id="pp-section-03-title">
            Wherever people gather,
            <br />
            a cultural experience set apart.
          </h2>
          <p className="pp-lede pp-lede--spaced">
            Size and form do not matter. Anyone who wants meaningful time with the people they
            gather with can do it with World Rights.
          </p>
          <div className="pp-cols">
            <article className="pp-col">
              <h3>Companies and organizations</h3>
              <p>Workshops, team days, and workplace welfare can hold a cultural experience.</p>
            </article>
            <article className="pp-col">
              <h3>Schools and education</h3>
              <p>Classes, after-school time, and vacation courses follow age and purpose.</p>
            </article>
            <article className="pp-col">
              <h3>Public institutions</h3>
              <p>Libraries, welfare centers, and local events open the same day to neighbors.</p>
            </article>
            <article className="pp-col">
              <h3>Small groups and communities</h3>
              <p>Clubs and families are planned around headcount, age, and purpose.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="pp-band" id="pp-section-04" aria-labelledby="pp-section-04-title">
        <div className="pp-wrap">
          <p className="pp-kicker">Section 04 · Program overview</p>
          <h2 id="pp-section-04-title">
            Diverse cultures,
            <br />
            varied experiences.
          </h2>
          <p className="pp-lede pp-lede--spaced">
            Experience cultures from around the world with professional instructors. Programs vary
            by who is taking part, their ages, and the purpose of the gathering.
          </p>
          <div className="pp-progs">
            <ProgramCard href="/en/partnerships/programs/matryoshka">
              <div className="pp-photo pp-prog__photo">
                <Image
                  src="/images/programs/matryoshka.webp"
                  alt="Matryoshka dolls on a table"
                  fill
                  sizes="(max-width: 720px) 100vw, 570px"
                  quality={85}
                  className="pp-prog__img"
                />
              </div>
              <div className="pp-prog__body">
                <p className="pp-prog__cat">Russia · Art &amp; Craft</p>
                <h3>A matryoshka of your own</h3>
                <p className="pp-prog__lede">
                  Russian culture, and a story of your own, held in a small doll.
                </p>
                <span className="pp-prog__status pp-prog__status--open">Open to apply</span>
              </div>
            </ProgramCard>
            <ProgramCard>
              <div className="pp-photo pp-prog__photo" role="img" aria-label="Photo placeholder">
                <strong>Photo</strong>
                <span>Tortilla</span>
                <span className="pp-prog__veil" aria-hidden="true">Coming soon</span>
              </div>
              <div className="pp-prog__body">
                <p className="pp-prog__cat">Food &amp; Cooking</p>
                <h3>Tortillas, made together</h3>
                <p className="pp-prog__lede">A new food culture, cooked and tasted together.</p>
                <span className="pp-prog__status pp-prog__status--soon">Coming soon</span>
              </div>
            </ProgramCard>
            <ProgramCard>
              <div className="pp-photo pp-prog__photo">
                <Image
                  src="/images/programs/madugum.webp"
                  alt="Mongolian morin khuur"
                  fill
                  sizes="(max-width: 720px) 100vw, 570px"
                  quality={85}
                  className="pp-prog__img"
                />
                <span className="pp-prog__veil" aria-hidden="true">Coming soon</span>
              </div>
              <div className="pp-prog__body">
                <p className="pp-prog__cat">Mongolia · Music &amp; Culture</p>
                <h3>A story from the steppe</h3>
                <p className="pp-prog__lede">
                  Steppe culture, met through the morin khuur, Mongolia&apos;s traditional horsehead
                  fiddle.
                </p>
                <span className="pp-prog__status pp-prog__status--soon">Coming soon</span>
              </div>
            </ProgramCard>
            <ProgramCard>
              <div className="pp-photo pp-prog__photo" role="img" aria-label="Photo placeholder">
                <strong>Photo</strong>
                <span>Water puppetry</span>
                <span className="pp-prog__veil" aria-hidden="true">Coming soon</span>
              </div>
              <div className="pp-prog__body">
                <p className="pp-prog__cat">Vietnam · Culture &amp; Art</p>
                <h3>A story unfolding on water</h3>
                <p className="pp-prog__lede">
                  Vietnamese culture and art, met through traditional water puppetry.
                </p>
                <span className="pp-prog__status pp-prog__status--soon">Coming soon</span>
              </div>
            </ProgramCard>
          </div>
        </div>
      </section>

      <section className="pp-band" id="pp-section-05" aria-labelledby="pp-section-05-title">
        <div className="pp-wrap">
          <p className="pp-kicker">Section 05 · How to take part</p>
          <h2 id="pp-section-05-title">
            A special experience,
            <br />
            easy to begin.
          </h2>
          <p className="pp-lede pp-lede--spaced">
            From company workshops to special activities for a small gathering. Choose a program
            that fits how many people are coming and why you are meeting. World Rights stays with
            you from preparation through the day itself.
          </p>
          <div className="pp-steps">
            <article className="pp-step">
              <p className="pp-step__num">Step 01</p>
              <h3>Choose a program</h3>
              <p>Choose the cultural program you want to experience together.</p>
            </article>
            <article className="pp-step">
              <p className="pp-step__num">Step 02</p>
              <h3>Request a tailored quote</h3>
              <p>Enter how many people are coming and your preferred conditions, then receive an estimate.</p>
            </article>
            <article className="pp-step">
              <p className="pp-step__num">Step 03</p>
              <h3>Confirm the details</h3>
              <p>Confirm the date, place, and program details with a World Rights coordinator.</p>
            </article>
            <article className="pp-step">
              <p className="pp-step__num">Step 04</p>
              <h3>A cultural experience set apart</h3>
              <p>Experience enjoyment and social value with a professional instructor.</p>
            </article>
          </div>
          <p className="pp-note">Requesting a quote does not confirm a booking or a payment.</p>
        </div>
      </section>

      <section className="pp-band" id="pp-section-06" aria-labelledby="pp-section-06-title">
        <div className="pp-wrap">
          <p className="pp-kicker">Section 06 · Frequently asked questions</p>
          <h2 id="pp-section-06-title">Have a question?</h2>
          <ProgramFaq items={FAQ_ITEMS} />
        </div>
      </section>

      <section className="pp-cta" aria-labelledby="pp-cta-title">
        <div className="pp-wrap">
          <p className="pp-kicker">Let&apos;s create an impact together</p>
          <h2 id="pp-cta-title">
            Time together,
            <br />
            made more meaningful.
          </h2>
          <p className="pp-lede">
            From a company workshop to a special day for a small gathering.
            <br />
            Make a new cultural experience with World Rights.
          </p>
          <div className="pp-actions">
            <button className="pp-btn pp-btn--solid" type="button">
              Get a tailored quote
            </button>
            <button className="pp-btn" type="button">
              Inquire about a program
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
