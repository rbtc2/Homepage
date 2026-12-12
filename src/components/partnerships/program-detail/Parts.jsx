import Link from 'next/link';
import { detailCopy, detailPath } from '@/components/partnerships/program-detail/content';

export function OptionNav({ locale, current }) {
  const copy = detailCopy(locale);

  return (
    <div className="pp-wrap">
      <nav className="pd-switch" aria-label={copy.switchLabel}>
        <Link href={detailPath(locale)}>{copy.listLabel}</Link>
        {copy.options.map((option) => (
          <Link
            key={option.id}
            href={detailPath(locale, option.id)}
            aria-current={current === option.id ? 'page' : undefined}
          >
            {option.name}
            <span>{option.hint}</span>
          </Link>
        ))}
      </nav>
      <p className="pd-draft">{copy.draftNote}</p>
    </div>
  );
}

export function Portrait({ label, compact = false }) {
  return (
    <div className={compact ? 'pd-portrait pd-portrait--sm' : 'pd-portrait'} role="img" aria-label={label}>
      <span>{label}</span>
    </div>
  );
}

export function FileList({ copy, stacked = false }) {
  return (
    <div className={stacked ? 'pd-files pd-files--stack' : 'pd-files'}>
      <button type="button" className="pd-file" aria-disabled="true">
        <span>
          <strong>{copy.leaflet}</strong>
          <small>{copy.leafletMeta}</small>
        </span>
        <em>{copy.filePending}</em>
      </button>
      <button type="button" className="pd-file" aria-disabled="true">
        <span>
          <strong>{copy.plan}</strong>
          <small>{copy.planMeta}</small>
        </span>
        <em>{copy.filePending}</em>
      </button>
    </div>
  );
}

export function ApplyClose({ locale, copy, ApplyButton }) {
  return (
    <section className="pd-close" aria-labelledby="pd-apply-title">
      <div className="pp-wrap">
        <h2 id="pd-apply-title">{copy.applyTitle}</h2>
        <p>{copy.applyBody}</p>
        <ApplyButton locale={locale} className="pp-btn pp-btn--solid">
          {copy.apply}
        </ApplyButton>
      </div>
    </section>
  );
}
