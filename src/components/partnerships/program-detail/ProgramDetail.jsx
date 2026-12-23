import Image from 'next/image';

import PageHeader from '@/components/PageHeader';
import { partnershipHeader } from '@/lib/page-header';
import { ApplyButton } from '@/components/partnerships/program-detail/ApplyButton';
import { detailCopy } from '@/components/partnerships/program-detail/content';
import { Lines } from '@/components/partnerships/program-detail/Lines';
import { Schedule } from '@/components/partnerships/program-detail/Schedule';
import { SectionNav } from '@/components/partnerships/program-detail/SectionNav';
import { ShareLink } from '@/components/partnerships/program-detail/ShareLink';

function fileMark(name, fallback) {
  const match = String(name ?? '').match(/\.([a-z0-9]{1,5})$/i);
  return match ? match[1].toUpperCase() : fallback;
}

export function ProgramDetail({ locale, documents }) {
  const copy = detailCopy(locale);
  const resourceFiles = [documents?.brochure ?? null, documents?.plan ?? null];

  return (
    <main className="pd">
      <div className="pd-wrap">
        <PageHeader
          {...partnershipHeader(locale, 'detail', copy.trail[copy.trail.length - 1].label)}
        />

        <header className="pd-hero">
          <div className="pd-hero__copy">
            <p className="pd-tag">{copy.tag}</p>
            <h1>
              {copy.titleLines.map((line, index) => (
                <span key={line}>
                  {index > 0 ? <br /> : null}
                  {line}
                </span>
              ))}
            </h1>
            <p className="pd-sub">{copy.subtitle}</p>
            <p className="pd-hero__lede">{copy.heroLede}</p>
            <div className="pd-actions">
              <ApplyButton locale={locale} className="pd-btn pd-btn--solid">
                {copy.apply}
              </ApplyButton>
              <a className="pd-btn" href="#resources">
                {copy.resourcesLink}
              </a>
            </div>
          </div>
          <div className="pd-hero__art">
            <Image
              src="/images/programs/matryoshka.webp"
              alt={copy.heroAlt}
              fill
              priority
              sizes="(max-width: 900px) 100vw, 640px"
              quality={85}
              className="pd-hero__img"
            />
          </div>
        </header>

        <div className="pd-facts">
          {copy.facts.map((fact) => (
            <div className="pd-fact" key={fact.label}>
              <span>{fact.label}</span>
              <strong>{fact.value}</strong>
            </div>
          ))}
        </div>
      </div>

      <SectionNav items={copy.nav} label={copy.navLabel} />

      <section id="about" className="pd-band" aria-labelledby="pd-about-title">
        <div className="pd-wrap pd-split">
          <div>
            <p className="pd-kicker">{copy.aboutEyebrow}</p>
            <Lines lines={copy.aboutTitle} id="pd-about-title" />
            <p className="pd-lead">{copy.aboutLead}</p>
            <p>{copy.aboutBody}</p>
          </div>
          <div className="pd-frame">
            <Image
              src="/images/programs/matryoshka-about.webp"
              alt={copy.aboutAlt}
              fill
              sizes="(max-width: 900px) 100vw, 520px"
              quality={85}
              className="pd-hero__img"
            />
          </div>
        </div>
      </section>

      <section className="pd-band" aria-labelledby="pd-experience-title">
        <div className="pd-wrap">
          <p className="pd-kicker">{copy.experienceEyebrow}</p>
          <Lines lines={copy.experienceTitle} id="pd-experience-title" />
          <p className="pd-lead">{copy.experienceLead}</p>
          <div className="pd-cards">
            {copy.steps.map((step) => (
              <article className="pd-card" key={step.title}>
                <p className="pd-kicker">{step.kicker}</p>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="instructor" className="pd-band" aria-labelledby="pd-instructor-title">
        <div className="pd-wrap">
          <p className="pd-kicker">{copy.instructorEyebrow}</p>
          <Lines lines={copy.instructorTitle} id="pd-instructor-title" />
          <div className="pd-teacher">
            <div className="pd-portrait">
              <Image
                src="/images/programs/matryoshka-instructor.webp"
                alt={copy.photoLabel}
                fill
                sizes="(max-width: 900px) 280px, 38vw"
                quality={85}
                className="pd-portrait__img"
              />
            </div>
            <div>
              <p className="pd-kicker">{copy.instructorKicker}</p>
              <h3 className="pd-teacher__name">{copy.instructorName}</h3>
              <p className="pd-lead">{copy.instructorLead}</p>
              <ul>
                {copy.instructorPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <blockquote className="pd-quote">
                {copy.quote}
                <small>{copy.quoteNote}</small>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      <Schedule copy={copy} />

      <section className="pd-band" aria-labelledby="pd-audience-title">
        <div className="pd-wrap">
          <p className="pd-kicker">{copy.audienceEyebrow}</p>
          <Lines lines={copy.audienceTitle} id="pd-audience-title" />
          <div className="pd-audience">
            {copy.audience.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pd-band" aria-labelledby="pd-impact-title">
        <div className="pd-wrap">
          <p className="pd-kicker">{copy.impactEyebrow}</p>
          <Lines lines={copy.impactTitle} id="pd-impact-title" />
          <p className="pd-lead">{copy.impactLead}</p>
          <div className="pd-impact">
            {copy.impact.map((item) => (
              <article key={item.kicker}>
                <span>{item.kicker}</span>
                <strong>{item.title}</strong>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="resources" className="pd-band" aria-labelledby="pd-resources-title">
        <div className="pd-wrap">
          <p className="pd-kicker">{copy.resourcesEyebrow}</p>
          <Lines lines={copy.resourcesTitle} id="pd-resources-title" />
          <p className="pd-lead">{copy.resourcesLead}</p>
          <div className="pd-resources">
            {copy.resources.map((item, index) => {
              const file = resourceFiles[index];
              return (
                <article className="pd-resource" key={item.title}>
                  <span className="pd-filemark">{file ? fileMark(file.name, item.meta) : item.meta}</span>
                  <div>
                    <h3>{item.title}</h3>
                    {item.text ? <p>{item.text}</p> : null}
                    {file?.url ? (
                      <a
                        className="pd-textlink"
                        href={file.url}
                        download={file.name || undefined}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {item.action}
                      </a>
                    ) : (
                      <button type="button" className="pd-textlink" aria-disabled="true">
                        {item.action}
                        <em>{item.pending}</em>
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="faq" className="pd-band" aria-labelledby="pd-faq-title">
        <div className="pd-wrap pd-faq">
          <div>
            <p className="pd-kicker">{copy.faqEyebrow}</p>
            <Lines lines={copy.faqTitle} id="pd-faq-title" />
            <p className="pd-lead">{copy.faqLead}</p>
          </div>
          <div className="pd-faq__list">
            {copy.faqs.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="booking" className="pd-cta" aria-labelledby="pd-cta-title">
        <div className="pd-wrap">
          <p className="pd-kicker">{copy.ctaEyebrow}</p>
          <Lines lines={copy.ctaTitle} id="pd-cta-title" />
          <p className="pd-lead">{copy.ctaLead}</p>
          <div className="pd-actions">
            <ApplyButton locale={locale} className="pd-btn pd-btn--solid">
              {copy.ctaApply}
            </ApplyButton>
            {locale === 'en' && (
              <ShareLink className="pd-btn" label={copy.share} doneLabel={copy.shareDone} />
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
