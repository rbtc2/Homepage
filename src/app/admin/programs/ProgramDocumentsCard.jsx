'use client';

import { useState } from 'react';

const SLOTS = [
  {
    kind: 'brochure',
    label: '프로그램 소개서',
    hint: '프로그램 페이지의 소개서 다운로드에 연결됩니다.',
  },
  {
    kind: 'plan',
    label: '프로그램 운영계획서',
    hint: '프로그램 페이지의 운영계획서 다운로드에 연결됩니다.',
  },
];

const ACCEPT = '.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.hwp,.hwpx,.zip';

export default function ProgramDocumentsCard({ initial, ready, loadMessage }) {
  const [documents, setDocuments] = useState(initial);
  const [busyKind, setBusyKind] = useState('');
  const [notice, setNotice] = useState(null);

  async function upload(event, kind) {
    event.preventDefault();
    const input = event.currentTarget.elements.namedItem('file');
    const file = input instanceof HTMLInputElement ? input.files?.[0] : null;
    if (!file) {
      setNotice({ type: 'err', text: '파일을 선택해 주세요.' });
      return;
    }

    const body = new FormData();
    body.set('kind', kind);
    body.set('file', file);
    setBusyKind(kind);
    setNotice(null);
    try {
      const response = await fetch('/api/admin/program-documents', { method: 'POST', body });
      const result = await response.json();
      if (!result.ok) {
        setNotice({ type: 'err', text: result.message || '파일을 올리지 못했습니다.' });
        return;
      }
      setDocuments(result.documents);
      if (input instanceof HTMLInputElement) input.value = '';
      setNotice({ type: 'ok', text: '파일을 프로그램 페이지에 연결했습니다.' });
    } catch {
      setNotice({ type: 'err', text: '파일을 올리지 못했습니다. 잠시 후 다시 시도해 주세요.' });
    } finally {
      setBusyKind('');
    }
  }

  async function remove(kind) {
    const confirmed = window.confirm('이 파일을 제거할까요? 프로그램 페이지의 다운로드가 사라집니다.');
    if (!confirmed) return;

    setBusyKind(kind);
    setNotice(null);
    try {
      const response = await fetch('/api/admin/program-documents', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind }),
      });
      const result = await response.json();
      if (!result.ok) {
        setNotice({ type: 'err', text: result.message || '파일을 제거하지 못했습니다.' });
        return;
      }
      setDocuments(result.documents);
      setNotice({ type: 'ok', text: '파일을 제거했습니다.' });
    } catch {
      setNotice({ type: 'err', text: '파일을 제거하지 못했습니다. 잠시 후 다시 시도해 주세요.' });
    } finally {
      setBusyKind('');
    }
  }

  return (
    <section className="adm-settings__card adm-program-docs" aria-labelledby="program-documents-title">
      <div className="adm-settings__card-hd">
        <h2 className="adm-settings__card-title" id="program-documents-title">
          프로그램 관리
        </h2>
        <p className="adm-settings__card-desc">
          마트료시카 프로그램 페이지의 소개서와 운영계획서를 올리고 바꿉니다. PDF, Word, Excel,
          PowerPoint, 한글(HWP), ZIP 파일을 올릴 수 있고, 크기는 20MB까지입니다.
        </p>
      </div>
      <div className="adm-settings__card-bd">
        {notice ? (
          <p
            className={`adm-settings__feedback adm-settings__feedback--${notice.type === 'ok' ? 'ok' : 'err'}`}
            role="status"
          >
            {notice.text}
          </p>
        ) : null}
        {ready ? (
          SLOTS.map((slot) => {
            const file = documents?.[slot.kind] ?? null;
            const busy = busyKind === slot.kind;
            return (
              <form key={slot.kind} className="adm-program-doc" onSubmit={(event) => upload(event, slot.kind)}>
                <div className="an-field">
                  <span className="an-field__label">{slot.label}</span>
                  <p className="adm-program-doc__current">
                    {file?.url ? (
                      <a href={file.url} target="_blank" rel="noopener noreferrer">
                        {file.name || '현재 파일 보기'}
                      </a>
                    ) : (
                      '등록된 파일 없음'
                    )}
                  </p>
                  <p className="an-field__help">{slot.hint}</p>
                  <input
                    className="adm-program-doc__file"
                    type="file"
                    name="file"
                    accept={ACCEPT}
                    disabled={Boolean(busyKind)}
                  />
                </div>
                <div className="adm-settings__actions">
                  <button type="submit" className="an-btn an-btn--primary" disabled={Boolean(busyKind)}>
                    {busy ? '저장 중…' : file ? '바꾸기' : '올리기'}
                  </button>
                  {file ? (
                    <button
                      type="button"
                      className="an-btn an-btn--danger-ghost"
                      disabled={Boolean(busyKind)}
                      onClick={() => remove(slot.kind)}
                    >
                      제거
                    </button>
                  ) : null}
                </div>
              </form>
            );
          })
        ) : (
          <p className="adm-settings__feedback adm-settings__feedback--err" role="status">
            {loadMessage || '첨부 파일을 불러오지 못했습니다.'}
          </p>
        )}
      </div>
    </section>
  );
}
