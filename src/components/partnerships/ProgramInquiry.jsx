'use client';

import { createContext, use, useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { isInquiryEmail } from '@/lib/program-inquiry';
import { useProgramApply } from '@/components/partnerships/ProgramApply';

const InquiryContext = createContext(null);

const COPY = {
  ko: {
    close: '닫기',
    kicker: 'Program inquiry',
    title: '프로그램 문의하기',
    lead: '일정이나 견적 전에 궁금한 점을 남겨 주세요. 담당자가 확인한 뒤 이메일로 답변드립니다.',
    chatTitle: '간단한 문의는 카카오톡 1:1 채팅으로',
    chatHours: '평일 09:00~17:00 (공휴일 제외)',
    chatAction: '채팅하기',
    applyHint: '예상 견적이 필요하시면 프로그램 신청을 이용해 주세요.',
    apply: '프로그램 신청',
    required: '필수 입력 항목',
    name: '이름',
    email: '이메일',
    phone: '연락처',
    organization: '기업·기관·단체명',
    optional: '선택',
    message: '문의 내용',
    missing: '필수 항목을 확인해 주세요.',
    emailInvalid: '이메일 주소를 올바르게 입력해 주세요. 예: name@example.com',
    sendError: '문의를 보내지 못했습니다. 잠시 후 다시 시도해 주세요.',
    sending: '보내는 중',
    sent: '문의가 전달되었습니다.',
    consent: '개인정보 수집 및 이용에 동의합니다.',
    consentRequired: '필수',
    consentNote: '수집된 정보는 프로그램 문의 확인 및 회신을 위해 사용됩니다.',
    submit: '문의 보내기',
    footnote: '보내주신 문의는 담당자가 검토한 후 이메일로 답변드립니다.',
  },
  en: {
    close: 'Close',
    kicker: 'Program inquiry',
    title: 'Inquire about a program',
    lead: 'Leave a question before dates or a quote. A coordinator will review it and reply by email.',
    chatTitle: 'Quick questions? Chat with us on KakaoTalk',
    chatHours: 'Weekdays 09:00–17:00 KST, excluding public holidays',
    chatAction: 'Start chat',
    applyHint: 'If you need an estimate, use the program application.',
    apply: 'Apply for a program',
    required: 'Required',
    name: 'Name',
    email: 'Email',
    phone: 'Phone',
    organization: 'Organization',
    optional: 'optional',
    message: 'Your question',
    missing: 'Please check the required fields.',
    emailInvalid: 'Please enter a valid email address. Example: name@example.com',
    sendError: 'Your inquiry was not sent. Please try again.',
    sending: 'Sending',
    sent: 'Your inquiry has been sent.',
    consent: 'I agree to the collection and use of personal information.',
    consentRequired: 'Required',
    consentNote: 'This information is used to review the inquiry and send a reply.',
    submit: 'Send inquiry',
    footnote: 'A staff member will review your inquiry and reply by email.',
  },
};

export function ProgramInquiryProvider({ locale = 'ko', children }) {
  const [open, setOpen] = useState(false);
  const openerRef = useRef(null);

  function openInquiry() {
    openerRef.current = document.activeElement;
    setOpen(true);
  }

  function closeInquiry() {
    setOpen(false);
    const opener = openerRef.current;
    openerRef.current = null;
    requestAnimationFrame(() => opener?.focus?.());
  }

  return (
    <InquiryContext value={{ openInquiry }}>
      {children}
      {open ? <ProgramInquiryDialog locale={locale} onClose={closeInquiry} /> : null}
    </InquiryContext>
  );
}

export function ProgramInquiryButton({ className, children }) {
  const { openInquiry } = use(InquiryContext);

  return (
    <button type="button" className={className} aria-haspopup="dialog" onClick={openInquiry}>
      {children}
    </button>
  );
}

function ProgramInquiryDialog({ locale, onClose }) {
  const copy = COPY[locale] ?? COPY.ko;
  const titleId = useId();
  const leadId = useId();
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const onCloseRef = useRef(onClose);
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');
  const submitLock = useRef(false);
  const apply = useProgramApply();

  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    const panel = panelRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    function onKeyDown(event) {
      if (event.key === 'Escape') {
        onCloseRef.current();
        return;
      }
      if (event.key !== 'Tab' || !panel) return;
      const focusable = [
        ...panel.querySelectorAll(
          'button:not(:disabled), input:not(:disabled), textarea:not(:disabled), select:not(:disabled), a[href]',
        ),
      ];
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  function openApplyFromInquiry() {
    onClose();
    apply?.openApply?.();
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitLock.current || status === 'pending' || status === 'done') return;
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const inquiry = String(data.get('message') ?? '').trim();
    if (!isInquiryEmail(email)) {
      setStatus('error');
      setMessage(copy.emailInvalid);
      return;
    }
    if (!name || !inquiry || data.get('consent') !== 'yes') {
      setStatus('error');
      setMessage(copy.missing);
      return;
    }

    data.set('locale', locale);
    data.set('website', honeypot);
    submitLock.current = true;
    setStatus('pending');
    setMessage('');
    try {
      const response = await fetch('/api/partnerships/inquiry', {
        method: 'POST',
        body: data,
      });
      const payload = await response.json().catch(() => null);
      if (!response.ok || !payload?.ok) {
        setStatus('error');
        setMessage(copy.sendError);
        return;
      }
      setStatus('done');
      setMessage(copy.sent);
    } catch {
      setStatus('error');
      setMessage(copy.sendError);
    } finally {
      submitLock.current = false;
    }
  }

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div className="pq-modal">
      <div className="pq-modal__backdrop" onClick={onClose} />
      <div
        className="pq-modal__panel"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={leadId}
      >
        <header className="pq-modal__head">
          <button
            type="button"
            className="pq-modal__close"
            ref={closeRef}
            onClick={onClose}
            aria-label={copy.close}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
            </svg>
          </button>
          <p className="pq-modal__kicker">{copy.kicker}</p>
          <h2 id={titleId}>{copy.title}</h2>
          <p className="pq-modal__lead" id={leadId}>
            {copy.lead}
          </p>
        </header>

        <form className="pq-modal__form" onSubmit={handleSubmit} noValidate>
          <a
            className="pq-modal__chat"
            href="https://pf.kakao.com/_xdZxnCX/chat"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 3C6.2 3 1.5 6.6 1.5 11c0 2.8 1.9 5.2 4.8 6.6L5 21.5l5-2.7 2 .2c5.8 0 10.5-3.6 10.5-8S17.8 3 12 3Z" />
            </svg>
            <span>
              {copy.chatTitle}
              <small>{copy.chatHours}</small>
            </span>
            <strong>{copy.chatAction} <span aria-hidden="true">↗</span></strong>
          </a>
          <label className="pq-modal__hp" aria-hidden="true">
            Website
            <input
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(event) => setHoneypot(event.target.value)}
            />
          </label>
          <p className="pq-modal__required">
            <span aria-hidden="true">*</span> {copy.required}
          </p>

          <div className="pq-modal__fields">
            <label className="pq-modal__field">
              <span>
                {copy.name}
                <span className="pq-modal__req" aria-hidden="true">*</span>
              </span>
              <input name="name" type="text" autoComplete="name" />
            </label>
            <label className="pq-modal__field">
              <span>
                {copy.email}
                <span className="pq-modal__req" aria-hidden="true">*</span>
              </span>
              <input name="email" type="email" autoComplete="email" />
            </label>
            <label className="pq-modal__field">
              <span>
                {copy.phone}
                <span className="pq-modal__opt">({copy.optional})</span>
              </span>
              <input name="phone" type="tel" autoComplete="tel" />
            </label>
            <label className="pq-modal__field">
              <span>
                {copy.organization}
                <span className="pq-modal__opt">({copy.optional})</span>
              </span>
              <input name="organization" type="text" autoComplete="organization" />
            </label>
          </div>

          <label className="pq-modal__field pq-modal__field--full">
            <span>
              {copy.message}
              <span className="pq-modal__req" aria-hidden="true">*</span>
            </span>
            <textarea name="message" rows={5} maxLength={2000} />
          </label>

          <footer className="pq-modal__foot">
            {apply?.openApply ? (
              <p className="pq-modal__apply-note">
                {copy.applyHint}{' '}
                <button type="button" className="pq-modal__apply" onClick={openApplyFromInquiry}>
                  {copy.apply}
                </button>
              </p>
            ) : (
              <p className="pq-modal__apply-note">{copy.applyHint}</p>
            )}
            <label className="pq-modal__consent">
              <input type="checkbox" name="consent" value="yes" />
              <span>
                {copy.consent}
                <span className="pq-modal__opt">({copy.consentRequired})</span>
              </span>
            </label>
            <p className="pq-modal__consent-note">{copy.consentNote}</p>
            {message ? (
              <p
                className={status === 'error' ? 'pq-modal__status pq-modal__status--error' : 'pq-modal__status'}
                role={status === 'error' ? 'alert' : 'status'}
              >
                {message}
              </p>
            ) : null}
            <button type="submit" className="pq-modal__submit" disabled={status === 'pending' || status === 'done'}>
              {status === 'pending' ? copy.sending : copy.submit}
            </button>
            <p className="pq-modal__footnote">{copy.footnote}</p>
          </footer>
        </form>
      </div>
    </div>,
    document.body,
  );
}
