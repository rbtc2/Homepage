'use client';

import { useRef, useState } from 'react';

const SLOTS = [
  {
    kind: 'brochure',
    label: '소개서',
    hint: '참가자와 기관이 프로그램을 살펴볼 때 받는 자료입니다.',
  },
  {
    kind: 'plan',
    label: '운영계획서',
    hint: '일정, 준비물, 운영 방식을 검토할 때 받는 자료입니다.',
  },
];

const ACCEPT = '.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.hwp,.hwpx,.zip';

function documentsById(programs) {
  return Object.fromEntries(programs.map((program) => [program.id, program.documents]));
}

function fileMark(name) {
  const match = String(name ?? '').match(/\.([a-z0-9]{1,5})$/i);
  return match ? match[1].toUpperCase() : 'FILE';
}

function filledCount(documents) {
  return SLOTS.filter((slot) => documents?.[slot.kind]?.url).length;
}

function DocSheet({ program, slot, file, busy, locked, onUpload, onRemove }) {
  const inputRef = useRef(null);
  const [over, setOver] = useState(false);
  const depth = useRef(0);

  function take(nextFile) {
    if (!nextFile || locked) return;
    onUpload(program, slot, nextFile);
  }

  return (
    <article className={`program-desk__sheet${file ? ' has-file' : ''}${over ? ' is-over' : ''}`}>
      <header className="program-desk__sheet-hd">
        <span className="program-desk__mark" aria-hidden="true">
          {file ? fileMark(file.name) : '파일'}
        </span>
        <div>
          <h3>{slot.label}</h3>
          <p>{slot.hint}</p>
        </div>
      </header>

      <button
        type="button"
        className="program-desk__drop"
        disabled={locked}
        onClick={() => inputRef.current?.click()}
        onDragEnter={(event) => {
          event.preventDefault();
          depth.current += 1;
          setOver(true);
        }}
        onDragOver={(event) => {
          event.preventDefault();
          event.dataTransfer.dropEffect = 'copy';
        }}
        onDragLeave={() => {
          depth.current = Math.max(0, depth.current - 1);
          if (depth.current === 0) setOver(false);
        }}
        onDrop={(event) => {
          event.preventDefault();
          depth.current = 0;
          setOver(false);
          take(event.dataTransfer.files?.[0]);
        }}
      >
        {busy ? (
          <strong>올리고 있습니다</strong>
        ) : file ? (
          <>
            <strong>{file.name || '이름 없는 파일'}</strong>
            <span>다른 파일로 바꾸려면 여기에 놓으세요</span>
          </>
        ) : (
          <>
            <strong>파일을 놓거나 눌러 선택</strong>
            <span>PDF, Word, Excel, PowerPoint, 한글, ZIP · 20MB</span>
          </>
        )}
      </button>

      <input
        ref={inputRef}
        type="file"
        accept={ACCEPT}
        hidden
        disabled={locked}
        onChange={(event) => {
          take(event.target.files?.[0]);
          event.target.value = '';
        }}
      />

      <footer className="program-desk__sheet-ft">
        {file?.url ? (
          <a href={file.url} target="_blank" rel="noopener noreferrer">
            열어 보기
          </a>
        ) : (
          <span>아직 연결된 파일이 없습니다</span>
        )}
        {file ? (
          <button type="button" disabled={locked} onClick={() => onRemove(program, slot)}>
            제거
          </button>
        ) : null}
      </footer>
    </article>
  );
}

export default function ProgramDocumentsEditor({ programs, ready, loadMessage }) {
  const [documents, setDocuments] = useState(() => documentsById(programs));
  const [selectedId, setSelectedId] = useState(programs[0]?.id ?? '');
  const [busyKey, setBusyKey] = useState('');
  const [notice, setNotice] = useState('');
  const [error, setError] = useState(ready ? '' : loadMessage || '첨부 파일을 불러오지 못했습니다.');

  const selected = programs.find((program) => program.id === selectedId) ?? programs[0];

  function applyResult(result, successText) {
    if (!result.ok) {
      setNotice('');
      setError(result.message || '저장하지 못했습니다.');
      return;
    }
    setDocuments((current) => ({ ...current, [result.programId]: result.documents }));
    setError('');
    setNotice(successText);
  }

  async function upload(program, slot, file) {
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
      applyResult(result, `${program.short} ${slot.label}를 연결했습니다.`);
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
      applyResult(result, `${program.short} ${slot.label}를 제거했습니다.`);
    } catch {
      setError('파일을 제거하지 못했습니다. 잠시 후 다시 시도해 주세요.');
    } finally {
      setBusyKey('');
    }
  }

  return (
    <div className="program-desk">
      <header className="adm-main__hd">
        <h1 className="adm-main__title">프로그램 관리</h1>
        <p className="adm-main__sub">프로그램을 고르고, 소개서와 운영계획서를 그 자리에 올려 두세요.</p>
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

      <div className="program-desk__layout">
        <nav className="program-desk__nav" aria-label="프로그램">
          {programs.map((program) => {
            const count = filledCount(documents[program.id]);
            const current = program.id === selected?.id;
            return (
              <button
                key={program.id}
                type="button"
                className={`program-desk__pick${current ? ' is-current' : ''}`}
                aria-current={current ? 'true' : undefined}
                onClick={() => {
                  setSelectedId(program.id);
                  setNotice('');
                  setError(ready ? '' : loadMessage || '');
                }}
              >
                <span className="program-desk__pick-name">{program.short || program.title}</span>
                <span className="program-desk__pick-meta">
                  <i className={program.status === 'open' ? 'is-open' : ''} />
                  {program.status === 'open' ? '신청 가능' : '준비 중'}
                  <b>
                    {count}/{SLOTS.length}
                  </b>
                </span>
              </button>
            );
          })}
        </nav>

        {selected ? (
          <section className="program-desk__stage" aria-labelledby="program-desk-title">
            <header className="program-desk__stage-hd">
              <div>
                <p className="program-desk__kicker">{selected.status === 'open' ? '공개 중' : '페이지 준비 중'}</p>
                <h2 id="program-desk-title">{selected.title}</h2>
              </div>
              <p>
                {selected.status === 'open'
                  ? '올리면 프로그램 페이지의 다운로드가 바로 바뀝니다.'
                  : '페이지가 열리면 이 파일이 다운로드로 연결됩니다.'}
              </p>
            </header>
            <div className="program-desk__sheets">
              {SLOTS.map((slot) => (
                <DocSheet
                  key={slot.kind}
                  program={selected}
                  slot={slot}
                  file={documents[selected.id]?.[slot.kind] ?? null}
                  busy={busyKey === `${selected.id}:${slot.kind}`}
                  locked={Boolean(busyKey)}
                  onUpload={upload}
                  onRemove={remove}
                />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
