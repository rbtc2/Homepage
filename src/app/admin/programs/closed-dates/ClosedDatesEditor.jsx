'use client';

import { useState } from 'react';
import { MonthBoard } from '@/components/calendar/MonthBoard';
import { isBeforeMonth, monthValue, shiftYearMonth } from '@/lib/program-closed-slots.mjs';
import { saveCalendarSettings } from '../actions';

export default function ClosedDatesEditor({ initial, openThrough, today }) {
  const [slots, setSlots] = useState(initial ?? { dates: [], months: [] });
  const [windowDraft, setWindowDraft] = useState(openThrough ?? '');
  const [cursor, setCursor] = useState(() => {
    const [year, month] = today.split('-').map(Number);
    return { year, month };
  });
  const [pending, setPending] = useState(false);
  const [error, setError] = useState(initial ? '' : '불가 일정을 불러오지 못했습니다.');
  const [notice, setNotice] = useState('');

  const dates = slots.dates ?? [];
  const months = slots.months ?? [];
  const shownMonth = monthValue(cursor.year, cursor.month);
  const earliest = today.slice(0, 7);
  const monthClosed = months.includes(shownMonth);
  const previous = shiftYearMonth(cursor.year, cursor.month, -1);
  const prevDisabled = isBeforeMonth(monthValue(previous.year, previous.month), earliest);

  function toggleDate(iso) {
    setNotice('');
    setSlots((current) => {
      const currentDates = current.dates ?? [];
      const currentMonths = current.months ?? [];
      if (currentMonths.includes(iso.slice(0, 7))) return current;
      const nextDates = currentDates.includes(iso)
        ? currentDates.filter((value) => value !== iso)
        : [...currentDates, iso].sort();
      return { dates: nextDates, months: currentMonths };
    });
  }

  function toggleMonth(value) {
    setNotice('');
    setSlots((current) => {
      const currentDates = current.dates ?? [];
      const currentMonths = current.months ?? [];
      if (currentMonths.includes(value)) {
        return { dates: currentDates, months: currentMonths.filter((item) => item !== value) };
      }
      return {
        dates: currentDates.filter((item) => item.slice(0, 7) !== value),
        months: [...currentMonths, value].sort(),
      };
    });
  }

  async function save(event) {
    event.preventDefault();
    if (pending || !initial) return;
    setPending(true);
    setError('');
    setNotice('');
    try {
      const result = await saveCalendarSettings({
        openThrough: windowDraft,
        dates,
        months,
      });
      if (!result?.ok) {
        setError(result?.error || '저장하지 못했습니다.');
        return;
      }
      setSlots({ dates: result.dates, months: result.months });
      setWindowDraft(result.openThrough ?? '');
      setNotice('저장했습니다.');
    } catch {
      setError('저장하지 못했습니다.');
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={save}>
      <header className="adm-main__hd">
        <h1 className="adm-main__title">불가 일정</h1>
        <p className="adm-main__sub">
          막을 날짜와 월, 신청 달력을 열어 둘 마지막 달을 고른 뒤 저장해 주세요.
        </p>
      </header>

      {error ? (
        <p className="date-cal__alert" role="alert">
          {error}
        </p>
      ) : null}
      {notice ? (
        <p className="date-cal__notice" role="status">
          {notice}
        </p>
      ) : null}

      <div className="date-cal__window">
        <label className="an-field__label" htmlFor="calendar-open-through">
          신청 달력을 열어 둘 마지막 달
        </label>
        <input
          id="calendar-open-through"
          className="an-field__input date-cal__month-input"
          type="month"
          value={windowDraft}
          disabled={pending || !initial}
          onChange={(event) => {
            setNotice('');
            setWindowDraft(event.target.value);
          }}
        />
        <p className="an-field__help">
          {windowDraft
            ? `${windowDraft}까지 신청 달력이 보입니다. 이번 달보다 이전과, 그다음 달부터는 달력이 나오지 않습니다.`
            : '비어 있으면 신청자가 미래 달로 계속 넘길 수 있습니다. 이번 달보다 이전으로는 넘어가지 않습니다.'}
        </p>
      </div>

      <div className="date-cal__panel">
        <MonthBoard
          year={cursor.year}
          month={cursor.month}
          labelId="closed-dates-month"
          prevDisabled={prevDisabled}
          onPrev={() =>
            setCursor((current) => {
              const next = shiftYearMonth(current.year, current.month, -1);
              if (isBeforeMonth(monthValue(next.year, next.month), earliest)) return current;
              return next;
            })
          }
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
                onClick={() => toggleDate(iso)}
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
          onClick={() => toggleMonth(shownMonth)}
        >
          {monthClosed ? '이 달 전체 열기' : '이 달 전체 막기'}
        </button>
        <p className="date-cal__summary">
          막힌 월 {months.length}개 · 막힌 날짜 {dates.length}개
        </p>
      </div>

      <button type="submit" className="an-btn an-btn--primary date-cal__save" disabled={pending || !initial}>
        {pending ? '저장 중' : '저장'}
      </button>
    </form>
  );
}
