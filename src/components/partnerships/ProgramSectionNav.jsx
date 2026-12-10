'use client';

import { useEffect, useRef, useState } from 'react';

const ACTIVATION_LINE = 120;

function sectionTop(id) {
  const element = document.getElementById(id);
  return element ? element.getBoundingClientRect().top : null;
}

function sectionAtLine(items) {
  let current = '';
  for (const item of items) {
    const top = sectionTop(item.id);
    if (top !== null && top <= ACTIVATION_LINE) current = item.id;
  }

  const atBottom =
    window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  if (atBottom && items.length > 0) return items[items.length - 1].id;
  return current;
}

export default function ProgramSectionNav({ items, ariaLabel }) {
  const [activeId, setActiveId] = useState('');
  const lockRef = useRef('');

  useEffect(() => {
    let frame = 0;

    const publish = (id) => {
      setActiveId((prev) => (prev === id ? prev : id));
    };

    const update = () => {
      frame = 0;
      const locked = lockRef.current;
      if (locked) {
        const top = sectionTop(locked);
        const arrived = top !== null && top <= ACTIVATION_LINE;
        const atBottom =
          window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
        if (!arrived && !atBottom) {
          publish(locked);
          return;
        }
        lockRef.current = '';
      }
      publish(sectionAtLine(items));
    };

    const requestUpdate = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };

    const releaseLock = () => {
      if (!lockRef.current) return;
      lockRef.current = '';
      requestUpdate();
    };

    const onPointerDown = (event) => {
      const target = event.target;
      if (target instanceof Element && target.closest('.pp-spy')) return;
      releaseLock();
    };

    const onKeyDown = (event) => {
      if (
        event.key === 'ArrowDown' ||
        event.key === 'ArrowUp' ||
        event.key === 'PageDown' ||
        event.key === 'PageUp' ||
        event.key === 'Home' ||
        event.key === 'End' ||
        event.key === ' '
      ) {
        releaseLock();
      }
    };

    update();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    window.addEventListener('scrollend', releaseLock);
    window.addEventListener('wheel', releaseLock, { passive: true });
    window.addEventListener('touchmove', releaseLock, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerDown);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
      window.removeEventListener('scrollend', releaseLock);
      window.removeEventListener('wheel', releaseLock);
      window.removeEventListener('touchmove', releaseLock);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [items]);

  return (
    <nav className="pp-spy" aria-label={ariaLabel}>
      <ol>
        {items.map((item, index) => {
          const active = item.id === activeId;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={active ? 'is-active' : undefined}
                aria-current={active ? 'location' : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  const target = document.getElementById(item.id);
                  if (!target) return;
                  lockRef.current = item.id;
                  setActiveId(item.id);
                  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                  target.scrollIntoView({
                    behavior: reduceMotion ? 'auto' : 'smooth',
                    block: 'start',
                  });
                }}
              >
                <span className="pp-spy__num">{String(index + 1).padStart(2, '0')}</span>
                <span className="pp-spy__label">{item.label}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
