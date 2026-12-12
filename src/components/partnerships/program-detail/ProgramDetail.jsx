import { ApplyButton } from '@/components/partnerships/program-detail/ApplyButton';
import { detailCopy } from '@/components/partnerships/program-detail/content';
import { ActivitySet, DurationToggle } from '@/components/partnerships/program-detail/Duration';

export function ProgramDetail({ locale }) {
  const copy = detailCopy(locale);

  return (
    <main className="pd">
      <div className="pd-sheet">
        <header className="pd-top">
          <div>
            <p className="pd-kicker">{copy.kicker}</p>
            <h1 id="pd-title">{copy.pageTitle}</h1>
          </div>
          <div className="pd-tools">
            <DurationToggle options={copy.durations} label={copy.durationTitle} />
            <ApplyButton locale={locale} className="pd-apply">
              {copy.apply}
            </ApplyButton>
          </div>
        </header>

        <div className="pd-grid">
          <div className="pd-main">
            <section className="pd-block" aria-labelledby="pd-intro-title">
              <h2 id="pd-intro-title">{copy.introTitle}</h2>
              <p>{copy.intro}</p>
            </section>
            <ActivitySet title={copy.includesTitle} items={copy.activities} />
            <div className="pd-files">
              <button type="button" className="pd-file" aria-disabled="true">
                <span>{copy.leaflet}</span>
                <small>{copy.leafletMeta}</small>
                <em>{copy.filePending}</em>
              </button>
              <button type="button" className="pd-file" aria-disabled="true">
                <span>{copy.plan}</span>
                <small>{copy.planMeta}</small>
                <em>{copy.filePending}</em>
              </button>
            </div>
          </div>

          <aside className="pd-side" aria-labelledby="pd-instructor-title">
            <div className="pd-portrait" role="img" aria-label={copy.photoLabel}>
              <span>{copy.photoLabel}</span>
            </div>
            <div className="pd-side__copy">
              <h2 id="pd-instructor-title">{copy.instructorTitle}</h2>
              <p className="pd-name">{copy.instructorName}</p>
              <p>{copy.instructorBody}</p>
              <p className="pd-quote">
                <span>{copy.quoteTitle}</span>
                {copy.quote}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
