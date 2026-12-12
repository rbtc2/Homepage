'use client';

import { useState } from 'react';
import { regionSidos } from '@/lib/kr-regions.mjs';
import {
  LESSON_PRICE_OPTIONS,
  quoteRulesDraft,
  quoteRulesFromDraft,
} from '@/lib/program-quote-rules.mjs';
import { saveQuoteSettings } from '../actions';

const SIDO_OPTIONS = regionSidos();
const krw = new Intl.NumberFormat('ko-KR');

function digits(value, max) {
  return String(value ?? '').replace(/\D/g, '').slice(0, max);
}

function sameDraft(left, right) {
  return JSON.stringify(left) === JSON.stringify(right);
}

function moneyText(value) {
  if (!/^\d+$/.test(String(value ?? ''))) return '';
  return `${krw.format(Number(value))}원`;
}

function lessonRange(tier) {
  if (!tier.min) return '시작 인원을 입력해 주세요.';
  const start = `${krw.format(Number(tier.min))}명부터`;
  if (!tier.max) return start;
  return `${start} ${krw.format(Number(tier.max))}명까지`;
}

function lessonPreview(tier) {
  const price = moneyText(tier.unitPrice);
  if (!price) return '단가를 입력해 주세요.';
  return `참여 인원 × ${price}`;
}

function nextBandHint(tiers) {
  const last = tiers[tiers.length - 1];
  if (tiers.length >= 8) return '구간은 8칸까지입니다.';
  if (last?.max) return `${krw.format(Number(last.max) + 1)}명부터 시작하는 구간을 더합니다.`;
  return '끝 인원을 정하면 다음 시작 인원이 이어집니다.';
}

function RuleCard({ title, detail, detailWarn, hint, hintWarn, warn, onRemove, children }) {
  return (
    <article className={`quote-rules__rule${warn ? ' quote-rules__rule--warn' : ''}`}>
      <header className="quote-rules__rule-hd">
        <div>
          <strong className={/입력해 주세요\.$|고르세요$/.test(title) ? 'is-warn' : undefined}>{title}</strong>
          <small className={detailWarn ? 'is-warn' : undefined}>{detail}</small>
          {hint ? <em className={hintWarn ? 'is-warn' : undefined}>{hint}</em> : null}
        </div>
        {onRemove ? (
          <button type="button" className="quote-rules__remove" onClick={onRemove}>
            삭제
          </button>
        ) : null}
      </header>
      {children}
    </article>
  );
}

function NumberField({ label, suffix, value, placeholder, ariaLabel, missing, disabled, onChange, maxDigits }) {
  return (
    <label className={`quote-rules__field${missing ? ' quote-rules__field--missing' : ''}`}>
      <span>{label}</span>
      <span className="quote-rules__control">
        <input
          inputMode="numeric"
          value={value}
          placeholder={placeholder}
          aria-label={ariaLabel}
          aria-invalid={missing || undefined}
          disabled={disabled}
          onChange={(event) => onChange(digits(event.target.value, maxDigits))}
        />
        <span>{suffix}</span>
      </span>
    </label>
  );
}

function NoteToggle({ pressed, disabled, label, onToggle, children }) {
  return (
    <>
      <button
        type="button"
        className={`quote-rules__toggle${pressed ? ' quote-rules__toggle--on' : ''}`}
        aria-pressed={pressed}
        disabled={disabled}
        onClick={onToggle}
      >
        <span>
          <strong>안내 문구</strong>
          <small>{label}</small>
        </span>
        <span className="quote-rules__switch" aria-hidden="true" />
      </button>
      {children}
    </>
  );
}

function LessonBands({ lesson, tiers, disabled, onChange }) {
  function update(index, patch) {
    onChange(tiers.map((tier, tierIndex) => (tierIndex === index ? { ...tier, ...patch } : tier)));
  }

  function add() {
    const last = tiers[tiers.length - 1];
    const nextMin = last?.max ? String(Number(last.max) + 1) : '';
    onChange([...tiers, { min: nextMin, max: '', unitPrice: '', noteOn: false, note: '' }]);
  }

  return (
    <section className="quote-rules__lesson" aria-labelledby={`lesson-${lesson.id}`}>
      <h3 id={`lesson-${lesson.id}`}>{lesson.label}</h3>
      <ul className="quote-rules__stack">
        {tiers.map((tier, index) => {
          const note = tier.note.trim();
          const missingPrice = !tier.unitPrice;
          const missingNote = tier.noteOn && !note;
          return (
            <li key={`${lesson.id}-${index}`}>
              <RuleCard
                title={lessonRange(tier)}
                detail={lessonPreview(tier)}
                detailWarn={missingPrice}
                hint={tier.noteOn ? (note || '안내 문구를 입력해 주세요.') : ''}
                hintWarn={missingNote}
                warn={!tier.min || missingPrice || missingNote}
                onRemove={tiers.length > 1 && !disabled ? () => onChange(tiers.filter((_, tierIndex) => tierIndex !== index)) : null}
              >
                <div className="quote-rules__fields">
                  <NumberField
                    label="시작"
                    suffix="명"
                    value={tier.min}
                    ariaLabel={`${lesson.label} ${index + 1}구간 시작 인원`}
                    missing={!tier.min}
                    disabled={disabled}
                    maxDigits={4}
                    onChange={(min) => update(index, { min })}
                  />
                  <NumberField
                    label="끝"
                    suffix="명"
                    value={tier.max}
                    placeholder="없음"
                    ariaLabel={`${lesson.label} ${index + 1}구간 끝 인원`}
                    disabled={disabled}
                    maxDigits={4}
                    onChange={(max) => update(index, { max })}
                  />
                  <NumberField
                    label="단가"
                    suffix="원"
                    value={tier.unitPrice}
                    ariaLabel={`${lesson.label} ${index + 1}구간 단가`}
                    missing={missingPrice}
                    disabled={disabled}
                    maxDigits={8}
                    onChange={(unitPrice) => update(index, { unitPrice })}
                  />
                </div>
                <NoteToggle
                  pressed={tier.noteOn}
                  disabled={disabled}
                  label="켜면 견적 내용 아래에 적은 문장이 붙습니다."
                  onToggle={() => update(index, {
                    noteOn: !tier.noteOn,
                    note: tier.noteOn ? '' : tier.note,
                  })}
                >
                  {tier.noteOn ? (
                    <input
                      className={`quote-rules__note${missingNote ? ' quote-rules__note--missing' : ''}`}
                      value={tier.note}
                      maxLength={80}
                      placeholder="*10명 이상 금액 적용"
                      aria-label={`${lesson.label} ${index + 1}구간 안내 문구`}
                      aria-invalid={missingNote || undefined}
                      disabled={disabled}
                      onChange={(event) => update(index, { note: event.target.value })}
                    />
                  ) : null}
                </NoteToggle>
              </RuleCard>
            </li>
          );
        })}
      </ul>
      <button
        type="button"
        className="quote-rules__add"
        onClick={add}
        disabled={disabled || tiers.length >= 8}
      >
        <span>
          <strong>구간 추가</strong>
          <small>{nextBandHint(tiers)}</small>
        </span>
      </button>
    </section>
  );
}

function venueCeiling(tiers) {
  return tiers.reduce((top, tier) => {
    const max = /^\d+$/.test(tier.max) ? Number(tier.max) : 0;
    return max > top ? max : top;
  }, 0);
}

function VenueBeyond({ tiers, beyond, disabled, onChange }) {
  const ceiling = venueCeiling(tiers);
  const from = ceiling ? `${krw.format(ceiling + 1)}명부터` : '';
  const rate = beyond?.mode === 'rate';
  const price = moneyText(beyond?.unitPrice);
  const note = String(beyond?.note ?? '').trim();
  const missingNote = rate && beyond.noteOn && !note;
  const missingPrice = rate && !price;

  return (
    <RuleCard
      title={from || '다음 인원'}
      detail={
        !from
          ? '인원 상한을 입력해 주세요.'
          : rate
            ? (price ? `참여 인원 × ${price}` : '단가를 입력해 주세요.')
            : '이 인원은 신청서에 적을 수 없습니다.'
      }
      detailWarn={!from || missingPrice}
      hint={rate && beyond.noteOn ? (note || '안내 문구를 입력해 주세요.') : ''}
      hintWarn={missingNote}
      warn={!from || missingPrice || missingNote}
    >
      <div className="quote-rules__modes" role="group" aria-label="다음 인원 계산">
        <button
          type="button"
          className={`quote-rules__toggle${!rate ? ' quote-rules__toggle--on' : ''}`}
          aria-pressed={!rate}
          disabled={disabled || !from}
          onClick={() => onChange({ mode: 'block' })}
        >
          <span>
            <strong>입력 제한</strong>
            <small>{from ? `${from}는 숫자를 받지 않습니다.` : '마지막 인원을 정한 뒤 고릅니다.'}</small>
          </span>
        </button>
        <button
          type="button"
          className={`quote-rules__toggle${rate ? ' quote-rules__toggle--on' : ''}`}
          aria-pressed={rate}
          disabled={disabled || !from}
          onClick={() => onChange({ mode: 'rate' })}
        >
          <span>
            <strong>단가 적용</strong>
            <small>{from ? `${from}는 인원 수에 단가를 곱합니다.` : '마지막 인원을 정한 뒤 고릅니다.'}</small>
          </span>
        </button>
      </div>
      {rate ? (
        <>
          <div className="quote-rules__fields quote-rules__fields--area">
            <NumberField
              label="단가"
              suffix="원"
              value={beyond.unitPrice}
              ariaLabel="넘는 인원 단가"
              missing={missingPrice}
              disabled={disabled}
              maxDigits={8}
              onChange={(unitPrice) => onChange({ unitPrice })}
            />
          </div>
          <NoteToggle
            pressed={beyond.noteOn}
            disabled={disabled}
            label="켜면 견적 내용 아래에 적은 문장이 붙습니다."
            onToggle={() => onChange({
              noteOn: !beyond.noteOn,
              note: beyond.noteOn ? '' : beyond.note,
            })}
          >
            {beyond.noteOn ? (
              <input
                className={`quote-rules__note${missingNote ? ' quote-rules__note--missing' : ''}`}
                value={beyond.note}
                maxLength={80}
                placeholder="*30명 초과 단가 적용"
                aria-label="넘는 인원 안내 문구"
                aria-invalid={missingNote || undefined}
                disabled={disabled}
                onChange={(event) => onChange({ note: event.target.value })}
              />
            ) : null}
          </NoteToggle>
        </>
      ) : null}
    </RuleCard>
  );
}

export default function QuoteRulesEditor({ initial }) {
  const starting = initial ? quoteRulesDraft(initial.editorRules ?? initial.rules) : null;
  const [draft, setDraft] = useState(starting);
  const [baseline, setBaseline] = useState(starting);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState(() => (
    initial?.editorRules
      ? '단가가 비어 있는 구간은 저장하기 전까지 기본 금액으로 계산됩니다.'
      : ''
  ));

  if (!draft) {
    return (
      <div className="quote-rules">
        <header className="adm-main__hd">
          <h1 className="adm-main__title">견적 규칙</h1>
        </header>
        <p className="adm-settings__feedback adm-settings__feedback--err" role="alert">
          견적 규칙을 불러오지 못했습니다.
        </p>
      </div>
    );
  }

  const dirty = !sameDraft(draft, baseline);

  function commit(updater) {
    setNotice('');
    setError('');
    setDraft(updater);
  }

  function updateLesson(lessonId, tiers) {
    commit((prev) => ({
      ...prev,
      lessons: { ...prev.lessons, [lessonId]: tiers },
    }));
  }

  function updateArea(index, patch) {
    commit((prev) => ({
      ...prev,
      transport: {
        ...prev.transport,
        areas: prev.transport.areas.map((area, areaIndex) => (
          areaIndex === index ? { ...area, ...patch } : area
        )),
      },
    }));
  }

  function updateVenue(index, patch) {
    commit((prev) => ({
      ...prev,
      venueBooking: {
        ...prev.venueBooking,
        tiers: prev.venueBooking.tiers.map((tier, tierIndex) => (
          tierIndex === index ? { ...tier, ...patch } : tier
        )),
      },
    }));
  }

  function updateBeyond(patch) {
    commit((prev) => ({
      ...prev,
      venueBooking: {
        ...prev.venueBooking,
        beyond: { ...prev.venueBooking.beyond, ...patch },
      },
    }));
  }

  async function save(event) {
    event.preventDefault();
    if (pending) return;
    const prepared = quoteRulesFromDraft(draft);
    if (!prepared.ok) {
      setNotice('');
      setError(prepared.error);
      return;
    }
    setPending(true);
    setError('');
    setNotice('');
    try {
      const result = await saveQuoteSettings(draft);
      if (!result?.ok) {
        setError(result?.error || '저장하지 못했습니다.');
        return;
      }
      const next = quoteRulesDraft(result.rules);
      setDraft(next);
      setBaseline(next);
      setNotice('저장했습니다. 다음 신청 견적에 반영됩니다.');
    } catch {
      setError('저장하지 못했습니다.');
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="quote-rules" onSubmit={save}>
      <header className="adm-main__hd">
        <h1 className="adm-main__title">견적 규칙</h1>
        <p className="adm-main__sub">
          신청자가 고르는 수업, 지역, 장소에 따라 견적에 더해지는 금액을 정합니다.
        </p>
      </header>

      {!initial.persisted ? (
        <p className="adm-settings__feedback" role="status">
          아직 저장된 규칙이 없어 기본 금액을 보여 드립니다. 저장하면 신청 견적에 이 금액이 쓰입니다.
        </p>
      ) : null}
      {error ? (
        <p className="adm-settings__feedback adm-settings__feedback--err" role="alert">{error}</p>
      ) : null}
      {notice ? (
        <p className="adm-settings__feedback adm-settings__feedback--ok" role="status">{notice}</p>
      ) : null}

      <section className="adm-settings__card">
        <div className="adm-settings__card-hd">
          <h2 className="adm-settings__card-title">수업 단가</h2>
          <p className="adm-settings__card-desc">
            120분과 180분 단가를 각각 확인합니다. 끝 인원은 포함되고, 비우면 그 수부터 끝까지입니다.
          </p>
        </div>
        <div className="adm-settings__card-bd">
          <div className="quote-rules__lessons">
            {LESSON_PRICE_OPTIONS.map((lesson) => (
              <LessonBands
                key={lesson.id}
                lesson={lesson}
                tiers={draft.lessons[lesson.id]}
                disabled={pending}
                onChange={(tiers) => updateLesson(lesson.id, tiers)}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="adm-settings__card">
        <div className="adm-settings__card-hd">
          <h2 className="adm-settings__card-title">지역 교통비</h2>
          <p className="adm-settings__card-desc">
            고른 시·도의 교통비가 견적에 한 번 더해집니다. 인원수와는 따로입니다.
          </p>
        </div>
        <div className="adm-settings__card-bd">
          <ul className="quote-rules__stack">
            {draft.transport.areas.map((area, index) => {
              const used = new Set(
                draft.transport.areas
                  .map((item) => item.sido)
                  .filter((sido) => sido && sido !== area.sido)
              );
              const amount = moneyText(area.amount);
              return (
                <li key={`area-${index}`}>
                  <RuleCard
                    title={area.sido || '지역을 고르세요'}
                    detail={amount ? `${amount}이 견적에 한 번 더해집니다.` : '금액을 입력해 주세요.'}
                    detailWarn={!amount}
                    warn={!area.sido || !area.amount}
                    onRemove={pending ? null : () => commit((prev) => ({
                      ...prev,
                      transport: {
                        ...prev.transport,
                        areas: prev.transport.areas.filter((_, areaIndex) => areaIndex !== index),
                      },
                    }))}
                  >
                    <div className="quote-rules__fields quote-rules__fields--area">
                      <label className={`quote-rules__field${!area.sido ? ' quote-rules__field--missing' : ''}`}>
                        <span>지역</span>
                        <select
                          value={area.sido}
                          aria-label={`${index + 1}번 교통비 지역`}
                          aria-invalid={!area.sido || undefined}
                          disabled={pending}
                          onChange={(event) => updateArea(index, { sido: event.target.value })}
                        >
                          <option value="">지역 선택</option>
                          {SIDO_OPTIONS.filter((sido) => !used.has(sido)).map((sido) => (
                            <option key={sido} value={sido}>{sido}</option>
                          ))}
                        </select>
                      </label>
                      <NumberField
                        label="금액"
                        suffix="원"
                        value={area.amount}
                        ariaLabel={`${area.sido || '선택 전'} 교통비`}
                        missing={!area.amount}
                        disabled={pending}
                        maxDigits={8}
                        onChange={(next) => updateArea(index, { amount: next })}
                      />
                    </div>
                  </RuleCard>
                </li>
              );
            })}
          </ul>
          <button
            type="button"
            className="quote-rules__add"
            disabled={pending || draft.transport.areas.length >= 20}
            onClick={() => commit((prev) => ({
              ...prev,
              transport: {
                ...prev.transport,
                areas: [...prev.transport.areas, { sido: '', amount: '' }],
              },
            }))}
          >
            <span>
              <strong>지역 추가</strong>
              <small>
                {draft.transport.areas.length >= 20
                  ? '지역은 20곳까지입니다.'
                  : '시·도를 하나 더 둡니다.'}
              </small>
            </span>
          </button>
          <RuleCard
            title="이외 지역"
            detail={
              moneyText(draft.transport.fallbackAmount)
                ? `${moneyText(draft.transport.fallbackAmount)}이 견적에 한 번 더해집니다.`
                : '금액을 입력해 주세요.'
            }
            detailWarn={!draft.transport.fallbackAmount}
            warn={!draft.transport.fallbackAmount}
          >
            <div className="quote-rules__fields">
              <NumberField
                label="금액"
                suffix="원"
                value={draft.transport.fallbackAmount}
                ariaLabel="이외 지역 교통비"
                missing={!draft.transport.fallbackAmount}
                disabled={pending}
                maxDigits={8}
                onChange={(fallbackAmount) => commit((prev) => ({
                  ...prev,
                  transport: { ...prev.transport, fallbackAmount },
                }))}
              />
            </div>
          </RuleCard>
        </div>
      </section>

      <section className="adm-settings__card">
        <div className="adm-settings__card-hd">
          <h2 className="adm-settings__card-title">장소 대관</h2>
          <p className="adm-settings__card-desc">
            월드라이츠가 장소를 예약할 때의 단가입니다. 견적 내용은 참여 인원 × 단가입니다. 그 외 장소는 추가 비용이 없습니다.
          </p>
        </div>
        <div className="adm-settings__card-bd">
          <ul className="quote-rules__stack">
            {draft.venueBooking.tiers.map((tier, index) => {
              const price = moneyText(tier.unitPrice);
              const note = String(tier.note ?? '').trim();
              const missingNote = tier.noteOn && !note;
              const title = tier.max ? `${krw.format(Number(tier.max))}명까지` : '인원을 입력해 주세요.';
              return (
                <li key={`venue-${index}`}>
                  <RuleCard
                    title={title}
                    detail={price ? `참여 인원 × ${price}` : '단가를 입력해 주세요.'}
                    detailWarn={!price}
                    hint={tier.noteOn ? (note || '안내 문구를 입력해 주세요.') : ''}
                    hintWarn={missingNote}
                    warn={!tier.max || !price || missingNote}
                    onRemove={draft.venueBooking.tiers.length > 1 && !pending ? () => commit((prev) => ({
                      ...prev,
                      venueBooking: {
                        ...prev.venueBooking,
                        tiers: prev.venueBooking.tiers.filter((_, tierIndex) => tierIndex !== index),
                      },
                    })) : null}
                  >
                    <div className="quote-rules__fields quote-rules__fields--area">
                      <NumberField
                        label="인원"
                        suffix="명까지"
                        value={tier.max}
                        ariaLabel={`${index + 1}번 대관 인원`}
                        missing={!tier.max}
                        disabled={pending}
                        maxDigits={4}
                        onChange={(max) => updateVenue(index, { max })}
                      />
                      <NumberField
                        label="단가"
                        suffix="원"
                        value={tier.unitPrice}
                        ariaLabel={`${index + 1}번 대관 단가`}
                        missing={!price}
                        disabled={pending}
                        maxDigits={8}
                        onChange={(unitPrice) => updateVenue(index, { unitPrice })}
                      />
                    </div>
                    <NoteToggle
                      pressed={tier.noteOn}
                      disabled={pending}
                      label="켜면 견적 내용 아래에 적은 문장이 붙습니다."
                      onToggle={() => updateVenue(index, {
                        noteOn: !tier.noteOn,
                        note: tier.noteOn ? '' : tier.note,
                      })}
                    >
                      {tier.noteOn ? (
                        <input
                          className={`quote-rules__note${missingNote ? ' quote-rules__note--missing' : ''}`}
                          value={tier.note}
                          maxLength={80}
                          placeholder="*10명 이상 금액 적용"
                          aria-label={`${index + 1}번 대관 안내 문구`}
                          aria-invalid={missingNote || undefined}
                          disabled={pending}
                          onChange={(event) => updateVenue(index, { note: event.target.value })}
                        />
                      ) : null}
                    </NoteToggle>
                  </RuleCard>
                </li>
              );
            })}
          </ul>
          <button
            type="button"
            className="quote-rules__add"
            disabled={pending || draft.venueBooking.tiers.length >= 8}
            onClick={() => commit((prev) => ({
              ...prev,
              venueBooking: {
                ...prev.venueBooking,
                tiers: [...prev.venueBooking.tiers, { max: '', unitPrice: '', noteOn: false, note: '' }],
              },
            }))}
          >
            <span>
              <strong>구간 추가</strong>
              <small>
                {draft.venueBooking.tiers.length >= 8
                  ? '구간은 8칸까지입니다.'
                  : '더 많은 인원의 대관 단가를 더합니다.'}
              </small>
            </span>
          </button>
          <VenueBeyond
            tiers={draft.venueBooking.tiers}
            beyond={draft.venueBooking.beyond}
            disabled={pending}
            onChange={updateBeyond}
          />
        </div>
      </section>

      <div className="closed-board__bar">
        <p>{dirty ? '저장하지 않은 변경이 있습니다.' : '저장하면 다음 신청 견적에 반영됩니다.'}</p>
        <button type="submit" className="an-btn an-btn--primary" disabled={pending}>
          {pending ? '저장 중' : '저장'}
        </button>
      </div>
    </form>
  );
}
