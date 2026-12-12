export const WEEKDAY_LABELS = ['일', '월', '화', '수', '목', '금', '토'];

export const CLOSED_DATE_MESSAGE = '선택할 수 없는 희망 진행일입니다.';

export const MAX_PREFERRED_DATES = 10;

export const PREFERRED_PERIODS = [
  { id: 'morning', label: '오전' },
  { id: 'afternoon', label: '오후' },
  { id: 'evening', label: '저녁' },
];

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const MONTH_RE = /^\d{4}-\d{2}$/;

function seoulParts(date) {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Seoul',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);
}

function partValue(parts, type) {
  return parts.find((part) => part.type === type)?.value ?? '';
}

export function seoulTodayIso(date = new Date()) {
  const parts = seoulParts(date);
  return `${partValue(parts, 'year')}-${partValue(parts, 'month')}-${partValue(parts, 'day')}`;
}

export function isRealIsoDate(value) {
  if (!DATE_RE.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  return (
    parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() === month - 1 &&
    parsed.getUTCDate() === day
  );
}

export function isRealMonth(value) {
  if (!MONTH_RE.test(value)) return false;
  const month = Number(value.slice(5, 7));
  return month >= 1 && month <= 12;
}

export function monthValue(year, month) {
  return `${year}-${String(month).padStart(2, '0')}`;
}

export function isBeyondOpenThrough(month, openThrough) {
  return isRealMonth(openThrough) && month > openThrough;
}

export function isBeforeMonth(month, earliest) {
  return isRealMonth(earliest) && isRealMonth(month) && month < earliest;
}

export function readCalendarRules(data) {
  return {
    dates: Array.isArray(data?.dates) ? data.dates.filter(isRealIsoDate) : [],
    months: Array.isArray(data?.months) ? data.months.filter(isRealMonth) : [],
    openThrough: isRealMonth(data?.openThrough) ? data.openThrough : null,
  };
}

export function preferredDateBlock(value, slots, todayIso) {
  if (!value) return null;
  if (!isRealIsoDate(value)) return 'invalid';
  if (value < todayIso) return 'past';
  const dates = slots?.dates ?? [];
  const months = slots?.months ?? [];
  if (dates.includes(value) || months.includes(value.slice(0, 7))) return 'closed';
  if (isBeyondOpenThrough(value.slice(0, 7), slots?.openThrough)) return 'closed';
  return null;
}

export function preferredDateIso(entry) {
  if (typeof entry === 'string') return entry;
  if (entry && typeof entry.date === 'string') return entry.date;
  return '';
}

function normalizePeriods(periods) {
  if (!Array.isArray(periods)) return [];
  return PREFERRED_PERIODS.map((item) => item.id).filter((id) => periods.includes(id));
}

export function normalizePreferredDates(input) {
  if (input == null || input === '') return { ok: true, dates: [] };
  const raw = Array.isArray(input) ? input : typeof input === 'string' ? [input] : null;
  if (!raw) return { ok: false, error: '희망 진행일을 다시 선택해 주세요.' };
  if (raw.length > MAX_PREFERRED_DATES) {
    return { ok: false, error: '희망 진행일은 10개까지 선택할 수 있습니다.' };
  }
  const byDate = new Map();
  for (const item of raw) {
    const date = preferredDateIso(item);
    if (!isRealIsoDate(date)) {
      return { ok: false, error: '희망 진행일을 다시 선택해 주세요.' };
    }
    const periods = normalizePeriods(typeof item === 'string' ? [] : item.periods);
    const current = byDate.get(date) ?? [];
    byDate.set(date, normalizePeriods([...current, ...periods]));
  }
  const dates = [...byDate.entries()]
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([date, periods]) => ({ date, periods }));
  return { ok: true, dates };
}

export function preferredDatesBlock(entries, slots, todayIso) {
  const list = Array.isArray(entries) ? entries : [];
  for (const entry of list) {
    const block = preferredDateBlock(preferredDateIso(entry), slots, todayIso);
    if (block) return block;
  }
  return null;
}

export function buildMonthCells(year, month) {
  const first = new Date(Date.UTC(year, month - 1, 1));
  const blanks = first.getUTCDay();
  const count = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const cells = Array.from({ length: blanks }, () => null);
  for (let day = 1; day <= count; day += 1) {
    const monthText = String(month).padStart(2, '0');
    const dayText = String(day).padStart(2, '0');
    cells.push(`${year}-${monthText}-${dayText}`);
  }
  return cells;
}

export function shiftYearMonth(year, month, delta) {
  const next = new Date(Date.UTC(year, month - 1 + delta, 1));
  return { year: next.getUTCFullYear(), month: next.getUTCMonth() + 1 };
}

export function normalizeClosedSlots(rows) {
  const dates = [];
  const months = [];
  for (const row of rows ?? []) {
    if (row?.kind === 'date' && isRealIsoDate(row.value)) dates.push(row.value);
    if (row?.kind === 'month' && isRealMonth(row.value)) months.push(row.value);
  }
  dates.sort();
  months.sort();
  return { dates, months };
}

export function prepareClosedSelection(dates, months) {
  if (!Array.isArray(dates) || !Array.isArray(months)) {
    return { ok: false, error: '일정을 다시 선택해 주세요.' };
  }
  if (dates.some((value) => !isRealIsoDate(value)) || months.some((value) => !isRealMonth(value))) {
    return { ok: false, error: '날짜를 다시 선택해 주세요.' };
  }
  const nextMonths = [...new Set(months)].sort();
  const closedMonths = new Set(nextMonths);
  const nextDates = [...new Set(dates.filter((value) => !closedMonths.has(value.slice(0, 7))))].sort();
  return { ok: true, dates: nextDates, months: nextMonths };
}
