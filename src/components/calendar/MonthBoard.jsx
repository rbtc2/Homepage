import { WEEKDAY_LABELS, buildMonthCells } from '@/lib/program-closed-slots.mjs';

export function MonthBoard({
  year,
  month,
  onPrev,
  onNext,
  prevDisabled = false,
  nextDisabled = false,
  prevContent = '이전 달',
  nextContent = '다음 달',
  renderDay,
  labelId,
}) {
  const cells = buildMonthCells(year, month);

  return (
    <div className="date-cal">
      <div className="date-cal__nav">
        <button
          type="button"
          className="date-cal__nav-btn"
          onClick={onPrev}
          disabled={prevDisabled}
          aria-label="이전 달"
        >
          {prevContent}
        </button>
        <p className="date-cal__title" id={labelId}>
          {year}년 {month}월
        </p>
        <button
          type="button"
          className="date-cal__nav-btn"
          onClick={onNext}
          disabled={nextDisabled}
          aria-label="다음 달"
        >
          {nextContent}
        </button>
      </div>
      <div className="date-cal__grid" role="grid" aria-labelledby={labelId}>
        {WEEKDAY_LABELS.map((label) => (
          <div key={label} className="date-cal__dow" role="columnheader">
            {label}
          </div>
        ))}
        {cells.map((iso, index) =>
          iso ? (
            <div key={iso} className="date-cal__cell" role="gridcell">
              {renderDay(iso)}
            </div>
          ) : (
            <div key={`blank-${year}-${month}-${index}`} className="date-cal__blank" />
          )
        )}
      </div>
    </div>
  );
}
