'use client';

import { useState } from 'react';
import { MonthBoard } from '@/components/calendar/MonthBoard';
import { shiftYearMonth } from '@/lib/program-closed-slots.mjs';
import { toggleClosedDate, toggleClosedMonth } from '../actions';

export default function ClosedDatesEditor({ initial, today }) {
  const [slots, setSlots] = useState(initial ?? { dates: [], months: [] });
  const [cursor, setCursor] = useState(() => {
    const [year, month] = today.split('-').map(Number);
    return { year, month };
  });
  const [pending, setPending] = useState(false);
  const [error, setError] = useState(initial ? '' : '불가 일정을 불러오지 못했습니다.');

  const monthValue = `${cursor.year}-${String(cursor.month).padStart(2, '0')}`;
  const monthClosed = slots.months.includes(monthValue);

  async function run(action) {
    if (pending) return;
    setPending(true);
    setError('');
    try {
      const result = await action();
      if (!result?.ok) {
        setError(result?.error || '저장하지 못했습니다.');
        return;
      }
      setSlots({ dates: result.dates, months: result.months });
    } catch {
      setError('저장하지 못했습니다.');
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <header className="adm-main__hd">
        <h1 className="adm-main__title">불가 일정</h1>
        <p className="adm-main__sub">
          막은 날짜와 월은 프로그램 신청의 희망 진행일에서 고를 수 없습니다.
        </p>
      </header>

      {error ? (
        <p className="date-cal__alert" role="alert">
          {error}
        </p>
      ) : null}

      <div className="date-cal__panel">
        <MonthBoard
          year={cursor.year}
          month={cursor.month}
          labelId="closed-dates-month"
          onPrev={() => setCursor((current) => shiftYearMonth(current.year, current.month, -1))}
          onNext={() => setCursor((current) => shiftYearMonth(current.year, current.month, 1))}
          renderDay={(iso) => {
            const closed = monthClosed || slots.dates.includes(iso);
            const day = Number(iso.slice(8, 10));
            return (
              <button
                type="button"
                className={`date-cal__day${closed ? ' date-cal__day--closed' : ''}`}
                aria-pressed={closed}
                disabled={pending || !initial || monthClosed}
                onClick={() => run(() => toggleClosedDate(iso))}
              >
                {day}
              </button>
            );
          }}
        />
        <button
          type="button"
          className="an-btn an-btn--secondary date-cal__month-btn"
          disabled={pending || !initial}
          onClick={() => run(() => toggleClosedMonth(monthValue))}
        >
          {monthClosed ? '이 달 전체 열기' : '이 달 전체 막기'}
        </button>
        <p className="date-cal__summary">
          막힌 월 {slots.months.length}개 · 막힌 날짜 {slots.dates.length}개
        </p>
      </div>
    </>
  );
}
