'use client';

import { useId, useState } from 'react';
import { MonthBoard } from '@/components/calendar/MonthBoard';
import { formatPreferredDate } from '@/lib/program-apply';
import {
  MAX_PREFERRED_DATES,
  isBeforeMonth,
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
  const selected = Array.isArray(value) ? value : value ? [value] : [];
  const full = selected.length >= MAX_PREFERRED_DATES;
  const ready = slotStatus === 'ready';
  const openThrough = ready ? slots?.openThrough : null;
  const earliest = today.slice(0, 7);
  const cursorMonth = monthValue(cursor.year, cursor.month);
  const nextCursor = shiftYearMonth(cursor.year, cursor.month, 1);
  const prevCursor = shiftYearMonth(cursor.year, cursor.month, -1);
  const before = isBeforeMonth(cursorMonth, earliest);
  const beyond = isBeyondOpenThrough(cursorMonth, openThrough);
  const prevDisabled = isBeforeMonth(monthValue(prevCursor.year, prevCursor.month), earliest);
  const nextDisabled = isBeyondOpenThrough(monthValue(nextCursor.year, nextCursor.month), openThrough);

  function go(delta) {
    setCursor((current) => {
      const next = shiftYearMonth(current.year, current.month, delta);
      const nextMonth = monthValue(next.year, next.month);
      if (delta < 0 && isBeforeMonth(nextMonth, earliest)) return current;
      if (delta > 0 && isBeyondOpenThrough(nextMonth, openThrough)) return current;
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
      {before || beyond ? (
        <div className="date-cal">
          <div className="date-cal__nav">
            <button type="button" className="date-cal__nav-btn" onClick={() => go(-1)} disabled={prevDisabled}>
              이전 달
            </button>
            <p className="date-cal__title" id={labelId}>
              {cursor.year}년 {cursor.month}월
            </p>
            <button type="button" className="date-cal__nav-btn" onClick={() => go(1)} disabled={nextDisabled}>
              다음 달
            </button>
          </div>
          <p className="pa-help">
            {before
              ? '이번 달보다 이전에는 신청 달력이 열리지 않습니다.'
              : '이 달부터는 신청 달력이 열리지 않습니다.'}
          </p>
        </div>
      ) : (
      <MonthBoard
        year={cursor.year}
        month={cursor.month}
        labelId={labelId}
        onPrev={() => go(-1)}
        onNext={() => go(1)}
        prevDisabled={prevDisabled}
        nextDisabled={nextDisabled}
        renderDay={(iso) => {
          const day = Number(iso.slice(8, 10));
          const past = iso < today;
          const closed = ready && preferredDateBlock(iso, slots, today) === 'closed';
          const picked = selected.includes(iso);
          const disabled = !ready || past || closed || (full && !picked);
          return (
            <button
              type="button"
              className={`date-cal__day${closed || past ? ' date-cal__day--closed' : ''}${picked ? ' date-cal__day--selected' : ''}`}
              aria-pressed={picked}
              aria-disabled={disabled || undefined}
              disabled={disabled}
              onClick={() => {
                if (picked) {
                  onChange(selected.filter((item) => item !== iso));
                  return;
                }
                if (full) return;
                onChange([...selected, iso].sort());
              }}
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
          ? `일정이 미정인 경우 선택하지 않아도 됩니다. 최대 ${MAX_PREFERRED_DATES}개까지 고를 수 있습니다.${
              selected.length > 0
                ? ` 선택한 날 ${selected.length}개: ${selected.map((iso) => formatPreferredDate(iso)).join(', ')}.`
                : ''
            }${full ? ' 다른 날을 고르려면 선택한 날을 다시 눌러 해제해 주세요.' : ''}`
          : null}
      </p>
    </div>
  );
}
