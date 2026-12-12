'use client';

import { createContext, use, useState } from 'react';

const DurationContext = createContext(null);

export function DurationProvider({ children }) {
  const [duration, setDuration] = useState('120');
  return <DurationContext value={{ duration, setDuration }}>{children}</DurationContext>;
}

function useDuration() {
  const value = use(DurationContext);
  if (!value) {
    throw new Error('DurationProvider is required');
  }
  return value;
}

export function DurationToggle({ options, label }) {
  const { duration, setDuration } = useDuration();

  return (
    <div className="pd-toggle" role="radiogroup" aria-label={label}>
      {options.map((option) => {
        const on = duration === option.id;
        return (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={on}
            className={on ? 'is-on' : undefined}
            onClick={() => setDuration(option.id)}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

export function DurationReadout({ label, options }) {
  const { duration } = useDuration();
  const current = options.find((option) => option.id === duration);

  return (
    <p className="pd-readout">
      <span>{label}</span>
      <strong>{current?.label}</strong>
    </p>
  );
}

export function DurationCards({ options, label }) {
  const { duration, setDuration } = useDuration();

  return (
    <div className="pd-cards" role="radiogroup" aria-label={label}>
      {options.map((option) => {
        const on = duration === option.id;
        return (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={on}
            className={on ? 'pd-card is-on' : 'pd-card'}
            onClick={() => setDuration(option.id)}
          >
            <span>{label}</span>
            <strong>{option.label}</strong>
          </button>
        );
      })}
    </div>
  );
}

export function Timetable({ title, note, rowsByDuration, controls = null, plain = false }) {
  const { duration } = useDuration();
  const rows = rowsByDuration[duration] ?? [];
  const body = (
    <>
      <div className="pd-timehead">
        <h2 id="pd-timetable-title">{title}</h2>
        {controls}
      </div>
      <p className="pd-note">{note}</p>
      <ol className="pd-times" aria-live="polite">
        {rows.map((row) => (
          <li key={`${duration}-${row[0]}`}>
            <b>{row[0]}</b>
            <strong>{row[1]}</strong>
            <span>{row[2]}</span>
          </li>
        ))}
      </ol>
    </>
  );

  if (plain) {
    return <section aria-labelledby="pd-timetable-title">{body}</section>;
  }

  return (
    <section className="pd-band" aria-labelledby="pd-timetable-title">
      <div className="pp-wrap">{body}</div>
    </section>
  );
}
