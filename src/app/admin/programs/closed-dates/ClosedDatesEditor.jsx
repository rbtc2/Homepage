'use client';

import { useState } from 'react';
import { MonthBoard } from '@/components/calendar/MonthBoard';
import { isBeforeMonth, monthValue, shiftYearMonth } from '@/lib/program-closed-slots.mjs';
import { saveCalendarSettings } from '../actions';

function formatMonthLabel(value) {
  const [year, month] = value.split('-');
  return `${year}년 ${Number(month)}월`;
}

function formatDayLabel(iso) {
  const [year, month, day] = iso.split('-');
  return `${year}년 ${Number(month)}월 ${Number(day)}일`;
}

function sameValues(left, right) {
  if (left.length !== right.length) return false;
  for (let index = 0; index < left.length; index += 1) {
    if (left[index] !== right[index]) return false;
  }
  return true;
}

function OpenThroughFields({ earliest, value, disabled, onChange }) {
  const startYear = Number(earliest.slice(0, 4));
  const startMonth = Number(earliest.slice(5, 7));
  const year = value ? Number(value.slice(0, 4)) : 0;
  const month = value ? Number(value.slice(5, 7)) : 0;
  const lastYear = Math.max(startYear + 4, year || startYear);
  const years = [];
  for (let item = startYear; item <= lastYear; item += 1) years.push(item);

  function chooseYear(nextYear) {
    if (!nextYear) {
      onChange('');
      return;
    }
    const nextMonth = month || (nextYear === startYear ? startMonth : 12);
    const adjusted = nextYear === startYear ? Math.max(nextMonth, startMonth) : nextMonth;
    onChange(monthValue(nextYear, adjusted));
  }

  function chooseMonth(nextMonth) {
    if (!year || !nextMonth) return;
    onChange(monthValue(year, nextMonth));
  }

  return (
    <div className="closed-board__pick" role="group" aria-labelledby="calendar-open-through-label">
      <select
        className="an-field__input an-field__select"
        aria-label="마지막 연도"
        value={year || ''}
        disabled={disabled}
        onChange={(event) => chooseYear(Number(event.target.value))}
      >
        <option value="">제한 없음</option>
        {years.map((item) => (
          <option key={item} value={item}>
            {item}년
          </option>
        ))}
      </select>
      <select
        className="an-field__input an-field__select"
        aria-label="마지막 월"
        value={month ? String(month) : ''}
        disabled={disabled || !year}
        onChange={(event) => chooseMonth(Number(event.target.value))}
      >
        <option value="">월</option>
        {Array.from({ length: 12 }, (_, index) => index + 1).map((item) => (
          <option key={item} value={item} disabled={year === startYear && item < startMonth}>
            {item}월
          </option>
        ))}
      </select>
    </div>
  );
}

function Chevron({ direction }) {
  const path = direction === 'prev' ? 'M10 3.5 5.5 8 10 12.5' : 'M6 3.5 10.5 8 6 12.5';
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path d={path} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function ClosedDatesEditor({ initial, openThrough, today }) {
  const [slots, setSlots] = useState(initial ?? { dates: [], months: [] });
  const [windowDraft, setWindowDraft] = useState(openThrough ?? '');
  const [baseline, setBaseline] = useState({
    dates: initial?.dates ?? [],
    months: initial?.months ?? [],
    openThrough: openThrough ?? '',
  });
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
  const dirty =
    windowDraft !== baseline.openThrough ||
    !sameValues(dates, baseline.dates) ||
    !sameValues(months, baseline.months);
  const locked = pending || !initial;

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
    if (locked) return;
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
      const nextDates = result.dates ?? [];
      const nextMonths = result.months ?? [];
      const nextThrough = result.openThrough ?? '';
      setSlots({ dates: nextDates, months: nextMonths });
      setWindowDraft(nextThrough);
      setBaseline({ dates: nextDates, months: nextMonths, openThrough: nextThrough });
      setNotice('저장했습니다. 신청 달력에 반영됩니다.');
    } catch {
      setError('저장하지 못했습니다.');
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="closed-board" onSubmit={save}>
      <header className="adm-main__hd">
        <h1 className="adm-main__title">불가 일정</h1>
        <p className="adm-main__sub">
          신청자가 고를 수 있는 기간과, 그 안에서 빼 둘 날을 정합니다.
        </p>
      </header>

      {error ? (
        <p className="adm-settings__feedback adm-settings__feedback--err" role="alert">
          {error}
        </p>
      ) : null}
      {notice ? (
        <p className="adm-settings__feedback adm-settings__feedback--ok" role="status">
          {notice}
        </p>
      ) : null}

      <section className="adm-settings__card closed-board__card">
        <div className="adm-settings__card-hd">
          <h2 className="adm-settings__card-title">신청 달력이 열리는 기간</h2>
          <p className="adm-settings__card-desc">
            신청자는 이번 달부터 마지막 달까지만 희망 진행일을 볼 수 있습니다.
          </p>
        </div>
        <div className="adm-settings__card-bd">
          <div className="closed-board__range">
            <div className="closed-board__bound">
              <span className="closed-board__kicker">시작</span>
              <strong>{formatMonthLabel(earliest)}</strong>
              <span>이번 달부터 열립니다.</span>
            </div>
            <span className="closed-board__arrow" aria-hidden="true">
              →
            </span>
            <div className="closed-board__bound">
              <span className="closed-board__kicker" id="calendar-open-through-label">
                마지막 달
              </span>
              <OpenThroughFields
                earliest={earliest}
                value={windowDraft}
                disabled={locked}
                onChange={(next) => {
                  setNotice('');
                  setWindowDraft(next);
                }}
              />
              <span>
                {windowDraft
                  ? `${formatMonthLabel(windowDraft)}까지 보입니다.`
                  : '제한 없음이면 미래로 계속 넘길 수 있습니다.'}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="adm-settings__card closed-board__card">
        <div className="adm-settings__card-hd">
          <h2 className="adm-settings__card-title">막을 날짜</h2>
          <p className="adm-settings__card-desc">
            날짜를 누르면 막히고, 다시 누르면 풀립니다. 저장하기 전에는 신청 화면에 반영되지 않습니다.
          </p>
        </div>
        <div className="closed-board__split">
          <div className="closed-board__cal">
            <MonthBoard
              year={cursor.year}
              month={cursor.month}
              labelId="closed-dates-month"
              prevDisabled={prevDisabled || locked}
              prevContent={<Chevron direction="prev" />}
              nextContent={<Chevron direction="next" />}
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
                const todayMark = iso === today ? ' date-cal__day--today' : '';
                return (
                  <button
                    type="button"
                    className={`date-cal__day${closed ? ' date-cal__day--closed' : ''}${todayMark}`}
                    aria-pressed={closed}
                    aria-label={`${formatDayLabel(iso)}${closed ? ', 막힘' : ''}`}
                    disabled={locked || monthClosed}
                    onClick={() => toggleDate(iso)}
                  >
                    {day}
                  </button>
                );
              }}
            />
            <ul className="closed-board__legend">
              <li>
                <span className="closed-board__swatch" />
                받을 수 있음
              </li>
              <li>
                <span className="closed-board__swatch closed-board__swatch--closed" />
                막힘
              </li>
              <li>
                <span className="closed-board__swatch closed-board__swatch--today" />
                오늘
              </li>
            </ul>
            <button
              type="button"
              className={`closed-board__month${monthClosed ? ' closed-board__month--on' : ''}`}
              aria-pressed={monthClosed}
              disabled={locked}
              onClick={() => toggleMonth(shownMonth)}
            >
              <span>
                <strong>{monthClosed ? `${formatMonthLabel(shownMonth)} 전체가 막혀 있습니다` : `${formatMonthLabel(shownMonth)}을 통째로 막기`}</strong>
                <small>
                  {monthClosed
                    ? '달을 열면 날짜를 하나씩 고를 수 있습니다.'
                    : '이 달의 모든 날을 희망 진행일에서 뺍니다.'}
                </small>
              </span>
              <span className="closed-board__switch" aria-hidden="true" />
            </button>
          </div>

          <aside className="closed-board__side">
            <h3 className="closed-board__side-title">막아 둔 일정</h3>
            {months.length === 0 && dates.length === 0 ? (
              <p className="closed-board__empty">아직 없습니다. 왼쪽 달력에서 날짜를 눌러 주세요.</p>
            ) : (
              <ul className="closed-board__chips">
                {months.map((value) => (
                  <li key={`month-${value}`}>
                    <button type="button" onClick={() => toggleMonth(value)} disabled={locked}>
                      {formatMonthLabel(value)} 전체
                      <span>해제</span>
                    </button>
                  </li>
                ))}
                {dates.map((value) => (
                  <li key={value}>
                    <button type="button" onClick={() => toggleDate(value)} disabled={locked}>
                      {formatDayLabel(value)}
                      <span>해제</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <p className="closed-board__count">
              막힌 월 {months.length}개 · 막힌 날짜 {dates.length}개
            </p>
          </aside>
        </div>
      </section>

      <div className="closed-board__bar">
        <p>{dirty ? '저장하지 않은 변경이 있습니다.' : '마지막 달과 불가 일정이 함께 저장됩니다.'}</p>
        <button type="submit" className="an-btn an-btn--primary" disabled={locked}>
          {pending ? '저장 중' : '저장'}
        </button>
      </div>
    </form>
  );
}
