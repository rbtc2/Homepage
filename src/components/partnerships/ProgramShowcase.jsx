'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

function revealItem(list, item) {
  if (!list || !item) return;
  const top = item.offsetTop;
  const bottom = top + item.offsetHeight;
  if (top < list.scrollTop) {
    list.scrollTop = top;
  } else if (bottom > list.scrollTop + list.clientHeight) {
    list.scrollTop = bottom - list.clientHeight;
  }
}

export default function ProgramShowcase({ programs, labels }) {
  const [activeId, setActiveId] = useState(programs[0]?.id ?? '');
  const listRef = useRef(null);
  const itemRefs = useRef(new Map());

  if (programs.length === 0) return null;

  const active = programs.find((program) => program.id === activeId) ?? programs[0];

  function select(id, { focus = false } = {}) {
    setActiveId(id);
    const item = itemRefs.current.get(id);
    if (focus) item?.focus();
    revealItem(listRef.current, item);
  }

  function onListKeyDown(event) {
    const index = programs.findIndex((program) => program.id === active.id);
    let next = index;

    if (event.key === 'ArrowDown') next = Math.min(programs.length - 1, index + 1);
    else if (event.key === 'ArrowUp') next = Math.max(0, index - 1);
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = programs.length - 1;
    else return;

    event.preventDefault();
    select(programs[next].id, { focus: true });
  }

  return (
    <div className="pp-showcase">
      <article className="pp-feature" aria-labelledby="pp-feature-title">
        <div key={active.id} className="pp-feature__stage">
          <div
            className="pp-feature__photo"
            role={active.image ? undefined : 'img'}
            aria-label={active.image ? undefined : active.placeholder}
          >
            {active.image ? (
              <Image
                src={active.image.src}
                alt={active.image.alt}
                fill
                sizes="(max-width: 860px) 100vw, 720px"
                quality={85}
                className="pp-feature__img"
              />
            ) : (
              <>
                <strong>{labels.photo}</strong>
                <span>{active.placeholder}</span>
              </>
            )}
            <span className={`pp-status pp-status--${active.status}`}>
              <span
                className={active.status === 'open' ? 'pp-dot pp-dot--open' : 'pp-dot'}
                aria-hidden="true"
              />
              {active.statusLabel}
            </span>
          </div>
          <div className="pp-feature__copy" aria-live="polite">
            <p className="pp-feature__cat">{active.category}</p>
            <h3 id="pp-feature-title">{active.title}</h3>
            <p className="pp-feature__lede">{active.lede}</p>
            {active.href ? (
              <Link className="pp-feature__more" href={active.href}>
                {labels.detail}
              </Link>
            ) : null}
          </div>
        </div>
      </article>

      <div className="pp-plist">
        <div className="pp-plist__head">
          <p id="pp-plist-label" className="pp-plist__label">
            {labels.list}
          </p>
          <span className="pp-plist__count">{String(programs.length).padStart(2, '0')}</span>
        </div>
        <div
          ref={listRef}
          className="pp-plist__scroll"
          role="listbox"
          aria-labelledby="pp-plist-label"
          onKeyDown={onListKeyDown}
        >
          {programs.map((program) => {
            const selected = program.id === active.id;
            return (
              <button
                key={program.id}
                ref={(node) => {
                  if (node) itemRefs.current.set(program.id, node);
                  else itemRefs.current.delete(program.id);
                }}
                type="button"
                role="option"
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                className={selected ? 'pp-plist__item is-selected' : 'pp-plist__item'}
                onClick={() => select(program.id)}
              >
                <span className="pp-plist__thumb" aria-hidden="true">
                  {program.image ? (
                    <Image
                      src={program.image.src}
                      alt=""
                      fill
                      sizes="64px"
                      className="pp-plist__thumb-img"
                    />
                  ) : (
                    <span className="pp-plist__thumb-fallback">
                      <svg width="22" height="22" viewBox="0 0 32 32" fill="none">
                        <rect x="3" y="6" width="26" height="20" rx="2" stroke="currentColor" strokeWidth="1.5" />
                        <circle cx="11" cy="13" r="2.5" stroke="currentColor" strokeWidth="1.5" />
                        <path
                          d="M3 22l7-6 5 4 4-3 10 7"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  )}
                </span>
                <span className="pp-plist__text">
                  <span className="pp-plist__title">{program.title}</span>
                  <span className="pp-plist__meta">
                    <span
                      className={program.status === 'open' ? 'pp-dot pp-dot--open' : 'pp-dot'}
                    />
                    <span>{program.statusLabel}</span>
                    <span className="pp-plist__cat">{program.category}</span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
