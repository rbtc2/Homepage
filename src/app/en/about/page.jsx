import { AboutColors, AboutMark } from '@/components/about/AboutPreview';

export const metadata = {
  title: 'About',
  description:
    'World Rights goes first where the language of rights has yet to reach.',
};

const VISIONS = [
  {
    id: 'possibility',
    title: 'Possibility',
    description: 'Everyday life where difference becomes possibility',
  },
  {
    id: 'agency',
    title: 'Self-Determination',
    description: 'A society where everyone is the author of their own life',
  },
  {
    id: 'rights',
    title: 'Common sense',
    description: 'A society where human rights are common sense',
  },
];

const VALUES = [
  {
    id: 'solidarity',
    title: 'Solidarity',
    description: 'We create and share the language of rights together.',
  },
  {
    id: 'agency',
    title: 'Agency',
    description: 'Everyone has the power to shape their own life.',
  },
  {
    id: 'inclusion',
    title: 'Inclusion',
    description: 'Difference is not something to fix; it is a way to live together.',
  },
  {
    id: 'pioneer',
    title: 'Pioneering',
    description: 'We go first where rights have yet to reach.',
  },
];

const CI_PARAGRAPHS = [
  'The WORLD RIGHTS logo brings the W and R together in a single, flowing form inspired by the movement of a wave.',
  'The seamless connection between the two letters represents our commitment to carrying the language of rights to places it has yet to reach. Like ripples spreading outward, the work of WORLD RIGHTS seeks to create positive change that extends across communities and beyond.',
];

const BRAND_COLORS = [
  {
    id: 'vivid',
    name: 'Vivid Blue',
    hex: '#0071ce',
    className: 'ao-colors__panel ao-colors__panel--blue',
    detail:
      'Vivid Blue represents the dignity and hope of the people at the heart of our work, as well as the dynamic change WORLD RIGHTS strives to create. Its clear, vibrant tone reflects our sincere commitment to building a better world.',
  },
  {
    id: 'navy',
    name: 'Deep Navy',
    hex: '#001c65',
    className: 'ao-colors__panel ao-colors__panel--navy',
    detail:
      'Deep Navy represents unwavering conviction, professionalism, and trust. Its deep, grounded tone symbolizes WORLD RIGHTS’ steadfast commitment to upholding the values of human rights.',
  },
];

export default function EnAboutPage() {
  return (
    <main className="ao ao-b ao-en" role="main">
      <div className="page-header">
        <div className="page-header__inner">
          <p className="page-header__label">About</p>
          <h1 className="page-header__title">About</h1>
        </div>
      </div>
      <div className="ao-b-stage">
        <section className="ao-b-panel" aria-labelledby="ao-b-slogan">
          <div className="ao-b-sticky">
            <p className="ao-b-slogan" id="ao-b-slogan" lang="en" translate="no">
              Beyond
              <br />
              Labels
            </p>
            <p className="ao-b-mission">
              World Rights goes first
              <br />
              where the language of rights
              <br />
              has yet to reach.
            </p>
          </div>
        </section>

        <div className="ao-b-read">
          <section aria-labelledby="ao-b-vision">
            <h2 id="ao-b-vision">Vision</h2>
            <ol className="ao-b-lines">
              {VISIONS.map((item) => (
                <li key={item.id}>
                  <p className="ao-b-lines__en">{item.title}</p>
                  <p className="ao-b-lines__ko">{item.description}</p>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="ao-b-values">
            <h2 id="ao-b-values">Core values</h2>
            <ul className="ao-b-values">
              {VALUES.map((item) => (
                <li key={item.id}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <section className="ao-b-mark" aria-label="Logo">
        <div className="ao-wrap">
          <div className="ao-identity">
            <AboutMark alt="WORLD RIGHTS CI logo" paragraphs={CI_PARAGRAPHS} />
            <AboutColors label="Brand colors" colors={BRAND_COLORS} />
          </div>
        </div>
      </section>
    </main>
  );
}
