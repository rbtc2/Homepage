'use client';

import { useState } from 'react';

export function ShareLink({ className, label, doneLabel }) {
  const [done, setDone] = useState(false);

  async function onClick() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setDone(true);
    } catch {
      setDone(false);
    }
  }

  return (
    <button type="button" className={className} onClick={onClick}>
      {done ? doneLabel : label}
    </button>
  );
}
