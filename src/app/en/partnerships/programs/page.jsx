export const metadata = {
  title: 'Programs',
  description:
    'World Rights cultural programs are hands-on experiences led by migrant women who teach as professional instructors. From company workshops to small gatherings, enjoyment and social value meet in one place.',
};

export default function EnPartnershipProgramsPage() {
  return (
    <main className="pp" role="main">
      <section className="pp-hero">
        <div className="pp-wrap">
          <p className="pp-kicker">Culture for Impact</p>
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
            <button className="pp-btn" type="button">
              Browse programs
            </button>
            <button className="pp-btn pp-btn--solid" type="button">
              Apply for a program
            </button>
          </div>
        </div>
        <div className="pp-photo pp-photo--wide" role="img" aria-label="Photo placeholder">
          <strong>(Photo)</strong>
          <span>16:9 · a group gathered around one table</span>
        </div>
      </section>

      <section className="pp-band" aria-labelledby="pp-section-01">
        <div className="pp-wrap pp-split">
          <div>
            <p className="pp-kicker">Section 01 · Culture for Impact</p>
            <h2 id="pp-section-01">
              A joyful day for us,
              <br />
              a new chance for someone.
            </h2>
            <p className="pp-lede pp-lede--spaced">
              A cultural experience set apart for employees, and a new path as professional
              instructors for migrant women. Build a meaningful workshop with World Rights.
            </p>
          </div>
          <div className="pp-photo pp-photo--portrait" role="img" aria-label="Photo placeholder">
            <strong>(Photo)</strong>
            <span>4:5 · an instructor and participants</span>
          </div>
        </div>
      </section>

      <section className="pp-band" aria-labelledby="pp-section-02">
        <div className="pp-wrap">
          <p className="pp-kicker">Section 02 · What sets it apart</p>
          <h2 id="pp-section-02">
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

      <section className="pp-band" aria-labelledby="pp-section-03">
        <div className="pp-wrap">
          <p className="pp-kicker">Section 03 · Who it&apos;s for</p>
          <h2 id="pp-section-03">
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
              <p>Employee workshops, team-building, workplace welfare, ESG and CSR programs</p>
            </article>
            <article className="pp-col">
              <h3>Schools and education</h3>
              <p>
                World-culture education, after-school activities, special classes at academies and
                taekwondo studios, vacation courses
              </p>
            </article>
            <article className="pp-col">
              <h3>Public institutions and communities</h3>
              <p>
                Welfare centers, libraries, community centers, culture centers, local festivals and
                cultural events
              </p>
            </article>
            <article className="pp-col">
              <h3>Small groups and communities</h3>
              <p>Clubs, workplace groups, family gatherings, friendly meetups, community activities</p>
            </article>
          </div>
          <div className="pp-close">
            <h2>Small gatherings are welcome.</h2>
            <p className="pp-lede">
              We plan the program with you, around how many people are coming, their ages, and why
              you are gathering.
            </p>
          </div>
        </div>
      </section>

      <section className="pp-band" aria-labelledby="pp-section-04">
        <div className="pp-wrap">
          <p className="pp-kicker">Section 04 · Program overview</p>
          <h2 id="pp-section-04">
            Diverse cultures,
            <br />
            varied experiences.
          </h2>
        </div>
      </section>
    </main>
  );
}
