'use client';

import { useState } from 'react';
import { MonthBoard } from '@/components/calendar/MonthBoard';
import { shiftYearMonth } from '@/lib/program-closed-slots.mjs';
import { setCalendarOpenThrough, toggleClosedDate, toggleClosedMonth } from '../actions';

export default function ClosedDatesEditor({ initial, openThrough, today }) {
  const [slots, setSlots] = useState(initial ?? { dates: [], months: [] });
  const [windowDraft, setWindowDraft] = useState(openThrough ?? '');
  const [windowSaved, setWindowSaved] = useState(openThrough ?? '');
  const [cursor, setCursor] = useState(() => {
    const [year, month] = today.split('-').map(Number);
    return { year, month };
  });
  const [pending, setPending] = useState(false);
  const [error, setError] = useState(initial ? '' : '불가 일정을 불러오지 못했습니다.');

  const dates = slots.dates ?? [];
  const months = slots.months ?? [];
  const monthValue = `${cursor.year}-${String(cursor.month).padStart(2, '0')}`;
  const monthClosed = months.includes(monthValue);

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
      if (Array.isArray(result.dates) && Array.isArray(result.months)) {
        setSlots({ dates: result.dates, months: result.months });
      }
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

      <form
        className="date-cal__window"
        onSubmit={(event) => {
          event.preventDefault();
          run(async () => {
            const result = await setCalendarOpenThrough(windowDraft);
            if (result?.ok) setWindowSaved(result.openThrough ?? '');
            return result;
          });
        }}
      >
        <label className="an-field__label" htmlFor="calendar-open-through">
          신청 달력을 열어 둘 마지막 달
        </label>
        <input
          id="calendar-open-through"
          className="an-field__input date-cal__month-input"
          type="month"
          value={windowDraft}
          onChange={(event) => setWindowDraft(event.target.value)}
        />
        <p className="an-field__help">
          {windowSaved
            ? `${windowSaved}까지 신청 달력이 보입니다. 그다음 달부터는 달력이 나오지 않습니다.`
            : '비어 있으면 신청자가 미래 달로 계속 넘길 수 있습니다.'}
        </p>
        <button type="submit" className="an-btn an-btn--primary date-cal__month-btn" disabled={pending || !initial}>
          기간 저장
        </button>
      </form>

      <div className="date-cal__panel">
        <MonthBoard
          year={cursor.year}
          month={cursor.month}
          labelId="closed-dates-month"
          onPrev={() => setCursor((current) => shiftYearMonth(current.year, current.month, -1))}
          onNext={() => setCursor((current) => shiftYearMonth(current.year, current.month, 1))}
          renderDay={(iso) => {
            const closed = monthClosed || dates.includes(iso);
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
          막힌 월 {months.length}개 · 막힌 날짜 {dates.length}개
        </p>
      </div>
    </>
  );
}
