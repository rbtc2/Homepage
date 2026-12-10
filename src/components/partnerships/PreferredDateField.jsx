'use client';

import { useId, useState } from 'react';
import { MonthBoard } from '@/components/calendar/MonthBoard';
import {
  isBeyondOpenThrough,
  monthValue,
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
  const openThrough = ready ? slots?.openThrough : null;
  const cursorMonth = monthValue(cursor.year, cursor.month);
  const nextCursor = shiftYearMonth(cursor.year, cursor.month, 1);
  const beyond = isBeyondOpenThrough(cursorMonth, openThrough);
  const nextDisabled = isBeyondOpenThrough(monthValue(nextCursor.year, nextCursor.month), openThrough);

  function go(delta) {
    setCursor((current) => {
      const next = shiftYearMonth(current.year, current.month, delta);
      if (delta > 0 && isBeyondOpenThrough(monthValue(next.year, next.month), openThrough)) {
        return current;
      }
      return next;
    });
  }

  return (
    <div
      className="date-cal__panel"
      id="pa-field-preferredDate"
      tabIndex={-1}
      aria-labelledby="pa-date-label"
      aria-invalid={invalid || undefined}
      aria-describedby={invalid ? 'pa-date-help pa-error-preferredDate' : 'pa-date-help'}
    >
      {beyond ? (
        <div className="date-cal">
          <div className="date-cal__nav">
            <button type="button" className="date-cal__nav-btn" onClick={() => go(-1)}>
              이전 달
            </button>
            <p className="date-cal__title" id={labelId}>
              {cursor.year}년 {cursor.month}월
            </p>
            <button type="button" className="date-cal__nav-btn" disabled>
              다음 달
            </button>
          </div>
          <p className="pa-help">이 달부터는 신청 달력이 열리지 않습니다.</p>
        </div>
      ) : (
      <MonthBoard
        year={cursor.year}
        month={cursor.month}
        labelId={labelId}
        onPrev={() => go(-1)}
        onNext={() => go(1)}
        nextDisabled={nextDisabled}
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
      )}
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
