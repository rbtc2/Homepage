import { ApplyButton } from '@/components/partnerships/program-detail/ApplyButton';
import { detailCopy } from '@/components/partnerships/program-detail/content';
import { DurationToggle, Timetable } from '@/components/partnerships/program-detail/Duration';
import { ApplyClose, FileList, OptionNav, Portrait } from '@/components/partnerships/program-detail/Parts';

export function LayoutB({ locale }) {
  const copy = detailCopy(locale);

  return (
    <main className="pp pd">
      <OptionNav locale={locale} current="b" />
      <section className="pd-hero" aria-labelledby="pd-title">
        <div className="pp-wrap">
          <p className="pp-kicker">{copy.kicker}</p>
          <h1 id="pd-title">{copy.pageTitle}</h1>
        </div>
      </section>

      <div className="pp-wrap pd-b">
        <div className="pd-b-main">
          <section aria-labelledby="pd-intro-title">
            <h2 id="pd-intro-title">{copy.introTitle}</h2>
            <p className="pd-prose">{copy.intro}</p>
          </section>
          <section aria-labelledby="pd-instructor-title">
            <h2 id="pd-instructor-title">{copy.instructorTitle}</h2>
            <p className="pd-name">{copy.instructorName}</p>
            <p className="pd-prose">{copy.instructorBody}</p>
          </section>
          <Timetable
            plain
            title={copy.timetableTitle}
            note={copy.timetableNote}
            rowsByDuration={copy.timetable}
          />
        </div>

        <aside className="pd-rail">
          <Portrait label={copy.photoLabel} />
          <figure className="pd-quote pd-quote--rail">
            <figcaption>{copy.quoteTitle}</figcaption>
            <blockquote>
              <p>{copy.quote}</p>
            </blockquote>
          </figure>
          <div className="pd-rail__block">
            <p className="pd-rail__label">{copy.durationTitle}</p>
            <DurationToggle options={copy.durations} label={copy.durationTitle} />
          </div>
          <ApplyButton locale={locale} className="pp-btn pp-btn--solid pd-rail__apply">
            {copy.apply}
          </ApplyButton>
          <FileList copy={copy} stacked />
        </aside>
      </div>

      <ApplyClose locale={locale} copy={copy} ApplyButton={ApplyButton} />
    </main>
  );
}
