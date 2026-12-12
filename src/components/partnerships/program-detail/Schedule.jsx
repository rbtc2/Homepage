'use client';

import { useState } from 'react';

import { Lines } from '@/components/partnerships/program-detail/Lines';

export function Schedule({ copy }) {
  const [duration, setDuration] = useState('120');
  const rows = copy.schedules[duration];

  return (
    <section id="schedule" className="pd-band" aria-labelledby="pd-schedule-title">
      <div className="pd-wrap pd-schedule">
        <div>
          <p className="pd-kicker">{copy.scheduleEyebrow}</p>
          <Lines lines={copy.scheduleTitle} id="pd-schedule-title" />
          <p className="pd-lead">{copy.scheduleLead}</p>
          <div className="pd-duration" role="tablist" aria-label={copy.durationLabel}>
            {copy.durations.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={duration === item.id}
                className="pd-btn"
                onClick={() => setDuration(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <p className="pd-note">{copy.scheduleNote}</p>
        </div>
        <div>
          <div className="pd-timehead">
            <strong>
              {copy.totalLabel} {duration}
              {copy.minuteUnit}
            </strong>
            <span>{copy.scheduleMark}</span>
          </div>
          <div className="pd-timeline" aria-hidden="true">
            {rows.map((row) => (
              <div key={row.title} style={{ flexGrow: row.minutes }} />
            ))}
          </div>
          <div aria-live="polite">
            {rows.map((row) => (
              <div className="pd-time" key={row.title}>
                <strong>
                  {row.minutes}
                  {copy.minuteUnit}
                </strong>
                <div>
                  <b>{row.title}</b>
                  <span>{row.text}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
