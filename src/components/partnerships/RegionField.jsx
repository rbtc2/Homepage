'use client';

import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { isKnownRegion, resolveRegionQuery, searchRegions } from '@/lib/kr-regions.mjs';

const HELP_ID = 'pa-region-help';

function placeList(input, list) {
  const rect = input.getBoundingClientRect();
  const gap = 4;
  const below = window.innerHeight - rect.bottom - gap;
  const above = rect.top - gap;
  const openUp = below < 180 && above > below;
  const maxHeight = Math.max(120, Math.min(240, openUp ? above : below));
  list.style.width = `${rect.width}px`;
  list.style.left = `${rect.left}px`;
  list.style.maxHeight = `${maxHeight}px`;
  list.style.top = openUp
    ? `${Math.max(8, rect.top - gap - list.offsetHeight)}px`
    : `${rect.bottom + gap}px`;
}

export function RegionField({ value, onChange, error }) {
  const listId = useId();
  const rootRef = useRef(null);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const [query, setQuery] = useState(value);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const { regions, total } = searchRegions(query);
  const safeActive = regions.length === 0 ? 0 : Math.min(active, regions.length - 1);
  const listOpen = open && regions.length > 0;
  const describedBy = error ? `${HELP_ID} pa-error-region` : HELP_ID;

  useEffect(() => {
    if (document.activeElement === inputRef.current) return;
    setQuery(value);
  }, [value]);

  useLayoutEffect(() => {
    if (!listOpen) return undefined;
    const anchor = rootRef.current;
    const list = listRef.current;
    if (!anchor || !list) return undefined;

    function place() {
      placeList(anchor, list);
    }

    place();
    const scroller = anchor.closest('.pa__body');
    scroller?.addEventListener('scroll', place, { passive: true });
    window.addEventListener('resize', place);
    return () => {
      scroller?.removeEventListener('scroll', place);
      window.removeEventListener('resize', place);
    };
  }, [error, listOpen, query, regions.length]);

  useEffect(() => {
    if (!listOpen) return undefined;
    document.getElementById(`${listId}-opt-${safeActive}`)?.scrollIntoView({ block: 'nearest' });
    return undefined;
  }, [listId, listOpen, safeActive]);

  useEffect(() => {
    if (!open) return undefined;

    function onPointerDown(event) {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (rootRef.current?.contains(target) || listRef.current?.contains(target)) return;
      setOpen(false);
    }

    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, [open]);

  function commit(name) {
    onChange(name);
    setQuery(name);
    setOpen(false);
    setActive(0);
  }

  function onInputChange(event) {
    const next = event.target.value;
    setQuery(next);
    setActive(0);
    setOpen(true);
    const exact = isKnownRegion(next.trim()) ? next.trim() : '';
    if (exact !== value) onChange(exact);
  }

  function onInputBlur() {
    const resolved = resolveRegionQuery(query);
    if (resolved) {
      setQuery(resolved);
      if (resolved !== value) onChange(resolved);
    } else if (value) {
      onChange('');
    }
    setOpen(false);
  }

  function onInputKeyDown(event) {
    if (event.nativeEvent.isComposing) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!listOpen) {
        setOpen(true);
        return;
      }
      setActive((current) => Math.min(current + 1, regions.length - 1));
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!listOpen) return;
      setActive((current) => Math.max(current - 1, 0));
      return;
    }

    if (event.key === 'Enter') {
      event.preventDefault();
      if (listOpen) commit(regions[safeActive].name);
      return;
    }

    if (event.key === 'Escape' && open) {
      event.preventDefault();
      event.stopPropagation();
      setOpen(false);
    }
  }

  const list = listOpen ? (
    <ul
      id={listId}
      ref={listRef}
      className="pa-region__list"
      role="listbox"
      aria-label="희망 진행 지역 후보"
    >
      {regions.map((region, index) => {
        const selected = index === safeActive;
        return (
          <li
            key={region.code}
            id={`${listId}-opt-${index}`}
            role="option"
            className={selected ? 'pa-region__option is-active' : 'pa-region__option'}
            aria-selected={selected}
            onPointerDown={(event) => event.preventDefault()}
            onMouseEnter={() => setActive(index)}
            onClick={() => commit(region.name)}
          >
            {region.name}
          </li>
        );
      })}
      {total > regions.length ? (
        <li className="pa-region__more" role="presentation">
          계속 입력하면 목록이 줄어듭니다.
        </li>
      ) : null}
    </ul>
  ) : null;

  return (
    <div className="pa-region" ref={rootRef}>
      <input
        id="pa-field-region"
        ref={inputRef}
        className="pa-input"
        type="text"
        role="combobox"
        maxLength={80}
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        placeholder="예: 서울시 동작구"
        value={query}
        aria-invalid={error ? true : undefined}
        aria-autocomplete="list"
        aria-expanded={listOpen}
        aria-controls={listId}
        aria-activedescendant={listOpen ? `${listId}-opt-${safeActive}` : undefined}
        aria-describedby={describedBy}
        onChange={onInputChange}
        onFocus={() => {
          if (query.trim()) setOpen(true);
        }}
        onBlur={onInputBlur}
        onKeyDown={onInputKeyDown}
      />
      <p className="pa-help" id={HELP_ID}>
        시·도나 시·군·구를 입력한 뒤 목록에서 선택해 주세요.
      </p>
      {error ? (
        <p className="pa-error" id="pa-error-region" role="alert">
          {error}
        </p>
      ) : null}
      {open && query.trim() && regions.length === 0 ? (
        <p className="pa-region__empty" role="status">
          해당하는 지역이 없습니다.
        </p>
      ) : null}
      {list && typeof document !== 'undefined' ? createPortal(list, document.body) : null}
    </div>
  );
}
