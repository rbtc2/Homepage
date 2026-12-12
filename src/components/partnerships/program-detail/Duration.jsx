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

export function ActivitySet({ title, items }) {
  const { duration } = useDuration();
  const visible = items.filter((item) => !item.only || item.only === duration);

  return (
    <section className="pd-block" aria-labelledby="pd-includes-title">
      <h2 id="pd-includes-title">{title}</h2>
      <ul className="pd-acts">
        {visible.map((item) => (
          <li key={item.id}>
            <p className="pd-act__name">
              <strong>{item.label}</strong>
              {item.note ? <small>{item.note}</small> : null}
            </p>
            <span>{item.detail}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
