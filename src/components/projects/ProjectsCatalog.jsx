'use client';

import { useState } from 'react';

const PROJECTS = [
  {
    id: 'migrant-women-instructors',
    index: '01',
    title: '이주여성 문화강사 양성',
    lines: ['이주여성', '문화강사 양성'],
  },
];

export default function ProjectsCatalog() {
  const [activeId, setActiveId] = useState(PROJECTS[0].id);
  const active = PROJECTS.find((project) => project.id === activeId) ?? PROJECTS[0];

  function onTabKeyDown(event) {
    const current = PROJECTS.findIndex((project) => project.id === activeId);
    if (current < 0) return;

    let next = current;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      next = (current + 1) % PROJECTS.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      next = (current - 1 + PROJECTS.length) % PROJECTS.length;
    } else if (event.key === 'Home') {
      next = 0;
    } else if (event.key === 'End') {
      next = PROJECTS.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    const id = PROJECTS[next].id;
    setActiveId(id);
    document.getElementById(`pj-tab-${id}`)?.focus();
  }

  return (
    <div className="pj" lang="ko">
      <nav className="pj-cats" aria-label="진행 사업">
        <div className="pj-cats__inner">
          <p className="pj-cats__eyebrow">Programs</p>
          <div className="pj-cats__list" role="tablist" aria-orientation="horizontal">
            {PROJECTS.map((project) => {
              const selected = project.id === active.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  role="tab"
                  id={`pj-tab-${project.id}`}
                  className={selected ? 'pj-cat pj-cat--active' : 'pj-cat'}
                  aria-selected={selected}
                  aria-controls={`pj-panel-${project.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveId(project.id)}
                  onKeyDown={onTabKeyDown}
                >
                  <span className="pj-cat__index">{project.index}</span>
                  <span className="pj-cat__title">{project.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      <section
        key={active.id}
        className="pj-stage"
        role="tabpanel"
        id={`pj-panel-${active.id}`}
        aria-labelledby={`pj-tab-${active.id}`}
      >
        <div className="pj-stage__inner">
          <div className="pj-stage__top">
            <p className="pj-stage__brand">WORLD RIGHTS</p>
            <p className="pj-stage__kicker">진행 사업</p>
          </div>

          <div className="pj-stage__grid">
            <h2 className="pj-stage__title">
              {active.lines.map((line) => (
                <span key={line} className="pj-stage__line">
                  {line}
                </span>
              ))}
            </h2>
            <p className="pj-stage__num" aria-hidden="true">
              {active.index}
            </p>
          </div>
        </div>

        <svg
          className="pj-stage__wave"
          viewBox="0 0 1440 140"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 92 C 220 140, 420 28, 720 72 S 1180 132, 1440 48 V 140 H 0 Z"
            fill="rgba(255,255,255,0.06)"
          />
          <path
            d="M0 104 C 260 46, 540 128, 820 78 S 1180 36, 1440 96"
            fill="none"
            stroke="rgba(255,255,255,0.42)"
            strokeWidth="1.5"
          />
        </svg>
      </section>
    </div>
  );
}
