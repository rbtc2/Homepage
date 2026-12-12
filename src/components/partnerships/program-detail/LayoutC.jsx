import { ApplyButton } from '@/components/partnerships/program-detail/ApplyButton';
import { detailCopy } from '@/components/partnerships/program-detail/content';
import { DurationCards, Timetable } from '@/components/partnerships/program-detail/Duration';
import { ApplyClose, FileList, OptionNav, Portrait } from '@/components/partnerships/program-detail/Parts';

export function LayoutC({ locale }) {
  const copy = detailCopy(locale);

  return (
    <main className="pp pd">
      <OptionNav locale={locale} current="c" />
      <section className="pd-hero" aria-labelledby="pd-title">
        <div className="pp-wrap">
          <p className="pp-kicker">{copy.kicker}</p>
          <h1 id="pd-title">{copy.pageTitle}</h1>
          <h2>{copy.introTitle}</h2>
          <p className="pd-prose">{copy.intro}</p>
          <ApplyButton locale={locale} className="pp-btn pp-btn--solid">
            {copy.apply}
          </ApplyButton>
          <DurationCards options={copy.durations} label={copy.durationTitle} />
        </div>
      </section>

      <section className="pd-band" aria-labelledby="pd-instructor-title">
        <div className="pp-wrap pd-c-teacher">
          <Portrait label={copy.photoLabel} compact />
          <div>
            <h2 id="pd-instructor-title">{copy.instructorTitle}</h2>
            <p className="pd-name">{copy.instructorName}</p>
            <p className="pd-prose">{copy.instructorBody}</p>
            <figure className="pd-quote pd-quote--line">
              <figcaption>{copy.quoteTitle}</figcaption>
              <blockquote>
                <p>{copy.quote}</p>
              </blockquote>
            </figure>
          </div>
        </div>
      </section>

      <Timetable title={copy.timetableTitle} note={copy.timetableNote} rowsByDuration={copy.timetable} />

      <section className="pd-band" aria-labelledby="pd-files-title">
        <div className="pp-wrap">
          <h2 id="pd-files-title">{copy.filesTitle}</h2>
          <FileList copy={copy} />
        </div>
      </section>

      <ApplyClose locale={locale} copy={copy} ApplyButton={ApplyButton} />
    </main>
  );
}
