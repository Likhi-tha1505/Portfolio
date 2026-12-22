'use client';

import { useState } from 'react';
import type { ProjectData } from '@/lib/default-data';
import { HudHeader } from './HudHeader';
import { UniverseDock } from './UniverseDock';
import { MiniLikhitha } from './MiniLikhitha';

export function ProjectVerseClient({ projects }: { projects: ProjectData[] }) {
  const [activeSlug, setActiveSlug] = useState<string>(projects[0]?.slug || 'eunoia');
  const [cameraFocused, setCameraFocused] = useState(false);
  const [terminalClosed, setTerminalClosed] = useState(false);
  const [terminalMinimized, setTerminalMinimized] = useState(false);

  const activeProject = projects.find((p) => p.slug === activeSlug) ?? projects[0];

  function handleSelectProject(slug: string) {
    setActiveSlug(slug);
    setCameraFocused(true);
    setTerminalClosed(false);
    setTerminalMinimized(false);
  }

  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-surface flex flex-col justify-between">
      {/* Layer 1: Cosmic Observatory Backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <img
          src="/images/projects/bg.png"
          alt="Futuristic orbital space observatory overlooking a cosmic purple galaxy"
          className="w-full h-full object-cover object-center opacity-75"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 70% at 42% 52%, rgba(8, 8, 23, 0.34) 0%, rgba(8, 8, 23, 0.74) 68%, rgba(8, 8, 23, 0.94) 100%), linear-gradient(180deg, rgba(8, 8, 23, 0.72) 0%, rgba(8, 8, 23, 0.24) 45%, rgba(8, 8, 23, 0.88) 100%)',
          }}
        />
      </div>

      {/* Layer 2: Particles */}
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden" aria-hidden="true">
        <span className="animate-particle-a absolute left-[18%] top-[26%] w-1.5 h-1.5 rounded-full bg-electric-blue/70 blur-[0.5px]" />
        <span className="animate-particle-b absolute left-[48%] top-[20%] w-1.5 h-1.5 rounded-full bg-lavender/70 blur-[0.5px]" />
        <span className="animate-particle-a absolute right-[32%] bottom-[26%] w-2 h-2 rounded-full bg-secondary/60 blur-[1px]" />
      </div>

      <HudHeader
        badgeText="03 // PROJECTVERSE"
        statusText="PROJECT ARCHIVE · ONLINE"
        showBackButton
      />

      <section
        aria-label="ProjectVerse Orbital System"
        className="relative z-20 flex-1 flex flex-col justify-center px-gutter-md md:px-hud-margin py-gutter-sm max-w-[1340px] w-full mx-auto gap-gutter-md"
      >
        {/* Title & Orbital Quick Selector */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-display text-headline-lg text-on-surface">PROJECTVERSE</h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Ideas become experiments. Experiments become possibilities.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-xs">
            <span className="font-mono text-mono-meta text-lavender px-gutter-sm py-gutter-xs rounded-full bg-surface-container/70 border border-outline-variant tabular-nums">
              {projects.length} ORBITAL WORLDS ACTIVE
            </span>
            <button
              type="button"
              onClick={() => setCameraFocused(false)}
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-surface-container/70 text-on-surface-variant border border-outline-variant hover:text-on-surface hover:border-lavender/50 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender"
            >
              <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                center_focus_strong
              </span>
              <span className="font-label text-label-lg">Reset Orbit</span>
            </button>
          </div>
        </div>

        {/* 12-Column Responsive Orbital Observatory + Project Terminal */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-stretch min-h-[540px]">
          {/* Left/Center: Orbital Engineering Universe */}
          <div className="md:col-span-7 lg:col-span-8 relative min-h-[400px] md:min-h-[540px] rounded-lg bg-surface-container/45 backdrop-blur-md border border-lavender/20 overflow-hidden shadow-[0_16px_48px_rgba(8,8,23,0.65)] p-gutter-md md:p-0">
            <div
              className="md:absolute md:inset-0 transition-transform duration-500 ease-out"
              style={{
                transform:
                  cameraFocused && activeProject
                    ? `translate(${activeProject.camX}px, ${activeProject.camY}px) scale(1.06)`
                    : 'translate(0px, 0px) scale(1)',
              }}
            >
              {/* SVG Orbital Rings & Pathways (md+) */}
              <svg
                className="hidden md:block pointer-events-none absolute inset-0 w-full h-full"
                viewBox="0 0 800 540"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <ellipse
                  cx="400"
                  cy="270"
                  rx="190"
                  ry="125"
                  transform="rotate(-10 400 270)"
                  fill="none"
                  stroke="#8B5CF6"
                  strokeOpacity="0.22"
                  strokeWidth="1.2"
                  strokeDasharray="4 6"
                />
                <ellipse
                  cx="400"
                  cy="270"
                  rx="295"
                  ry="190"
                  transform="rotate(6 400 270)"
                  fill="none"
                  stroke="#60A5FA"
                  strokeOpacity="0.18"
                  strokeWidth="1"
                  strokeDasharray="3 7"
                />
                <circle
                  cx="400"
                  cy="270"
                  r="78"
                  fill="none"
                  stroke="#C4B5FD"
                  strokeOpacity="0.24"
                  strokeWidth="1"
                />
                {projects.map((p) => {
                  const isSel = p.slug === activeProject?.slug;
                  if (isSel) {
                    return (
                      <path
                        key={`link-${p.id}`}
                        className="animate-dash-flow"
                        d={`M 400 270 L ${p.posX} ${p.posY}`}
                        fill="none"
                        stroke="#60A5FA"
                        strokeOpacity={0.85}
                        strokeWidth={2}
                        strokeDasharray="5 5"
                      />
                    );
                  }
                  return (
                    <line
                      key={`link-${p.id}`}
                      x1={400}
                      y1={270}
                      x2={p.posX}
                      y2={p.posY}
                      stroke="#C4B5FD"
                      strokeOpacity={0.16}
                      strokeWidth={1}
                    />
                  );
                })}
              </svg>

              {/* Central Observatory Core (md+) */}
              <div className="hidden md:flex pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center">
                <img
                  src="/images/projects/core.png"
                  alt=""
                  aria-hidden="true"
                  className="w-40 h-40 object-contain mix-blend-screen opacity-55"
                />
                <div className="absolute flex flex-col items-center justify-center w-20 h-20 rounded-full bg-surface-container/85 border border-lavender/45 shadow-[0_0_28px_rgba(139,92,246,0.45)]">
                  <span className="material-symbols-outlined text-headline-md text-lavender" aria-hidden="true">
                    orbit
                  </span>
                  <span className="font-hud text-hud-sm text-on-surface">ORBIT</span>
                </div>
              </div>

              {/* 6 Miniature Project Worlds */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-gutter-md md:block">
                {projects.map((proj) => {
                  const isSel = proj.slug === activeProject?.slug;
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => handleSelectProject(proj.slug)}
                      style={{ left: proj.leftPct, top: proj.topPct }}
                      aria-pressed={isSel}
                      className={`md:absolute md:-translate-x-1/2 md:-translate-y-1/2 flex flex-col items-center gap-gutter-xs cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender rounded-lg p-1 transition-all duration-300 ${
                        isSel ? 'md:scale-110 opacity-100 z-20' : 'opacity-85 hover:opacity-100 hover:md:scale-105 z-10'
                      }`}
                    >
                      <div
                        className={`relative w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden bg-surface-container/80 border transition-all ${
                          isSel
                            ? 'border-secondary shadow-[0_0_30px_rgba(139,92,246,0.58),0_0_12px_rgba(96,165,250,0.38)]'
                            : 'border-tertiary/40 hover:border-lavender/80'
                        }`}
                      >
                        <img
                          src={proj.imageUrl}
                          alt={proj.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div
                        className={`px-gutter-sm py-0.5 rounded-full bg-surface-container/90 backdrop-blur-md border ${
                          isSel ? 'border-lavender/60' : 'border-outline-variant'
                        }`}
                      >
                        <span className="font-label text-label-lg text-on-surface whitespace-nowrap">
                          {proj.shortLabel}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Futuristic Project Terminal + Mini Likhitha */}
          <div className="md:col-span-5 lg:col-span-4 flex flex-col justify-between gap-gutter-md">
            {terminalClosed && (
              <button
                type="button"
                onClick={() => {
                  setTerminalClosed(false);
                  setTerminalMinimized(false);
                }}
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-lg bg-surface-container/75 backdrop-blur-md border border-lavender/35 text-lavender hover:text-on-surface hover:border-lavender transition-colors duration-150 cursor-pointer"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  terminal
                </span>
                <span className="font-label text-label-lg">Open Project Terminal</span>
              </button>
            )}

            {!terminalClosed && activeProject && (
              <aside
                aria-label="Project Information Terminal"
                className="flex-1 rounded-lg bg-surface-container/70 backdrop-blur-md border border-lavender/25 flex flex-col justify-between shadow-[0_16px_48px_rgba(8,8,23,0.65)] overflow-hidden"
              >
                {/* Terminal Header Bar */}
                <div className="flex items-center justify-between gap-gutter-sm px-gutter-md py-gutter-sm bg-surface/65 border-b border-outline-variant/70">
                  <div className="flex items-center gap-gutter-xs">
                    <span className="w-2 h-2 rounded-full bg-tertiary" aria-hidden="true" />
                    <span className="font-hud text-hud-sm uppercase text-lavender">
                      {activeProject.code}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setTerminalMinimized(true)}
                      aria-label="Minimize project terminal"
                      className="inline-flex items-center justify-center w-7 h-7 rounded-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/60 transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                        remove
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setTerminalMinimized(false)}
                      aria-label="Restore project terminal"
                      className="inline-flex items-center justify-center w-7 h-7 rounded-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/60 transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                        crop_square
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setTerminalClosed(true)}
                      aria-label="Close project terminal"
                      className="inline-flex items-center justify-center w-7 h-7 rounded-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/60 transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                        close
                      </span>
                    </button>
                  </div>
                </div>

                {!terminalMinimized && (
                  <div className="flex-1 p-gutter-md flex flex-col justify-between gap-gutter-md">
                    <div className="flex flex-col gap-gutter-sm">
                      <div className="flex flex-wrap items-center justify-between gap-gutter-xs">
                        <span className="font-mono text-mono-meta text-tertiary">
                          {activeProject.envLabel}
                        </span>
                        <span className="font-mono text-mono-meta px-gutter-sm py-0.5 rounded-full bg-secondary/20 border border-secondary/45 text-lavender">
                          {activeProject.status}
                        </span>
                      </div>

                      <h3 className="font-display text-headline-md text-on-surface text-balance">
                        {activeProject.title}
                      </h3>

                      <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                        {activeProject.overview}
                      </p>

                      {activeProject.objectives.length > 0 && (
                        <div className="flex flex-col gap-1 pt-gutter-xs">
                          <span className="font-hud text-hud-sm uppercase text-lavender">
                            OBJECTIVES
                          </span>
                          <ul className="flex flex-col gap-1 text-on-surface-variant">
                            {activeProject.objectives.map((obj, idx) => (
                              <li key={idx} className="flex items-start gap-gutter-xs">
                                <span className="text-tertiary mt-0.5" aria-hidden="true">
                                  ›
                                </span>
                                <span className="font-body text-body-sm">{obj}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="flex flex-col gap-1 pt-gutter-xs">
                        <span className="font-hud text-hud-sm uppercase text-lavender">
                          CONTRIBUTION
                        </span>
                        <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                          {activeProject.contribution}
                        </p>
                      </div>
                    </div>

                    <div className="pt-gutter-sm border-t border-outline-variant/60 flex flex-col gap-gutter-sm">
                      <div className="flex flex-col gap-1">
                        <span className="font-hud text-hud-sm uppercase text-lavender">
                          TECHNOLOGIES
                        </span>
                        <div className="flex flex-wrap gap-gutter-xs">
                          {activeProject.technologies.map((t) => (
                            <span
                              key={t}
                              className="px-gutter-sm py-0.5 rounded-full bg-surface/70 border border-outline-variant text-on-surface"
                            >
                              <span className="font-mono text-mono-meta">{t}</span>
                            </span>
                          ))}
                        </div>
                      </div>

                      {activeProject.repoUrl || activeProject.demoUrl ? (
                        <div className="flex flex-wrap gap-gutter-xs">
                          {activeProject.repoUrl && (
                            <a
                              href={activeProject.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-gutter-sm py-1 rounded-full bg-primary/40 border border-lavender/40 text-lavender hover:text-on-surface text-mono-meta font-mono"
                            >
                              Repository ↗
                            </a>
                          )}
                          {activeProject.demoUrl && (
                            <a
                              href={activeProject.demoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-gutter-sm py-1 rounded-full bg-tertiary/20 border border-tertiary/45 text-tertiary hover:text-on-surface text-mono-meta font-mono"
                            >
                              Live Demo ↗
                            </a>
                          )}
                        </div>
                      ) : (
                        <p className="font-mono text-mono-meta text-on-surface-variant">
                          Repository &amp; live demo links will appear once published.
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </aside>
            )}

            <MiniLikhitha
              roleTag="OBSERVATORY"
              gesture="pointing"
              messages={[
                'Welcome to ProjectVerse! Every project has a story. Which one shall we explore?',
                'Click any orbital world to zoom in and inspect its objectives and stack.',
                'You can minimize or close the Project Terminal anytime.',
              ]}
            />
          </div>
        </div>
      </section>

      <UniverseDock active="projects" />
    </main>
  );
}
