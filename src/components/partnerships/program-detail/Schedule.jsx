function DollMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 64 68" fill="none" stroke="currentColor" strokeWidth="2">
      {[0, 1].map((i) => (
        <g key={i} transform={i ? 'translate(36 24) scale(.65)' : 'translate(1 2)'}>
          <path d="M20 1C8 1 2 14 6 26C1 36 -1 46 3 57Q20 65 37 57C41 46 39 36 34 26C38 14 32 1 20 1Z" />
          <circle cx="20" cy="18" r="10" />
          <path d="M16 17v2m8-2v2M5 29q15 13 30 0M20 54V41m0 11q-9 0-9-8 9 0 9 8Zm0 0q9 0 9-8-9 0-9 8Z" />
          <circle cx="20" cy="40" r="2" fill="currentColor" />
        </g>
      ))}
    </svg>
  );
}

export function Schedule({ copy }) {
  return (
    <section id="schedule" className="pd-band" aria-labelledby="pd-schedule-title">
      <div className="pd-wrap pd-options">
        <p className="pd-kicker">{copy.scheduleEyebrow}</p>
        <h2 id="pd-schedule-title">{copy.scheduleTitle}</h2>
        <p className="pd-lead">{copy.scheduleLead}</p>
        <div className="pd-options__grid">
          {copy.options.map((option) => (
            <article className="pd-option" key={option.title}>
              <header>
                <h3>{option.title}</h3>
                <DollMark />
              </header>
              <p>{option.summary}</p>
              <ul>
                {option.activities.map((activity) => (
                  <li key={activity.title}>
                    <strong>{activity.title}</strong>
                    {activity.text}
                  </li>
                ))}
              </ul>
              <footer>
                <strong>{copy.fitLabel}</strong>
                {option.fit}
              </footer>
            </article>
          ))}
        </div>
        <p className="pd-options__note">{copy.scheduleNote}</p>
      </div>
    </section>
  );
}
