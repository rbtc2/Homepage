'use client';

import { createContext, use, useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AGE_OPTIONS,
  EMPTY_APPLICATION,
  GROUP_OPTIONS,
  PROGRAM_OPTIONS,
  TOTAL_STEPS,
  VENUE_OPTIONS,
  firstStepWithErrors,
  formatPreferredDate,
  programLabel,
  validateStep,
} from '@/lib/program-apply';

const ApplyContext = createContext(null);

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

function todayIso() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

function focusField(key) {
  const node = document.getElementById(`pa-field-${key}`);
  if (!node) return;
  const target = node.matches('input, textarea, select')
    ? node
    : node.querySelector('input, textarea, select');
  target?.focus();
}

function ProgramApplyModal({ onClose }) {
  const titleId = useId();
  const panelRef = useRef(null);
  const titleRef = useRef(null);
  const bodyRef = useRef(null);
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(EMPTY_APPLICATION);
  const [errors, setErrors] = useState({});
  const [honeypot, setHoneypot] = useState('');
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);
  const [submitError, setSubmitError] = useState('');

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
  }, [step, done]);

  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === 'Escape' && !pending) {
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
  }, [onClose, pending]);

  function update(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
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
    setSubmitError('');
    setErrors({});
    setStep((current) => Math.max(1, current - 1));
  }

  function goTo(nextStep) {
    setSubmitError('');
    setErrors({});
    setStep(nextStep);
  }

  async function send() {
    setPending(true);
    setSubmitError('');
    try {
      const response = await fetch('/api/partnerships/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, website: honeypot }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.ok) {
        if (data.errors && typeof data.errors === 'object') {
          setErrors(data.errors);
          setStep(firstStepWithErrors(data.errors));
        }
        setSubmitError(data.message || '신청을 접수하지 못했습니다. 잠시 후 다시 시도해 주세요.');
        return;
      }
      setDone(true);
    } catch {
      setSubmitError('신청을 접수하지 못했습니다. 잠시 후 다시 시도해 주세요.');
    } finally {
      setPending(false);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (pending || done) return;
    const stepErrors = validateStep(step, form);
    const firstInvalid = Object.keys(stepErrors)[0];
    if (firstInvalid) {
      setErrors(stepErrors);
      focusField(firstInvalid);
      return;
    }
    setErrors({});
    if (step < TOTAL_STEPS) {
      setStep((current) => current + 1);
      return;
    }
    void send();
  }

  const progress = done ? 1 : step / TOTAL_STEPS;
  const dialog = (
    <div className="pa">
      <div
        className="pa__backdrop"
        onClick={pending ? undefined : onClose}
      />
      <div
        className="pa__panel"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <header className="pa__head">
          <p className="pa__step">STEP {done ? TOTAL_STEPS : step} / {TOTAL_STEPS}</p>
          <button
            type="button"
            className="pa__close"
            onClick={onClose}
            disabled={pending}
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
            aria-valuenow={done ? TOTAL_STEPS : step}
            aria-label={`신청 ${done ? TOTAL_STEPS : step}단계, 총 ${TOTAL_STEPS}단계`}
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
            {done ? (
              <div className="pa-done" key="done">
                <h2 id={titleId} ref={titleRef} tabIndex={-1}>
                  신청이 접수되었습니다
                </h2>
                <p>입력하신 연락처로 견적과 프로그램 운영 안내를 드립니다.</p>
                <p>신청만으로 예약이나 결제가 확정되지 않습니다.</p>
              </div>
            ) : null}
            {!done && step === 1 ? (
              <StepProgram
                key="step-1"
                titleId={titleId}
                titleRef={titleRef}
                form={form}
                errors={errors}
                onChange={update}
              />
            ) : null}
            {!done && step === 2 ? (
              <StepConditions
                key="step-2"
                titleId={titleId}
                titleRef={titleRef}
                form={form}
                errors={errors}
                onChange={update}
                onToggleAge={toggleAge}
                minDate={todayIso()}
              />
            ) : null}
            {!done && step === 3 ? (
              <StepContact
                key="step-3"
                titleId={titleId}
                titleRef={titleRef}
                form={form}
                errors={errors}
                onChange={update}
              />
            ) : null}
            {!done && step === 4 ? (
              <StepReview
                key="step-4"
                titleId={titleId}
                titleRef={titleRef}
                form={form}
                onEdit={goTo}
              />
            ) : null}
          </div>

          {submitError ? (
            <p className="pa-submit-error" role="alert">{submitError}</p>
          ) : null}

          <footer className="pa__foot">
            {!done && step > 1 ? (
              <button type="button" className="pa-btn" onClick={goBack} disabled={pending}>
                이전
              </button>
            ) : (
              <span />
            )}
            {done ? (
              <button type="button" className="pa-btn pa-btn--solid" onClick={onClose}>
                닫기
              </button>
            ) : (
              <button type="submit" className="pa-btn pa-btn--solid" disabled={pending}>
                {step < TOTAL_STEPS ? '다음' : pending ? '신청하는 중' : '최종 신청하기'}
              </button>
            )}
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
              <span className="pa-choice__title">{optionValue}</span>
              {detail ? <span className="pa-choice__detail">{detail}</span> : null}
            </span>
          </label>
        );
      })}
    </div>
  );
}

function StepProgram({ titleId, titleRef, form, errors, onChange }) {
  const groupLabelId = useId();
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
        onChange={(value) => onChange('program', value)}
        labelId={titleId}
        errorId={errors.program ? 'pa-error-program' : undefined}
      />
      <FieldError id="pa-error-program" message={errors.program} />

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

function StepConditions({ titleId, titleRef, form, errors, onChange, onToggleAge, minDate }) {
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
            onChange={(event) => onChange('headcount', event.target.value.replace(/\D/g, '').slice(0, 4))}
          />
          <span>명</span>
        </div>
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
        <input
          id="pa-field-region"
          className="pa-input"
          type="text"
          maxLength={80}
          placeholder="예 : 서울특별시 동작구"
          value={form.region}
          aria-invalid={errors.region ? true : undefined}
          aria-describedby={errors.region ? 'pa-error-region' : undefined}
          onChange={(event) => onChange('region', event.target.value)}
        />
        <FieldError id="pa-error-region" message={errors.region} />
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
        <label className="pa-label" htmlFor="pa-field-preferredDate">희망 진행일 (선택)</label>
        <input
          id="pa-field-preferredDate"
          className="pa-input pa-input--date"
          type="date"
          min={minDate}
          value={form.preferredDate}
          aria-invalid={errors.preferredDate ? true : undefined}
          aria-describedby="pa-date-help"
          onChange={(event) => onChange('preferredDate', event.target.value)}
        />
        <p className="pa-help" id="pa-date-help">일정이 미정인 경우 선택하지 않아도 됩니다.</p>
        <FieldError id="pa-error-preferredDate" message={errors.preferredDate} />
      </div>
    </div>
  );
}

function StepContact({ titleId, titleRef, form, errors, onChange }) {
  return (
    <div className="pa-step">
      <h2 id={titleId} ref={titleRef} tabIndex={-1}>
        견적을 받으실 분의 정보를 알려주세요.
      </h2>
      <p className="pa-lede">입력하신 연락처로 견적 및 프로그램 운영에 관한 안내를 드립니다.</p>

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
          성함, 연락처, 이메일과 신청 내용은 견적 안내와 일정 협의를 위해 사용합니다.
        </p>
        <FieldError id="pa-error-privacy" message={errors.privacy} />
      </div>
    </div>
  );
}

function ReviewSection({ title, onEdit, rows }) {
  return (
    <section className="pa-review">
      <div className="pa-review__hd">
        <h3>{title}</h3>
        <button type="button" onClick={onEdit}>수정</button>
      </div>
      <dl>
        {rows.map((row) => (
          <div key={row.label}>
            <dt>{row.label}</dt>
            <dd>{row.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function StepReview({ titleId, titleRef, form, onEdit }) {
  const ages = AGE_OPTIONS.filter((item) => form.ageGroups.includes(item));
  return (
    <div className="pa-step">
      <h2 id={titleId} ref={titleRef} tabIndex={-1}>
        입력 내용 확인
      </h2>
      <ReviewSection
        title="프로그램"
        onEdit={() => onEdit(1)}
        rows={[
          { label: '프로그램', value: programLabel(form.program) },
          { label: '모임', value: form.groupType },
        ]}
      />
      <ReviewSection
        title="운영 조건"
        onEdit={() => onEdit(2)}
        rows={[
          { label: '예상 참여 인원', value: `${form.headcount}명` },
          { label: '참여자 연령대', value: ages.join(', ') },
          { label: '희망 진행 지역', value: form.region },
          { label: '프로그램 진행 장소', value: form.venue },
          { label: '희망 진행일', value: formatPreferredDate(form.preferredDate) },
        ]}
      />
      <ReviewSection
        title="신청자 정보"
        onEdit={() => onEdit(3)}
        rows={[
          { label: '기관·단체·모임명', value: form.organization.trim() || '입력하지 않음' },
          { label: '신청자 성함', value: form.name },
          { label: '연락처', value: form.phone },
          { label: '이메일', value: form.email },
          { label: '추가 요청사항', value: form.note.trim() || '입력하지 않음' },
        ]}
      />
    </div>
  );
}
