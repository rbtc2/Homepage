import assert from 'node:assert/strict';
import test from 'node:test';
import {
  CLOSED_DATE_MESSAGE,
  isRealIsoDate,
  isRealMonth,
  isBeforeMonth,
  isBeyondOpenThrough,
  PREFERRED_PERIODS,
  normalizePreferredDates,
  preferredDateBlock,
  preferredDatesBlock,
  prepareClosedSelection,
  shiftYearMonth,
} from './program-closed-slots.mjs';

test('rejects calendar dates that do not exist', () => {
  assert.equal(isRealIsoDate('2026-02-31'), false);
  assert.equal(isRealIsoDate('2026-02-28'), true);
  assert.equal(isRealMonth('2026-00'), false);
  assert.equal(isRealMonth('2026-08'), true);
});

test('blocks past dates, closed dates, and closed months', () => {
  const slots = { dates: ['2026-12-25'], months: ['2026-08'] };
  assert.equal(preferredDateBlock('', slots, '2026-06-01'), null);
  assert.equal(preferredDateBlock('2026-02-31', slots, '2026-06-01'), 'invalid');
  assert.equal(preferredDateBlock('2026-05-01', slots, '2026-06-01'), 'past');
  assert.equal(preferredDateBlock('2026-12-25', slots, '2026-06-01'), 'closed');
  assert.equal(preferredDateBlock('2026-08-15', slots, '2026-06-01'), 'closed');
  assert.equal(preferredDateBlock('2026-09-01', slots, '2026-06-01'), null);
});

test('dates after the open-through month are closed', () => {
  const slots = { dates: [], months: [], openThrough: '2027-03' };
  assert.equal(preferredDateBlock('2027-03-31', slots, '2026-12-10'), null);
  assert.equal(preferredDateBlock('2027-04-01', slots, '2026-12-10'), 'closed');
  assert.equal(isBeyondOpenThrough('2027-03', '2027-03'), false);
  assert.equal(isBeyondOpenThrough('2027-04', '2027-03'), true);
  assert.equal(isBeyondOpenThrough('2028-01', null), false);
  assert.equal(isBeforeMonth('2026-11', '2026-12'), true);
  assert.equal(isBeforeMonth('2026-12', '2026-12'), false);
  assert.equal(isBeforeMonth('2027-01', '2026-12'), false);
});

test('preferred dates allow up to ten unique days', () => {
  const ten = Array.from({ length: 10 }, (_, index) => `2027-01-${String(index + 1).padStart(2, '0')}`);
  const asEntries = (dates) => dates.map((date) => ({ date, periods: [] }));
  assert.deepEqual(normalizePreferredDates(ten).dates, asEntries(ten));
  assert.equal(normalizePreferredDates([...ten, '2027-01-11']).ok, false);
  assert.deepEqual(normalizePreferredDates(['2027-01-02', '2027-01-02']).dates, asEntries(['2027-01-02']));
  assert.deepEqual(normalizePreferredDates('2027-01-03').dates[0], { date: '2027-01-03', periods: [] });
  assert.equal(normalizePreferredDates(['2027-02-31']).ok, false);
  assert.equal(preferredDatesBlock(['2027-03-31', '2027-04-01'], { dates: [], months: [], openThrough: '2027-03' }, '2026-12-10'), 'closed');
  assert.equal(preferredDatesBlock(['2027-03-31'], { dates: [], months: [], openThrough: '2027-03' }, '2026-12-10'), null);
});

test('each preferred date keeps morning, afternoon, and evening in that order', () => {
  const result = normalizePreferredDates([
    { date: '2027-01-03', periods: ['evening', 'morning', 'night'] },
    { date: '2027-01-03', periods: ['afternoon'] },
    { date: '2027-01-01', periods: [] },
  ]);
  assert.deepEqual(result.dates, [
    { date: '2027-01-01', periods: [] },
    { date: '2027-01-03', periods: ['morning', 'afternoon', 'evening'] },
  ]);
  assert.deepEqual(
    PREFERRED_PERIODS.map((item) => item.label),
    ['오전', '오후', '저녁']
  );
  assert.equal(
    preferredDatesBlock(
      [{ date: '2027-04-01', periods: ['morning'] }],
      { dates: [], months: [], openThrough: '2027-03' },
      '2026-12-10'
    ),
    'closed'
  );
});

test('month navigation crosses the year boundary', () => {
  assert.deepEqual(shiftYearMonth(2026, 12, 1), { year: 2027, month: 1 });
  assert.deepEqual(shiftYearMonth(2026, 1, -1), { year: 2025, month: 12 });
});

test('a closed month drops individual dates in that month', () => {
  const selection = prepareClosedSelection(
    ['2026-12-24', '2026-12-25', '2027-01-02'],
    ['2026-12']
  );
  assert.equal(selection.ok, true);
  assert.deepEqual(selection.dates, ['2027-01-02']);
  assert.deepEqual(selection.months, ['2026-12']);
  assert.equal(prepareClosedSelection(['2026-02-31'], []).ok, false);
});

test('closed date message is the submit rejection', () => {
  assert.equal(CLOSED_DATE_MESSAGE, '선택할 수 없는 희망 진행일입니다.');
});
