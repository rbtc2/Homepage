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

function digits(value, max) {
  return String(value ?? '').replace(/\D/g, '').slice(0, max);
}

function sameDraft(left, right) {
  return JSON.stringify(left) === JSON.stringify(right);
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

  function remove(index) {
    if (tiers.length === 1) return;
    onChange(tiers.filter((_, tierIndex) => tierIndex !== index));
  }

  return (
    <fieldset className="quote-rules__lesson" disabled={disabled}>
      <legend>{lesson.label}</legend>
      <ul>
        {tiers.map((tier, index) => (
          <li key={`${lesson.id}-${index}`} className="quote-rules__band">
            <label>
              <span>시작</span>
              <input
                inputMode="numeric"
                value={tier.min}
                aria-label={`${lesson.label} ${index + 1}구간 시작 인원`}
                onChange={(event) => update(index, { min: digits(event.target.value, 4) })}
              />
              <span>명부터</span>
            </label>
            <label>
              <span>끝</span>
              <input
                inputMode="numeric"
                value={tier.max}
                placeholder="없음"
                aria-label={`${lesson.label} ${index + 1}구간 끝 인원`}
                onChange={(event) => update(index, { max: digits(event.target.value, 4) })}
              />
              <span>명까지</span>
            </label>
            <label>
              <span>단가</span>
              <input
                inputMode="numeric"
                value={tier.unitPrice}
                aria-label={`${lesson.label} ${index + 1}구간 단가`}
                onChange={(event) => update(index, { unitPrice: digits(event.target.value, 8) })}
              />
              <span>원</span>
            </label>
            <label className="quote-rules__manual">
              <input
                type="checkbox"
                checked={tier.noteOn}
                onChange={(event) => update(index, {
                  noteOn: event.target.checked,
                  note: event.target.checked ? tier.note : '',
                })}
              />
              안내 문구
            </label>
            {tier.noteOn ? (
              <input
                className="quote-rules__note"
                value={tier.note}
                maxLength={80}
                placeholder="*10명 이상 금액 적용"
                aria-label={`${lesson.label} ${index + 1}구간 안내 문구`}
                onChange={(event) => update(index, { note: event.target.value })}
              />
            ) : null}
            <button type="button" onClick={() => remove(index)} disabled={tiers.length === 1}>
              삭제
            </button>
          </li>
        ))}
      </ul>
      <button type="button" className="quote-rules__add" onClick={add} disabled={tiers.length >= 8}>
        구간 추가
      </button>
    </fieldset>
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

  function updateLesson(lessonId, tiers) {
    setDraft((prev) => ({
      ...prev,
      lessons: { ...prev.lessons, [lessonId]: tiers },
    }));
  }

  function updateArea(index, patch) {
    setDraft((prev) => ({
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
    setDraft((prev) => ({
      ...prev,
      venueBooking: {
        tiers: prev.venueBooking.tiers.map((tier, tierIndex) => (
          tierIndex === index ? { ...tier, ...patch } : tier
        )),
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
            120분과 180분은 인원 구간마다 1인 단가를 따로 둡니다. 견적서 내용에는 참여 인원 × 단가로 적힙니다. 끝 인원을 비우면 그 수부터 끝까지이고, 끝 인원은 포함됩니다. 안내 문구를 켜면 그 구간의 견적에 적은 문장이 함께 나갑니다.
          </p>
        </div>
        <div className="adm-settings__card-bd">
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
      </section>

      <section className="adm-settings__card">
        <div className="adm-settings__card-hd">
          <h2 className="adm-settings__card-title">지역 교통비</h2>
          <p className="adm-settings__card-desc">
            고른 시·도의 교통비가 견적에 한 번 더해집니다. 인원수와는 따로입니다. 목록에 없는 지역은 이외 지역 금액을 씁니다.
          </p>
        </div>
        <div className="adm-settings__card-bd">
          <ul className="quote-rules__areas">
            {draft.transport.areas.map((area, index) => {
              const used = new Set(
                draft.transport.areas
                  .map((item) => item.sido)
                  .filter((sido) => sido && sido !== area.sido)
              );
              return (
                <li key={`area-${index}`}>
                  <select
                    value={area.sido}
                    aria-label={`${index + 1}번 교통비 지역`}
                    disabled={pending}
                    onChange={(event) => updateArea(index, { sido: event.target.value })}
                  >
                    <option value="">지역 선택</option>
                    {SIDO_OPTIONS.filter((sido) => !used.has(sido)).map((sido) => (
                      <option key={sido} value={sido}>{sido}</option>
                    ))}
                  </select>
                  <label>
                    <input
                      inputMode="numeric"
                      value={area.amount}
                      aria-label={`${area.sido || '선택 전'} 교통비`}
                      disabled={pending}
                      onChange={(event) => updateArea(index, { amount: digits(event.target.value, 8) })}
                    />
                    <span>원</span>
                  </label>
                  <button
                    type="button"
                    disabled={pending}
                    onClick={() => setDraft((prev) => ({
                      ...prev,
                      transport: {
                        ...prev.transport,
                        areas: prev.transport.areas.filter((_, areaIndex) => areaIndex !== index),
                      },
                    }))}
                  >
                    삭제
                  </button>
                </li>
              );
            })}
          </ul>
          <button
            type="button"
            className="quote-rules__add"
            disabled={pending || draft.transport.areas.length >= 20}
            onClick={() => setDraft((prev) => ({
              ...prev,
              transport: {
                ...prev.transport,
                areas: [...prev.transport.areas, { sido: '', amount: '' }],
              },
            }))}
          >
            지역 추가
          </button>
          <label className="quote-rules__fallback">
            <span>이외 지역</span>
            <input
              inputMode="numeric"
              value={draft.transport.fallbackAmount}
              aria-label="이외 지역 교통비"
              disabled={pending}
              onChange={(event) => setDraft((prev) => ({
                ...prev,
                transport: { ...prev.transport, fallbackAmount: digits(event.target.value, 8) },
              }))}
            />
            <span>원</span>
          </label>
        </div>
      </section>

      <section className="adm-settings__card">
        <div className="adm-settings__card-hd">
          <h2 className="adm-settings__card-title">장소 대관</h2>
          <p className="adm-settings__card-desc">
            월드라이츠가 장소를 예약할 때의 금액입니다. 가장 큰 인원을 넘으면 별도 안내입니다. 그 외 장소는 추가 비용이 없습니다.
          </p>
        </div>
        <div className="adm-settings__card-bd">
          <ul className="quote-rules__venues">
            {draft.venueBooking.tiers.map((tier, index) => (
              <li key={`venue-${index}`}>
                <label>
                  <input
                    inputMode="numeric"
                    value={tier.max}
                    aria-label={`${index + 1}번 대관 인원`}
                    disabled={pending}
                    onChange={(event) => updateVenue(index, { max: digits(event.target.value, 4) })}
                  />
                  <span>명까지</span>
                </label>
                <label>
                  <input
                    inputMode="numeric"
                    value={tier.amount}
                    aria-label={`${index + 1}번 대관 금액`}
                    disabled={pending}
                    onChange={(event) => updateVenue(index, { amount: digits(event.target.value, 8) })}
                  />
                  <span>원</span>
                </label>
                <button
                  type="button"
                  disabled={pending || draft.venueBooking.tiers.length === 1}
                  onClick={() => setDraft((prev) => ({
                    ...prev,
                    venueBooking: {
                      tiers: prev.venueBooking.tiers.filter((_, tierIndex) => tierIndex !== index),
                    },
                  }))}
                >
                  삭제
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="quote-rules__add"
            disabled={pending || draft.venueBooking.tiers.length >= 8}
            onClick={() => setDraft((prev) => ({
              ...prev,
              venueBooking: {
                tiers: [...prev.venueBooking.tiers, { max: '', amount: '' }],
              },
            }))}
          >
            구간 추가
          </button>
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
