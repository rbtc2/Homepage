'use client';

import { createContext, use, useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  isProposalEmail,
  MAX_PROPOSAL_BYTES,
  MAX_PROPOSAL_MB,
  proposalContentType,
  PROPOSAL_TYPES,
} from '@/lib/collaboration-proposal';

const CollaborationContext = createContext(null);
const TYPES = PROPOSAL_TYPES;

const COPY = {
  ko: {
    close: '닫기',
    kicker: 'Work With Us',
    title: ['새로운 변화를,', '함께 만들어가요.'],
    lead: '월드라이츠와 함께하고 싶은 아이디어가 있으신가요? 작은 제안부터 새로운 프로젝트까지, 다양한 협업의 가능성을 기다립니다.',
    required: '필수 입력 항목',
    typeTitle: '어떤 협업을 생각하고 계신가요?',
    typeHint: '관심 있는 협업 유형을 선택해 주세요. (복수 선택 가능)',
    infoTitle: '제안자 정보',
    org: '기업·기관·단체명',
    name: '담당자 성함',
    phone: '연락처',
    phoneOptional: '선택',
    email: '이메일',
    proposalTitle: '협업 제안 내용',
    proposalLabel: '제안 내용',
    fileLabel: '제안서 또는 관련 자료 첨부',
    fileOptional: '선택',
    fileButton: '파일 선택',
    fileEmpty: '선택된 파일 없음',
    fileHint: `PDF, DOCX, PPTX 등 · 최대 ${MAX_PROPOSAL_MB}MB · 이보다 큰 파일은`,
    fileHintTail: '로 보내 주세요.',
    fileSize: `첨부파일은 ${MAX_PROPOSAL_MB}MB 이하만 보낼 수 있습니다. 더 큰 파일은 official@worldrights.or.kr로 보내 주세요.`,
    fileType: 'PDF, DOC, DOCX, PPT, PPTX 파일만 첨부할 수 있습니다.',
    missing: '필수 항목을 확인해 주세요.',
    sendError: '제안을 보내지 못했습니다. 잠시 후 다시 시도해 주세요.',
    sending: '보내는 중',
    sent: '제안이 전달되었습니다.',
    consent: '개인정보 수집 및 이용에 동의합니다.',
    consentRequired: '필수',
    consentNote: '수집된 정보는 협업 문의 검토 및 회신을 위해 사용됩니다.',
    submit: '협업 제안 보내기',
    footnote: '보내주신 제안은 담당자가 검토한 후 이메일로 답변드립니다.',
  },
  en: {
    close: 'Close',
    kicker: 'Work With Us',
    title: ['A new change,', 'made together.'],
    lead: 'Do you have an idea to pursue with World Rights? From a small suggestion to a new project, we welcome many kinds of collaboration.',
    required: 'Required',
    typeTitle: 'What kind of collaboration do you have in mind?',
    typeHint: 'Choose the types you are interested in. You can select more than one.',
    infoTitle: 'About you',
    org: 'Organization',
    name: 'Name',
    phone: 'Phone',
    phoneOptional: 'optional',
    email: 'Email',
    proposalTitle: 'Your proposal',
    proposalLabel: 'Proposal',
    fileLabel: 'Attach a proposal or related file',
    fileOptional: 'optional',
    fileButton: 'Choose file',
    fileEmpty: 'No file selected',
    fileHint: `PDF, DOCX, PPTX, and similar · up to ${MAX_PROPOSAL_MB}MB · For a larger file, email`,
    fileHintTail: '.',
    fileSize: `Please attach a file of ${MAX_PROPOSAL_MB}MB or less. For a larger file, email official@worldrights.or.kr.`,
    fileType: 'Please attach a PDF, DOC, DOCX, PPT, or PPTX file.',
    missing: 'Please check the required fields.',
    sendError: 'Your proposal was not sent. Please try again.',
    sending: 'Sending',
    sent: 'Your proposal has been sent.',
    consent: 'I agree to the collection and use of personal information.',
    consentRequired: 'Required',
    consentNote: 'This information is used to review the inquiry and send a reply.',
    submit: 'Send collaboration proposal',
    footnote: 'A staff member will review your proposal and reply by email.',
  },
};

export function CollaborationProvider({ locale = 'ko', children }) {
  const [open, setOpen] = useState(false);
  const openerRef = useRef(null);

  function openDialog() {
    openerRef.current = document.activeElement;
    setOpen(true);
  }

  function closeDialog() {
    setOpen(false);
    const opener = openerRef.current;
    openerRef.current = null;
    requestAnimationFrame(() => opener?.focus?.());
  }

  return (
    <CollaborationContext value={{ openDialog }}>
      {children}
      {open ? <CollaborationDialog locale={locale} onClose={closeDialog} /> : null}
    </CollaborationContext>
  );
}

export function CollaborateButton({ children }) {
  const { openDialog } = use(CollaborationContext);

  return (
    <button type="button" className="pi-btn" aria-haspopup="dialog" onClick={openDialog}>
      {children}
    </button>
  );
}

function CollaborationDialog({ locale, onClose }) {
  const copy = COPY[locale] ?? COPY.ko;
  const titleId = useId();
  const leadId = useId();
  const typeLegendId = useId();
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const onCloseRef = useRef(onClose);
  const [types, setTypes] = useState(() => []);
  const [fileName, setFileName] = useState('');
  const [fileError, setFileError] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');
  const submitLock = useRef(false);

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

  function toggleType(id) {
    setTypes((current) => {
      if (id === 'undecided') {
        return current.includes('undecided') ? [] : ['undecided'];
      }
      const next = current.filter((item) => item !== 'undecided' && item !== id);
      return current.includes(id) ? next : [...next, id];
    });
  }

  function chooseFile(event) {
    const file = event.target.files?.[0];
    if (!file) {
      setFileName('');
      setFileError('');
      return;
    }
    if (file.size > MAX_PROPOSAL_BYTES) {
      event.target.value = '';
      setFileName('');
      setFileError(copy.fileSize);
      return;
    }
    if (!proposalContentType(file.name)) {
      event.target.value = '';
      setFileName('');
      setFileError(copy.fileType);
      return;
    }
    setFileName(file.name);
    setFileError('');
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitLock.current || status === 'pending' || status === 'done') return;
    const data = new FormData(event.currentTarget);
    const organization = String(data.get('organization') ?? '').trim();
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const selected = data.getAll('types');
    if (fileError) {
      setStatus('error');
      setMessage(fileError);
      return;
    }
    if (selected.length === 0 || !organization || !name || !isProposalEmail(email) || data.get('consent') !== 'yes') {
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
      const response = await fetch('/api/partnerships/proposal', {
        method: 'POST',
        body: data,
      });
      const payload = await response.json().catch(() => null);
      if (response.status === 413 || payload?.errors?.attachment === 'size') {
        setStatus('error');
        setMessage(copy.fileSize);
        return;
      }
      if (payload?.errors?.attachment === 'type') {
        setStatus('error');
        setMessage(copy.fileType);
        return;
      }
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
    <div className="pi-modal">
      <div className="pi-modal__backdrop" onClick={onClose} />
      <div
        className="pi-modal__panel"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={leadId}
      >
        <header className="pi-modal__head">
          <button
            type="button"
            className="pi-modal__close"
            ref={closeRef}
            onClick={onClose}
            aria-label={copy.close}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
            </svg>
          </button>
          <p className="pi-modal__kicker">{copy.kicker}</p>
          <h2 id={titleId}>
            {copy.title[0]}
            <br />
            {copy.title[1]}
          </h2>
          <p className="pi-modal__lead" id={leadId}>
            {copy.lead}
          </p>
        </header>

        <form className="pi-modal__form" onSubmit={handleSubmit} noValidate>
          <label className="pi-modal__hp" aria-hidden="true">
            Website
            <input
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(event) => setHoneypot(event.target.value)}
            />
          </label>
          <p className="pi-modal__required">
            <span aria-hidden="true">*</span> {copy.required}
          </p>

          <section className="pi-modal__section" aria-labelledby={typeLegendId}>
            <h3 id={typeLegendId}>
              <span className="pi-modal__num">1</span>{' '}
              {copy.typeTitle}
              <span className="pi-modal__req" aria-hidden="true">*</span>
            </h3>
            <p className="pi-modal__hint">{copy.typeHint}</p>
            <div className="pi-modal__types">
              {TYPES.map((type) => {
                const checked = types.includes(type.id);
                return (
                  <label key={type.id} className={checked ? 'pi-modal__type is-on' : 'pi-modal__type'}>
                    <input
                      type="checkbox"
                      name="types"
                      value={type.id}
                      checked={checked}
                      onChange={() => toggleType(type.id)}
                    />
                    <span>{type[locale] ?? type.ko}</span>
                  </label>
                );
              })}
            </div>
          </section>

          <section className="pi-modal__section">
            <h3>
              <span className="pi-modal__num">2</span>{' '}
              {copy.infoTitle}
            </h3>
            <div className="pi-modal__fields">
              <label className="pi-modal__field">
                <span>
                  {copy.org}
                  <span className="pi-modal__req" aria-hidden="true">*</span>
                </span>
                <input name="organization" type="text" autoComplete="organization" />
              </label>
              <label className="pi-modal__field">
                <span>
                  {copy.name}
                  <span className="pi-modal__req" aria-hidden="true">*</span>
                </span>
                <input name="name" type="text" autoComplete="name" />
              </label>
              <label className="pi-modal__field">
                <span>
                  {copy.phone}
                  <span className="pi-modal__opt">({copy.phoneOptional})</span>
                </span>
                <input name="phone" type="tel" autoComplete="tel" />
              </label>
              <label className="pi-modal__field">
                <span>
                  {copy.email}
                  <span className="pi-modal__req" aria-hidden="true">*</span>
                </span>
                <input name="email" type="email" autoComplete="email" />
              </label>
            </div>
          </section>

          <section className="pi-modal__section">
            <h3>
              <span className="pi-modal__num">3</span>{' '}
              {copy.proposalTitle}
            </h3>
            <label className="pi-modal__field pi-modal__field--full">
              <span>
                {copy.proposalLabel}
                <span className="pi-modal__opt">({copy.fileOptional})</span>
              </span>
              <textarea name="proposal" rows={5} maxLength={4000} />
            </label>
            <div className="pi-modal__file-block">
              <p className="pi-modal__file-label">
                {copy.fileLabel}
                <span className="pi-modal__opt">({copy.fileOptional})</span>
              </p>
              <label className="pi-modal__file">
                <input
                  type="file"
                  name="attachment"
                  accept=".pdf,.doc,.docx,.ppt,.pptx,application/pdf"
                  onChange={chooseFile}
                />
                <span className="pi-modal__file-btn">{copy.fileButton}</span>
                <span className="pi-modal__file-name">{fileName || copy.fileEmpty}</span>
              </label>
              <p className={fileError ? 'pi-modal__hint pi-modal__hint--error' : 'pi-modal__hint'}>
                {fileError || (
                  <>
                    {copy.fileHint}{' '}
                    <a href="mailto:official@worldrights.or.kr">official@worldrights.or.kr</a>
                    {copy.fileHintTail}
                  </>
                )}
              </p>
            </div>
          </section>

          <footer className="pi-modal__foot">
            <label className="pi-modal__consent">
              <input type="checkbox" name="consent" value="yes" />
              <span>
                {copy.consent}
                <span className="pi-modal__opt">({copy.consentRequired})</span>
              </span>
            </label>
            <p className="pi-modal__consent-note">{copy.consentNote}</p>
            {message ? (
              <p className={status === 'error' ? 'pi-modal__status pi-modal__status--error' : 'pi-modal__status'} role={status === 'error' ? 'alert' : 'status'}>
                {message}
              </p>
            ) : null}
            <button type="submit" className="pi-modal__submit" disabled={status === 'pending' || status === 'done'}>
              {status === 'pending' ? copy.sending : copy.submit}
            </button>
            <p className="pi-modal__footnote">{copy.footnote}</p>
          </footer>
        </form>
      </div>
    </div>,
    document.body,
  );
}
