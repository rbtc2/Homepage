import Link from 'next/link';
import { detailCopy, detailPath } from '@/components/partnerships/program-detail/content';

export function Chooser({ locale }) {
  const copy = detailCopy(locale);

  return (
    <main className="pp pd">
      <section className="pd-hero">
        <div className="pp-wrap">
          <p className="pp-kicker">{copy.draft}</p>
          <h1>{copy.pageTitle}</h1>
          <p className="pp-lede">{copy.draftNote}</p>
          <div className="pd-picks">
            {copy.options.map((option) => (
              <Link key={option.id} className="pd-pick" href={detailPath(locale, option.id)}>
                <b>{option.name}</b>
                <span>
                  <strong>{option.hint}</strong>
                  <p>{option.summary}</p>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
