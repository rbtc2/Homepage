'use client';

import { createContext, use, useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AGE_OPTIONS,
  EMPTY_APPLICATION,
  GROUP_OPTIONS,
  LESSON_OPTIONS,
  MATRYOSHKA_PROGRAM,
  PROGRAM_OPTIONS,
  TOTAL_STEPS,
  VENUE_BOOKING,
  VENUE_OPTIONS,
  addonPriceLabel,
  buildQuote,
  formatIssuedDate,
  formatKrw,
  quoteFileStamp,
  validateStep,
} from '@/lib/program-apply';
import { buildJpegPdf, dataUrlToBytes } from '@/lib/quote-pdf';
import {
  CLOSED_DATE_MESSAGE,
  preferredDateBlock,
  preferredDateIso,
  readCalendarRules,
  seoulTodayIso,
} from '@/lib/program-closed-slots.mjs';
import { prepareQuoteRules, quoteAddons, venueInputCap } from '@/lib/program-quote-rules.mjs';
import { PreferredDateField } from '@/components/partnerships/PreferredDateField';
import { RegionField } from '@/components/partnerships/RegionField';

const ApplyContext = createContext(null);

async function rasterCiLogo() {
  const response = await fetch('/images/ci-logo.svg');
  if (!response.ok) throw new Error('ci');
  const sized = (await response.text())
    .replace('<svg ', '<svg width="329" height="52" ')
    .replaceAll('class="st0"', 'fill="#0071ce"')
    .replaceAll('class="st1"', 'fill="#001c65"');
  const image = new Image();
  image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(sized)}`;
  await image.decode();
  const canvas = document.createElement('canvas');
  canvas.width = 658;
  canvas.height = 104;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('ci');
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/png');
}

export function ProgramApplyProvider({ children }) {
  const [open, setOpen] = useState(false);
  const openerRef = useRef(null);

  function openApply() {
    openerRef.current = document.activeElement;
    setOpen(true);
  }

  function closeApply() {
    setOpen(false);
    const opener = openerRef.current;
    openerRef.current = null;
    requestAnimationFrame(() => opener?.focus?.());
  }

  return (
    <ApplyContext value={{ openApply }}>
      {children}
      {open ? <ProgramApplyModal onClose={closeApply} /> : null}
    </ApplyContext>
  );
}

export function ProgramApplyButton({ className, children }) {
  const { openApply } = use(ApplyContext);

  return (
    <button type="button" className={className} onClick={openApply}>
      {children}
    </button>
  );
}

export function useProgramApply() {
  return use(ApplyContext);
}

function focusField(key) {
  const node = document.getElementById(`pa-field-${key}`);
  if (!node) return;
  const target = node.matches('input, textarea, select')
    ? node
    : node.querySelector('input, textarea, select') || node;
  target?.focus();
}

function ProgramApplyModal({ onClose }) {
  const titleId = useId();
  const panelRef = useRef(null);
  const titleRef = useRef(null);
  const bodyRef = useRef(null);
  const quoteRef = useRef(null);
  const submitLock = useRef(false);
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(EMPTY_APPLICATION);
  const [errors, setErrors] = useState({});
  const [honeypot, setHoneypot] = useState('');
  const [issuedAt, setIssuedAt] = useState(null);
  const [pdfPending, setPdfPending] = useState(false);
  const [pdfError, setPdfError] = useState('');
  const [submitState, setSubmitState] = useState('idle');
  const [submitError, setSubmitError] = useState('');
  const [slotStatus, setSlotStatus] = useState('loading');
  const [slots, setSlots] = useState({ dates: [], months: [] });
  const [quoteStatus, setQuoteStatus] = useState('loading');
  const [quoteRules, setQuoteRules] = useState(null);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  useEffect(() => {
    titleRef.current?.focus({ preventScroll: true });
    bodyRef.current?.scrollTo({ top: 0 });
  }, [step]);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/partnerships/closed-dates')
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then((data) => {
        if (cancelled) return;
        const nextSlots = readCalendarRules(data);
        setSlots(nextSlots);
        setSlotStatus('ready');
        setForm((prev) => {
          const dates = Array.isArray(prev.preferredDate) ? prev.preferredDate : [];
          if (dates.length === 0) return prev;
          const today = seoulTodayIso();
          const kept = dates.filter((entry) => !preferredDateBlock(preferredDateIso(entry), nextSlots, today));
          if (kept.length === dates.length) return prev;
          return { ...prev, preferredDate: kept };
        });
      })
      .catch(() => {
        if (!cancelled) setSlotStatus('error');
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/partnerships/quote-rules')
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then((rules) => {
        if (cancelled) return;
        const prepared = prepareQuoteRules(rules);
        if (!prepared.ok) throw new Error('rules');
        setQuoteRules(prepared.rules);
        setQuoteStatus('ready');
      })
      .catch(() => {
        if (!cancelled) setQuoteStatus('error');
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key !== 'Tab') return;
      const root = panelRef.current;
      if (!root) return;
      const items = [...root.querySelectorAll('button, input, textarea, select, a[href]')].filter(
        (node) => !node.disabled && node.tabIndex !== -1 && node.offsetParent !== null
      );
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  function update(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }

  function updateProgram(value) {
    setForm((prev) => ({
      ...prev,
      program: value,
      lesson: value === MATRYOSHKA_PROGRAM ? prev.lesson : '',
    }));
    setErrors((prev) => {
      if (!prev.program && !prev.lesson) return prev;
      const next = { ...prev };
      delete next.program;
      if (value !== MATRYOSHKA_PROGRAM) delete next.lesson;
      return next;
    });
  }

  function toggleAddon(value) {
    setForm((prev) => {
      const selected = prev.addons.includes(value);
      return {
        ...prev,
        addons: selected
          ? prev.addons.filter((item) => item !== value)
          : [...prev.addons, value],
      };
    });
  }

  function toggleAge(value) {
    setForm((prev) => {
      const selected = prev.ageGroups.includes(value);
      return {
        ...prev,
        ageGroups: selected
          ? prev.ageGroups.filter((item) => item !== value)
          : [...prev.ageGroups, value],
      };
    });
    setErrors((prev) => {
      if (!prev.ageGroups) return prev;
      const next = { ...prev };
      delete next.ageGroups;
      return next;
    });
  }

  function goBack() {
    setPdfError('');
    setSubmitError('');
    setSubmitState('idle');
    submitLock.current = false;
    setErrors({});
    setStep((current) => Math.max(1, current - 1));
  }

  function blockedPreferredDate() {
    const dates = Array.isArray(form.preferredDate) ? form.preferredDate : [];
    if (dates.length === 0) return '';
    if (slotStatus !== 'ready') return '일정을 확인하지 못했습니다. 날짜 없이 진행하거나 다시 시도해 주세요.';
    if (dates.some((entry) => preferredDateBlock(preferredDateIso(entry), slots, seoulTodayIso()))) return CLOSED_DATE_MESSAGE;
    return '';
  }

  function bytesToBase64(bytes) {
    const chunkSize = 0x8000;
    let binary = '';
    for (let index = 0; index < bytes.length; index += chunkSize) {
      binary += String.fromCharCode(...bytes.subarray(index, index + chunkSize));
    }
    return btoa(binary);
  }

  async function captureQuotePdf() {
    const node = quoteRef.current;
    if (!node || !issuedAt) throw new Error('pdf');
    const brand = node.querySelector('.pa-quote__brand');
    if (brand instanceof HTMLImageElement) {
      brand.src = await rasterCiLogo();
      await brand.decode();
    }
    const { default: html2canvas } = await import('html2canvas/dist/html2canvas.esm.js');
    const canvas = await html2canvas(node, {
      scale: 2,
      backgroundColor: '#ffffff',
      useCORS: true,
    });
    const jpeg = dataUrlToBytes(canvas.toDataURL('image/jpeg', 0.92));
    return bytesToBase64(buildJpegPdf(jpeg, canvas.width, canvas.height));
  }

async function submitApplication() {
    if (submitLock.current || submitState !== 'idle' || pdfPending) return;
    const blocked = blockedPreferredDate();
    if (blocked) {
      setSubmitState('idle');
      setSubmitError('');
      setStep(2);
      setErrors({ preferredDate: blocked });
      return;
    }
    submitLock.current = true;
    setSubmitState('pending');
    setSubmitError('');
    setPdfError('');
    let quotePdf = '';
    try {
      quotePdf = await captureQuotePdf();
    } catch {
      submitLock.current = false;
      setSubmitState('idle');
      setPdfError('잠시 오류가 발생했습니다, 다시 시도해주세요.');
      return;
    }
    try {
      const response = await fetch('/api/partnerships/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          website: honeypot,
          issuedOn: issuedAt ? formatIssuedDate(issuedAt) : '',
          quotePdf,
        }),
      });
      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.ok) {
        submitLock.current = false;
        setSubmitState('idle');
        if (data?.errors?.preferredDate) {
          setSubmitError('');
          setStep(2);
          setErrors({ preferredDate: data.errors.preferredDate });
          fetch('/api/partnerships/closed-dates')
            .then((reload) => (reload.ok ? reload.json() : Promise.reject()))
            .then((reloaded) => {
              const nextSlots = readCalendarRules(reloaded);
              const today = seoulTodayIso();
              setSlots(nextSlots);
              setSlotStatus('ready');
              setForm((prev) => ({
                ...prev,
                preferredDate: (Array.isArray(prev.preferredDate) ? prev.preferredDate : []).filter(
                  (entry) => !preferredDateBlock(preferredDateIso(entry), nextSlots, today)
                ),
              }));
            })
            .catch(() => setSlotStatus('error'));
          return;
        }
        setSubmitError(data?.message || '잠시 오류가 발생했습니다, 다시 시도해주세요.');
        return;
      }
      setSubmitState('done');
    } catch {
      submitLock.current = false;
      setSubmitError('잠시 오류가 발생했습니다, 다시 시도해주세요.');
      setSubmitState('idle');
    }
  }

  async function downloadQuote() {
    if (pdfPending || !issuedAt) return;
    setPdfPending(true);
    setPdfError('');
    try {
      const pdfBase64 = await captureQuotePdf();
      const binary = atob(pdfBase64);
      const pdf = new Uint8Array(binary.length);
      for (let index = 0; index < binary.length; index += 1) {
        pdf[index] = binary.charCodeAt(index);
      }
      const blob = new Blob([pdf], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `월드라이츠_견적서_${quoteFileStamp(issuedAt)}.pdf`;
      link.click();
      URL.revokeObjectURL(url);
    } catch {
      setPdfError('PDF를 만들지 못했습니다. 다시 시도해 주세요.');
    } finally {
      setPdfPending(false);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (pdfPending || submitState === 'pending') return;
    if (step === TOTAL_STEPS) {
      if (quoteStatus !== 'ready') {
        setSubmitError('견적 규칙을 불러오지 못했습니다. 창을 닫고 다시 열어 주세요.');
        return;
      }
      void submitApplication();
      return;
    }
    const stepErrors = validateStep(step, form, quoteRules);
    if (step === 2) {
      const blocked = blockedPreferredDate();
      if (blocked) stepErrors.preferredDate = blocked;
    }
    const firstInvalid = Object.keys(stepErrors)[0];
    if (firstInvalid) {
      setErrors(stepErrors);
      focusField(firstInvalid);
      return;
    }
    setErrors({});
    if (step === TOTAL_STEPS - 1) setIssuedAt(new Date());
    setStep((current) => current + 1);
  }

  const applying = submitState === 'pending';
  const submitted = submitState === 'done';
  const progress = step / TOTAL_STEPS;
  const dialog = (
    <div className="pa">
      <div
        className="pa__backdrop"
        onClick={onClose}
      />
      <div
        className="pa__panel"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <header className="pa__head">
          <p className="pa__step">STEP {step} / {TOTAL_STEPS}</p>
          <button
            type="button"
            className="pa__close"
            onClick={onClose}
            aria-label="닫기"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
            </svg>
          </button>
          <div
            className="pa__track"
            role="progressbar"
            aria-valuemin={1}
            aria-valuemax={TOTAL_STEPS}
            aria-valuenow={step}
            aria-label={`신청 ${step}단계, 총 ${TOTAL_STEPS}단계`}
          >
            <div className="pa__fill" style={{ transform: `scaleX(${progress})` }} />
          </div>
        </header>

        <form className="pa__form" onSubmit={handleSubmit} noValidate>
          <div className="pa__body" ref={bodyRef}>
            <label className="pa-hp" aria-hidden="true">
              웹사이트
              <input
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(event) => setHoneypot(event.target.value)}
              />
            </label>
            {step === 1 ? (
              <StepProgram
                key="step-1"
                titleId={titleId}
                titleRef={titleRef}
                form={form}
                errors={errors}
                onChange={update}
                onProgramChange={updateProgram}
              />
            ) : null}
            {step === 2 ? (
              <StepConditions
                key="step-2"
                titleId={titleId}
                titleRef={titleRef}
                form={form}
                errors={errors}
                onChange={update}
                onToggleAge={toggleAge}
                slotStatus={slotStatus}
                slots={slots}
                headcountCap={form.venue === VENUE_BOOKING ? venueInputCap(quoteRules) : null}
              />
            ) : null}
            {step === 3 ? (
              <StepOptions
                key="step-3"
                titleId={titleId}
                titleRef={titleRef}
                addons={quoteAddons(quoteRules)}
                selected={form.addons}
                onToggle={toggleAddon}
              />
            ) : null}
            {step === 4 ? (
              <StepContact
                key="step-4"
                titleId={titleId}
                titleRef={titleRef}
                form={form}
                errors={errors}
                onChange={update}
              />
            ) : null}
            {step === 5 ? (
              <StepQuote
                key="step-5"
                titleId={titleId}
                titleRef={titleRef}
                quoteRef={quoteRef}
                form={form}
                issuedOn={issuedAt ? formatIssuedDate(issuedAt) : ''}
                quoteRules={quoteRules}
                quoteStatus={quoteStatus}
              />
            ) : null}
          </div>

          {submitted ? (
            <p className="pa-status" role="status">
              신청이 접수되었습니다. 담당자가 업무일 기준 2일 이내 연락드릴 예정입니다.
            </p>
          ) : null}
          {submitError || pdfError ? (
            <p className="pa-submit-error" role="alert">{submitError || pdfError}</p>
          ) : null}

          <footer className="pa__foot">
            {step === TOTAL_STEPS && !submitted ? (
              <p className="pa-reassure">&quot;프로그램 신청하기&quot;를 누르면 신청 완료됩니다.</p>
            ) : null}
            <div className="pa__foot-row">
            {step > 1 ? (
              <button type="button" className="pa-btn" onClick={goBack} disabled={pdfPending || applying || submitted}>
                이전
              </button>
            ) : (
              <span />
            )}
            <div className="pa__actions">
              {step === TOTAL_STEPS ? (
                <button
                  type="button"
                  className="pa-btn"
                  onClick={() => {
                    setSubmitError('');
                    void downloadQuote();
                  }}
                  disabled={pdfPending || applying || quoteStatus !== 'ready'}
                >
                  {pdfPending ? 'PDF 만드는 중' : 'PDF 다운로드'}
                </button>
              ) : null}
              <button
                type="submit"
                className="pa-btn pa-btn--solid"
                disabled={pdfPending || applying || submitted || (step === TOTAL_STEPS && quoteStatus !== 'ready')}
              >
                {step < TOTAL_STEPS
                  ? '다음'
                  : applying
                    ? '신청하는 중'
                    : submitted
                      ? '신청 완료'
                      : '프로그램 신청하기'}
              </button>
            </div>
            </div>
          </footer>
        </form>
      </div>
    </div>
  );

  if (typeof document === 'undefined') return null;
  return createPortal(dialog, document.body);
}

function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p className="pa-error" id={id} role="alert">
      {message}
    </p>
  );
}

function ChoiceList({ name, fieldId, options, value, onChange, labelId, errorId }) {
  return (
    <div
      className="pa-choices"
      id={fieldId}
      role="radiogroup"
      aria-labelledby={labelId}
      aria-describedby={errorId}
    >
      {options.map((option) => {
        const optionValue = typeof option === 'string' ? option : option.value;
        const title = typeof option === 'string' ? option : option.label || option.value;
        const detail = typeof option === 'string' ? '' : option.detail;
        const selected = value === optionValue;
        return (
          <label key={optionValue} className={selected ? 'pa-choice is-selected' : 'pa-choice'}>
            <input
              type="radio"
              name={name}
              value={optionValue}
              checked={selected}
              onChange={() => onChange(optionValue)}
            />
            <span className="pa-choice__text">
              <span className="pa-choice__title">{title}</span>
              {detail ? <span className="pa-choice__detail">{detail}</span> : null}
            </span>
          </label>
        );
      })}
    </div>
  );
}

function StepProgram({ titleId, titleRef, form, errors, onChange, onProgramChange }) {
  const groupLabelId = useId();
  const lessonLabelId = useId();
  const matryoshka = form.program === MATRYOSHKA_PROGRAM;
  return (
    <div className="pa-step">
      <h2 id={titleId} ref={titleRef} tabIndex={-1}>
        어떤 프로그램을 원하시나요?
      </h2>
      <ChoiceList
        name="program"
        fieldId="pa-field-program"
        options={PROGRAM_OPTIONS}
        value={form.program}
        onChange={onProgramChange}
        labelId={titleId}
        errorId={errors.program ? 'pa-error-program' : undefined}
      />
      <FieldError id="pa-error-program" message={errors.program} />

      {matryoshka ? (
        <div className="pa-branch">
          <h3 id={lessonLabelId}>수업 시간을 골라 주세요.</h3>
          <ChoiceList
            name="lesson"
            fieldId="pa-field-lesson"
            options={LESSON_OPTIONS}
            value={form.lesson}
            onChange={(value) => onChange('lesson', value)}
            labelId={lessonLabelId}
            errorId={errors.lesson ? 'pa-error-lesson' : undefined}
          />
          <FieldError id="pa-error-lesson" message={errors.lesson} />
        </div>
      ) : null}

      <h3 id={groupLabelId}>어떤 모임에서 진행하시나요?</h3>
      <ChoiceList
        name="groupType"
        fieldId="pa-field-groupType"
        options={GROUP_OPTIONS}
        value={form.groupType}
        onChange={(value) => onChange('groupType', value)}
        labelId={groupLabelId}
        errorId={errors.groupType ? 'pa-error-groupType' : undefined}
      />
      <FieldError id="pa-error-groupType" message={errors.groupType} />
    </div>
  );
}

function StepConditions({ titleId, titleRef, form, errors, onChange, onToggleAge, slotStatus, slots, headcountCap }) {
  const ageLabelId = useId();
  const venueLabelId = useId();
  return (
    <div className="pa-step">
      <h2 id={titleId} ref={titleRef} tabIndex={-1}>
        프로그램 운영 조건을 알려주세요.
      </h2>
      <p className="pa-lede">아직 확정되지 않은 사항은 예상 기준으로 입력해 주세요.</p>

      <div className="pa-field">
        <label className="pa-label" htmlFor="pa-field-headcount">예상 참여 인원</label>
        <div className="pa-count">
          <input
            id="pa-field-headcount"
            inputMode="numeric"
            autoComplete="off"
            placeholder="0"
            maxLength={4}
            value={form.headcount}
            aria-invalid={errors.headcount ? true : undefined}
            aria-describedby={errors.headcount ? 'pa-error-headcount' : undefined}
            onChange={(event) => {
              const next = event.target.value.replace(/\D/g, '').slice(0, 4);
              if (headcountCap != null && next && Number(next) > headcountCap) return;
              onChange('headcount', next);
            }}
          />
          <span>명</span>
        </div>
        {headcountCap != null ? (
          <p className="pa-help">대관을 요청하면 {headcountCap}명까지 입력할 수 있습니다.</p>
        ) : null}
        <FieldError id="pa-error-headcount" message={errors.headcount} />
      </div>

      <fieldset className="pa-field" id="pa-field-ageGroups">
        <legend className="pa-label" id={ageLabelId}>
          참여자 연령대 <span className="pa-req">*</span>
          <span className="pa-hint">복수 선택 가능</span>
        </legend>
        <div className="pa-checks" role="group" aria-labelledby={ageLabelId}>
          {AGE_OPTIONS.map((option) => {
            const checked = form.ageGroups.includes(option);
            return (
              <label key={option} className={checked ? 'pa-check is-selected' : 'pa-check'}>
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggleAge(option)}
                />
                <span>{option}</span>
              </label>
            );
          })}
        </div>
        <FieldError id="pa-error-ageGroups" message={errors.ageGroups} />
      </fieldset>

      <div className="pa-field">
        <label className="pa-label" htmlFor="pa-field-region">
          희망 진행 지역 <span className="pa-req">*</span>
        </label>
        <RegionField
          value={form.region}
          error={errors.region}
          onChange={(next) => onChange('region', next)}
        />
      </div>

      <fieldset className="pa-field" id="pa-field-venue">
        <legend className="pa-label" id={venueLabelId}>프로그램 진행 장소</legend>
        <ChoiceList
          name="venue"
          options={VENUE_OPTIONS}
          value={form.venue}
          onChange={(value) => onChange('venue', value)}
          labelId={venueLabelId}
          errorId={errors.venue ? 'pa-error-venue' : undefined}
        />
        <FieldError id="pa-error-venue" message={errors.venue} />
      </fieldset>

      <div className="pa-field">
        <p className="pa-label" id="pa-date-label">희망 진행일 (선택, 최대 10개)</p>
        <PreferredDateField
          value={form.preferredDate}
          onChange={(next) => onChange('preferredDate', next)}
          slotStatus={slotStatus}
          slots={slots}
          invalid={Boolean(errors.preferredDate)}
        />
        <FieldError id="pa-error-preferredDate" message={errors.preferredDate} />
      </div>
    </div>
  );
}

function StepOptions({ titleId, titleRef, addons, selected, onToggle }) {
  const [openId, setOpenId] = useState(null);

  return (
    <div className="pa-step">
      <h2 id={titleId} ref={titleRef} tabIndex={-1}>
        추가할 옵션을 선택하세요.
      </h2>
      <ul className="pa-options">
        {addons.map((addon) => {
          const checked = selected.includes(addon.id);
          const open = openId === addon.id;
          const descId = `pa-addon-desc-${addon.id}`;
          return (
            <li key={addon.id} className={checked ? 'pa-option is-selected' : 'pa-option'}>
              <label className="pa-option__label">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggle(addon.id)}
                />
                <span className="pa-option__name">
                  {addon.label}
                  <span className="pa-option__price">({addonPriceLabel(addon)})</span>
                </span>
              </label>
              <button
                type="button"
                className="pa-option__info"
                aria-expanded={open}
                aria-controls={descId}
                aria-label={`${addon.label} 설명`}
                onClick={() => setOpenId((current) => (current === addon.id ? null : addon.id))}
              >
                i
              </button>
              {open ? (
                <p className="pa-option__desc" id={descId}>
                  {addon.description || '등록된 설명이 없습니다.'}
                </p>
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function StepContact({ titleId, titleRef, form, errors, onChange }) {
  return (
    <div className="pa-step">
      <h2 id={titleId} ref={titleRef} tabIndex={-1}>
        견적서에 들어갈 정보를 알려주세요.
      </h2>
      <p className="pa-lede">기관·단체·모임명은 견적서 맨 위에, 성함은 담당자로 표시됩니다.</p>

      <div className="pa-field">
        <label className="pa-label" htmlFor="pa-field-organization">기관·단체·모임명 (선택)</label>
        <input
          id="pa-field-organization"
          className="pa-input"
          type="text"
          maxLength={80}
          autoComplete="organization"
          value={form.organization}
          onChange={(event) => onChange('organization', event.target.value)}
        />
        <p className="pa-help">없으면 비워 두셔도 됩니다. 견적서에는 미입력으로 표시됩니다.</p>
      </div>

      <div className="pa-field">
        <label className="pa-label" htmlFor="pa-field-name">
          신청자 성함 <span className="pa-req">*</span>
        </label>
        <input
          id="pa-field-name"
          className="pa-input"
          type="text"
          maxLength={40}
          autoComplete="name"
          value={form.name}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? 'pa-error-name' : undefined}
          onChange={(event) => onChange('name', event.target.value)}
        />
        <FieldError id="pa-error-name" message={errors.name} />
      </div>

      <div className="pa-field">
        <label className="pa-label" htmlFor="pa-field-phone">
          연락처 <span className="pa-req">*</span>
        </label>
        <input
          id="pa-field-phone"
          className="pa-input"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          maxLength={20}
          placeholder="010-0000-0000"
          value={form.phone}
          aria-invalid={errors.phone ? true : undefined}
          aria-describedby={errors.phone ? 'pa-error-phone' : undefined}
          onChange={(event) => onChange('phone', event.target.value.replace(/[^\d\s\-()+]/g, '').slice(0, 20))}
        />
        <FieldError id="pa-error-phone" message={errors.phone} />
      </div>

      <div className="pa-field">
        <label className="pa-label" htmlFor="pa-field-email">
          이메일 <span className="pa-req">*</span>
        </label>
        <input
          id="pa-field-email"
          className="pa-input"
          type="email"
          inputMode="email"
          autoComplete="email"
          maxLength={120}
          value={form.email}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? 'pa-error-email' : 'pa-email-help'}
          onChange={(event) => onChange('email', event.target.value)}
        />
        <p className="pa-help" id="pa-email-help">견적 안내를 받으실 이메일 주소를 입력해 주세요.</p>
        <FieldError id="pa-error-email" message={errors.email} />
      </div>

      <div className="pa-field">
        <label className="pa-label" htmlFor="pa-field-note">추가 요청사항 (선택)</label>
        <textarea
          id="pa-field-note"
          className="pa-input pa-textarea"
          maxLength={1000}
          rows={4}
          value={form.note}
          onChange={(event) => onChange('note', event.target.value)}
        />
      </div>

      <div className="pa-field">
        <label className={form.privacy ? 'pa-consent is-selected' : 'pa-consent'}>
          <input
            id="pa-field-privacy"
            type="checkbox"
            checked={form.privacy}
            aria-invalid={errors.privacy ? true : undefined}
            aria-describedby={errors.privacy ? 'pa-error-privacy' : undefined}
            onChange={(event) => onChange('privacy', event.target.checked)}
          />
          <span>[필수] 개인정보 수집 및 이용에 동의합니다</span>
        </label>
        <p className="pa-help">
          성함, 연락처, 이메일과 신청 내용은 견적 안내와 일정 협의를 위해 사용합니다. 예약과 결제는 안내를 받으신 뒤 진행을 정하시면 이루어집니다.
        </p>
        <FieldError id="pa-error-privacy" message={errors.privacy} />
      </div>
    </div>
  );
}

function StepQuote({ titleId, titleRef, quoteRef, form, issuedOn, quoteRules, quoteStatus }) {
  const organization = form.organization.trim() || '미입력';
  if (quoteStatus !== 'ready' || !quoteRules) {
    return (
      <div className="pa-step">
        <h2 id={titleId} ref={titleRef} tabIndex={-1}>견적서</h2>
        <p className="pa-help">
          {quoteStatus === 'error'
            ? '견적 규칙을 불러오지 못했습니다. 창을 닫고 다시 열어 주세요.'
            : '견적을 계산하고 있습니다.'}
        </p>
      </div>
    );
  }
  const quote = buildQuote(form, quoteRules);

  return (
    <div className="pa-step">
      <article className="pa-quote" ref={quoteRef}>
        <img
          className="pa-quote__brand"
          src="/images/ci-logo.svg"
          alt="국제인권연대 월드라이츠"
          width={180}
          height={28}
        />
        <p className="pa-quote__org">{organization}</p>
        <h2 id={titleId} ref={titleRef} tabIndex={-1}>견적서</h2>
        <dl className="pa-quote__meta">
          <div>
            <dt>담당자</dt>
            <dd>{form.name}</dd>
          </div>
          <div>
            <dt>연락처</dt>
            <dd>{form.phone}</dd>
          </div>
          <div>
            <dt>견적일</dt>
            <dd>{issuedOn}</dd>
          </div>
          <div>
            <dt>이메일</dt>
            <dd>{form.email}</dd>
          </div>
        </dl>
        <table>
          <thead>
            <tr>
              <th scope="col">항목</th>
              <th scope="col">내용</th>
              <th scope="col">금액</th>
            </tr>
          </thead>
          <tbody>
            {quote.lines.map((line) => (
              <tr key={line.id}>
                <th scope="row">{line.title}</th>
                <td>
                  {line.detail}
                  {line.note ? <span className="pa-quote__hint">{line.note}</span> : null}
                </td>
                <td>{line.amount === null ? '별도 안내' : formatKrw(line.amount)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <th scope="row" colSpan={2}>{quote.partial ? '현재 합계' : '합계'}</th>
              <td>{formatKrw(quote.total)}</td>
            </tr>
          </tfoot>
        </table>
      </article>
    </div>
  );
}
