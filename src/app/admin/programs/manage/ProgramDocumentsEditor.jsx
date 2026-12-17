'use client';

import { useState } from 'react';

const SLOTS = [
  { kind: 'brochure', label: '소개서' },
  { kind: 'plan', label: '운영계획서' },
];

const ACCEPT = '.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.hwp,.hwpx,.zip';

function documentsById(programs) {
  return Object.fromEntries(programs.map((program) => [program.id, program.documents]));
}

function FileRow({ program, slot, file, busyKey, onUpload, onRemove }) {
  const [picked, setPicked] = useState('');
  const key = `${program.id}:${slot.kind}`;
  const busy = busyKey === key;
  const locked = Boolean(busyKey);

  return (
    <form
      className="program-files__row"
      onSubmit={(event) => {
        onUpload(event, program, slot, () => setPicked(''));
      }}
    >
      <div className="program-files__copy">
        <span className="program-files__kicker">{slot.label}</span>
        <strong>{file?.name || '등록된 파일 없음'}</strong>
        <small>{picked ? `선택함 · ${picked}` : 'PDF, Word, Excel, PowerPoint, 한글, ZIP · 20MB 이하'}</small>
      </div>
      <div className="program-files__actions">
        {file?.url ? (
          <a className="an-btn an-btn--ghost an-btn--sm" href={file.url} target="_blank" rel="noopener noreferrer">
            보기
          </a>
        ) : null}
        <label className={`an-btn an-btn--secondary an-btn--sm${locked ? ' is-disabled' : ''}`}>
          파일 선택
          <input
            type="file"
            name="file"
            accept={ACCEPT}
            disabled={locked}
            onChange={(event) => setPicked(event.target.files?.[0]?.name || '')}
          />
        </label>
        <button type="submit" className="an-btn an-btn--primary an-btn--sm" disabled={locked}>
          {busy ? '저장 중' : file ? '바꾸기' : '올리기'}
        </button>
        {file ? (
          <button
            type="button"
            className="an-btn an-btn--danger-ghost an-btn--sm"
            disabled={locked}
            onClick={() => onRemove(program, slot)}
          >
            제거
          </button>
        ) : null}
      </div>
    </form>
  );
}

export default function ProgramDocumentsEditor({ programs, ready, loadMessage }) {
  const [documents, setDocuments] = useState(() => documentsById(programs));
  const [busyKey, setBusyKey] = useState('');
  const [notice, setNotice] = useState('');
  const [error, setError] = useState(ready ? '' : loadMessage || '첨부 파일을 불러오지 못했습니다.');

  function applyResult(result, successText) {
    if (!result.ok) {
      setNotice('');
      setError(result.message || '저장하지 못했습니다.');
      return false;
    }
    setDocuments((current) => ({ ...current, [result.programId]: result.documents }));
    setError('');
    setNotice(successText);
    return true;
  }

  async function upload(event, program, slot, clearPicked) {
    event.preventDefault();
    const input = event.currentTarget.elements.namedItem('file');
    const file = input instanceof HTMLInputElement ? input.files?.[0] : null;
    if (!file) {
      setNotice('');
      setError('파일을 선택해 주세요.');
      return;
    }

    const body = new FormData();
    body.set('programId', program.id);
    body.set('kind', slot.kind);
    body.set('file', file);
    const key = `${program.id}:${slot.kind}`;
    setBusyKey(key);
    setNotice('');
    setError('');
    try {
      const response = await fetch('/api/admin/program-documents', { method: 'POST', body });
      const result = await response.json();
      const saved = applyResult(result, `${program.title} ${slot.label}를 연결했습니다.`);
      if (saved) {
        clearPicked();
        if (input instanceof HTMLInputElement) input.value = '';
      }
    } catch {
      setError('파일을 올리지 못했습니다. 잠시 후 다시 시도해 주세요.');
    } finally {
      setBusyKey('');
    }
  }

  async function remove(program, slot) {
    const confirmed = window.confirm(
      `${program.title}의 ${slot.label}를 제거할까요? 공개된 페이지에서는 다운로드가 사라집니다.`
    );
    if (!confirmed) return;

    const key = `${program.id}:${slot.kind}`;
    setBusyKey(key);
    setNotice('');
    setError('');
    try {
      const response = await fetch('/api/admin/program-documents', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ programId: program.id, kind: slot.kind }),
      });
      const result = await response.json();
      applyResult(result, `${program.title} ${slot.label}를 제거했습니다.`);
    } catch {
      setError('파일을 제거하지 못했습니다. 잠시 후 다시 시도해 주세요.');
    } finally {
      setBusyKey('');
    }
  }

  return (
    <div className="program-files">
      <header className="adm-main__hd">
        <h1 className="adm-main__title">프로그램 관리</h1>
        <p className="adm-main__sub">
          프로그램마다 소개서와 운영계획서를 올리고 바꿉니다. 준비 중인 프로그램도 미리 올려 두면, 페이지가 공개될 때 그 파일이 다운로드로 연결됩니다.
        </p>
      </header>

      {error ? (
        <p className="adm-settings__feedback adm-settings__feedback--err" role="alert">
          {error}
        </p>
      ) : null}
      {notice ? (
        <p className="adm-settings__feedback adm-settings__feedback--ok" role="status">
          {notice}
        </p>
      ) : null}

      {programs.map((program) => (
        <section key={program.id} className="adm-settings__card program-files__card" aria-labelledby={`program-doc-${program.id}`}>
          <div className="adm-settings__card-hd program-files__hd">
            <div>
              <h2 className="adm-settings__card-title" id={`program-doc-${program.id}`}>
                {program.title}
              </h2>
              <p className="adm-settings__card-desc">
                {program.status === 'open'
                  ? '공개 페이지의 다운로드에 바로 연결됩니다.'
                  : '페이지가 공개되면 이 파일이 다운로드로 연결됩니다.'}
              </p>
            </div>
            <span className={`program-files__status${program.status === 'open' ? ' program-files__status--open' : ''}`}>
              {program.status === 'open' ? '신청 가능' : '준비 중'}
            </span>
          </div>
          <div className="adm-settings__card-bd">
            {SLOTS.map((slot) => (
              <FileRow
                key={slot.kind}
                program={program}
                slot={slot}
                file={documents[program.id]?.[slot.kind] ?? null}
                busyKey={busyKey}
                onUpload={upload}
                onRemove={remove}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
