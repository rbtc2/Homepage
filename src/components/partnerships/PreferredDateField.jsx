'use client';

import { useId, useState } from 'react';
import { MonthBoard } from '@/components/calendar/MonthBoard';
import {
  preferredDateBlock,
  seoulTodayIso,
  shiftYearMonth,
} from '@/lib/program-closed-slots.mjs';

export function PreferredDateField({ value, onChange, slotStatus, slots, invalid }) {
  const labelId = useId();
  const today = seoulTodayIso();
  const [cursor, setCursor] = useState(() => {
    const [year, month] = today.split('-').map(Number);
    return { year, month };
  });
  const ready = slotStatus === 'ready';

  return (
    <div
      className="date-cal__panel"
      id="pa-field-preferredDate"
      tabIndex={-1}
      aria-labelledby="pa-date-label"
      aria-invalid={invalid || undefined}
      aria-describedby={invalid ? 'pa-date-help pa-error-preferredDate' : 'pa-date-help'}
    >
      <MonthBoard
        year={cursor.year}
        month={cursor.month}
        labelId={labelId}
        onPrev={() => setCursor((current) => shiftYearMonth(current.year, current.month, -1))}
        onNext={() => setCursor((current) => shiftYearMonth(current.year, current.month, 1))}
        renderDay={(iso) => {
          const day = Number(iso.slice(8, 10));
          const past = iso < today;
          const closed = ready && preferredDateBlock(iso, slots, today) === 'closed';
          const selected = value === iso;
          const disabled = !ready || past || closed;
          return (
            <button
              type="button"
              className={`date-cal__day${closed || past ? ' date-cal__day--closed' : ''}${selected ? ' date-cal__day--selected' : ''}`}
              aria-pressed={selected}
              aria-disabled={disabled || undefined}
              disabled={disabled}
              onClick={() => onChange(selected ? '' : iso)}
            >
              {day}
            </button>
          );
        }}
      />
      <p className="pa-help" id="pa-date-help">
        {slotStatus === 'loading' ? '일정을 확인하고 있습니다.' : null}
        {slotStatus === 'error'
          ? '일정을 불러오지 못했습니다. 날짜 없이 진행하거나 다시 시도해 주세요.'
          : null}
        {slotStatus === 'ready'
          ? `일정이 미정인 경우 선택하지 않아도 됩니다.${value ? ` 선택한 날: ${value}` : ''}`
          : null}
      </p>
    </div>
  );
}
