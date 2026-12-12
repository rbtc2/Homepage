'use client';

import { useId, useState } from 'react';
import { MonthBoard } from '@/components/calendar/MonthBoard';
import { formatPreferredDate } from '@/lib/program-apply';
import {
  MAX_PREFERRED_DATES,
  PREFERRED_PERIODS,
  isBeforeMonth,
  isBeyondOpenThrough,
  monthValue,
  preferredDateBlock,
  preferredDateIso,
  seoulTodayIso,
  shiftYearMonth,
} from '@/lib/program-closed-slots.mjs';

function asEntries(value) {
  const list = Array.isArray(value) ? value : value ? [value] : [];
  return list.flatMap((item) => {
    const date = preferredDateIso(item);
    if (!date) return [];
    const periods = PREFERRED_PERIODS.map((period) => period.id).filter((id) => item?.periods?.includes(id));
    return [{ date, periods }];
  });
}

export function PreferredDateField({ value, onChange, slotStatus, slots, invalid }) {
  const labelId = useId();
  const today = seoulTodayIso();
  const [cursor, setCursor] = useState(() => {
    const [year, month] = today.split('-').map(Number);
    return { year, month };
  });
  const selected = asEntries(value);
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
          const picked = selected.some((item) => item.date === iso);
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
                  onChange(selected.filter((item) => item.date !== iso));
                  return;
                }
                if (full) return;
                onChange([...selected, { date: iso, periods: [] }].sort((left, right) => left.date.localeCompare(right.date)));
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
              full ? ' 다른 날을 고르려면 선택한 날을 다시 눌러 해제해 주세요.' : ''
            }`
          : null}
      </p>
      {selected.length > 0 ? (
        <ul className="date-cal__picks">
          {selected.map((item) => (
            <li key={item.date} className="date-cal__pick">
              <span className="date-cal__pick-date">{formatPreferredDate(item.date)}</span>
              <div className="date-cal__periods" role="group" aria-label={`${formatPreferredDate(item.date)} 시간대`}>
                {PREFERRED_PERIODS.map((period) => {
                  const pressed = item.periods.includes(period.id);
                  return (
                    <button
                      key={period.id}
                      type="button"
                      className={`date-cal__period${pressed ? ' date-cal__period--on' : ''}`}
                      aria-pressed={pressed}
                      onClick={() => {
                        const periods = pressed
                          ? item.periods.filter((id) => id !== period.id)
                          : PREFERRED_PERIODS.map((entry) => entry.id).filter(
                              (id) => id === period.id || item.periods.includes(id)
                            );
                        onChange(
                          selected.map((entry) => (entry.date === item.date ? { ...entry, periods } : entry))
                        );
                      }}
                    >
                      {period.label}
                    </button>
                  );
                })}
              </div>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
