'use client';

import { createContext, use, useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

const CollaborationContext = createContext(null);

const TYPES = [
  { id: 'esg', ko: '기업 사회공헌·ESG', en: 'Corporate social contribution · ESG' },
  { id: 'project', ko: '공동사업·프로젝트', en: 'Joint project' },
  { id: 'education', ko: '교육·캠페인', en: 'Education · campaign' },
  { id: 'content', ko: '콘텐츠·홍보 협업', en: 'Content · communications' },
  { id: 'support', ko: '후원·자원 지원', en: 'Sponsorship · in-kind support' },
  { id: 'network', ko: '업무협약·네트워크', en: 'Agreement · network' },
  { id: 'other', ko: '기타 협업 제안', en: 'Another proposal' },
  { id: 'undecided', ko: '아직 정해지지 않았어요', en: 'Not decided yet' },
];

const COPY = {
  ko: {
    close: '닫기',
    kicker: "Let's Work Together",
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
    fileLabel: '제안서 또는 관련 자료 첨부',
    fileOptional: '선택',
    fileButton: '파일 선택',
    fileEmpty: '선택된 파일 없음',
    fileHint: 'PDF, DOCX, PPTX 등 · 최대 10MB (실제 구현 시 적용)',
    consent: '개인정보 수집 및 이용에 동의합니다.',
    consentRequired: '필수',
    consentNote: '수집된 정보는 협업 문의 검토 및 회신을 위해 사용됩니다.',
    submit: '협업 제안 보내기',
    footnote: '보내주신 제안은 담당자가 검토한 후 이메일로 답변드립니다.',
  },
  en: {
    close: 'Close',
    kicker: "Let's Work Together",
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
    fileLabel: 'Attach a proposal or related file',
    fileOptional: 'optional',
    fileButton: 'Choose file',
    fileEmpty: 'No file selected',
    fileHint: 'PDF, DOCX, PPTX, and similar · up to 10MB (applied when sending is connected)',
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

        <form
          className="pi-modal__form"
          onSubmit={(event) => {
            event.preventDefault();
          }}
        >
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
                  onChange={(event) => {
                    setFileName(event.target.files?.[0]?.name ?? '');
                  }}
                />
                <span className="pi-modal__file-btn">{copy.fileButton}</span>
                <span className="pi-modal__file-name">{fileName || copy.fileEmpty}</span>
              </label>
              <p className="pi-modal__hint">{copy.fileHint}</p>
            </div>
          </section>

          <footer className="pi-modal__foot">
            <label className="pi-modal__consent">
              <input type="checkbox" name="consent" />
              <span>
                {copy.consent}
                <span className="pi-modal__opt">({copy.consentRequired})</span>
              </span>
            </label>
            <p className="pi-modal__consent-note">{copy.consentNote}</p>
            <button type="button" className="pi-modal__submit">
              {copy.submit}
            </button>
            <p className="pi-modal__footnote">{copy.footnote}</p>
          </footer>
        </form>
      </div>
    </div>,
    document.body,
  );
}
