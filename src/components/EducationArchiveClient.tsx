'use client';

import { useState } from 'react';
import type { EducationData } from '@/lib/default-data';
import { HudHeader } from './HudHeader';
import { UniverseDock } from './UniverseDock';
import { MiniLikhitha } from './MiniLikhitha';

const TIMELINE_STAGES = [
  { slug: 'school', label: '01 · School' },
  { slug: 'intermediate', label: '02 · Intermediate' },
  { slug: 'undergrad', label: '03 · Undergraduate (B.Tech)' },
];

export function EducationArchiveClient({ items }: { items: EducationData[] }) {
  const [selectedSlug, setSelectedSlug] = useState<string>('undergrad');

  const activeItem = items.find((item) => item.slug === selectedSlug) ?? items[0];

  const isSchoolConnectorActive =
    selectedSlug === 'school' || selectedSlug === 'intermediate';
  const isUndergradConnectorActive =
    selectedSlug === 'intermediate' || selectedSlug === 'undergrad';

  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-surface flex flex-col justify-between">
      {/* Layer 1: Celestial Library Backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <img
          src="/images/education/bg.png"
          alt="Grand futuristic celestial library floating inside cosmic purple space"
          className="w-full h-full object-cover object-center opacity-80"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 70% at 45% 50%, rgba(8, 8, 23, 0.34) 0%, rgba(8, 8, 23, 0.74) 68%, rgba(8, 8, 23, 0.94) 100%), linear-gradient(180deg, rgba(8, 8, 23, 0.72) 0%, rgba(8, 8, 23, 0.24) 45%, rgba(8, 8, 23, 0.88) 100%)',
          }}
        />
      </div>

      {/* Layer 2: Particles */}
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden" aria-hidden="true">
        <span className="animate-particle-a absolute left-[22%] top-[26%] w-1.5 h-1.5 rounded-full bg-tertiary/70 blur-[0.5px]" />
        <span className="animate-particle-b absolute left-[52%] top-[20%] w-1.5 h-1.5 rounded-full bg-lavender/70 blur-[0.5px]" />
      </div>

      <HudHeader
        badgeText="05 // EDUCATION ARCHIVE"
        statusText="KNOWLEDGE SYSTEM · ONLINE"
        showBackButton
      />

      <section
        aria-label="Education Archive Celestial Library"
        className="relative z-20 flex-1 flex flex-col justify-center px-gutter-md md:px-hud-margin py-gutter-sm max-w-[1340px] w-full mx-auto gap-gutter-md"
      >
        {/* Heading + Unified Academic Timeline Strip */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-display text-headline-lg text-on-surface">EDUCATION ARCHIVE</h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Every lesson opens a new universe of possibilities.
            </p>
          </div>

          <nav aria-label="Academic Timeline" className="flex flex-wrap items-center gap-gutter-xs">
            {TIMELINE_STAGES.map((stage, idx) => {
              const isActive = selectedSlug === stage.slug;
              return (
                <div key={stage.slug} className="inline-flex items-center gap-gutter-xs">
                  <button
                    type="button"
                    onClick={() => setSelectedSlug(stage.slug)}
                    aria-pressed={isActive}
                    className={
                      isActive
                        ? 'inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-secondary/30 backdrop-blur-md text-on-surface border border-lavender/70 shadow-[0_0_16px_rgba(139,92,246,0.35)] transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender'
                        : 'inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-surface-container/70 backdrop-blur-md text-on-surface-variant border border-outline-variant hover:text-on-surface hover:border-lavender/45 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender'
                    }
                  >
                    <span
                      className={`w-2 h-2 rounded-full transition-colors duration-150 ${
                        isActive
                          ? 'bg-tertiary shadow-[0_0_10px_rgba(96,165,250,0.9)]'
                          : 'bg-outline'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="font-label text-label-lg">{stage.label}</span>
                  </button>

                  {idx === 0 && (
                    <span
                      className={`hidden sm:inline-block w-5 h-[2px] rounded-full transition-colors duration-150 ${
                        isSchoolConnectorActive
                          ? 'bg-tertiary shadow-[0_0_8px_rgba(96,165,250,0.65)]'
                          : 'bg-outline-variant'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                  {idx === 1 && (
                    <span
                      className={`hidden sm:inline-block w-5 h-[2px] rounded-full transition-colors duration-150 ${
                        isUndergradConnectorActive
                          ? 'bg-tertiary shadow-[0_0_8px_rgba(96,165,250,0.65)]'
                          : 'bg-outline-variant'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                </div>
              );
            })}
          </nav>
        </div>

        {/* Main Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-stretch">
          {/* Left: Celestial Library Stage */}
          <div className="lg:col-span-7 relative min-h-[420px] md:min-h-[490px] rounded-xl bg-surface-container/30 backdrop-blur-sm border border-lavender/20 overflow-hidden p-gutter-md flex flex-col justify-between gap-gutter-md md:block">
            <div className="hidden md:flex pointer-events-none absolute top-4 left-4 right-4 items-center justify-between">
              <span className="font-hud text-hud-sm uppercase text-tertiary">ACADEMIC TIMELINE WING</span>
              <span className="font-hud text-hud-sm uppercase text-lavender">LEARNING PATHWAYS</span>
            </div>

            <svg
              className="hidden md:block pointer-events-none absolute inset-0 w-full h-full"
              viewBox="0 0 800 500"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <ellipse
                cx="400"
                cy="250"
                rx="185"
                ry="118"
                transform="rotate(-6 400 250)"
                fill="none"
                stroke="#60A5FA"
                strokeOpacity="0.2"
                strokeWidth="1"
                strokeDasharray="4 6"
              />
              <ellipse
                cx="400"
                cy="250"
                rx="295"
                ry="185"
                transform="rotate(5 400 250)"
                fill="none"
                stroke="#8B5CF6"
                strokeOpacity="0.22"
                strokeWidth="1.2"
                strokeDasharray="3 7"
              />
              {items.map((item) => {
                const isSel = item.slug === selectedSlug;
                return (
                  <line
                    key={`edu-line-${item.id}`}
                    x1={400}
                    y1={250}
                    x2={item.x}
                    y2={item.y}
                    stroke={isSel ? '#60A5FA' : '#8B5CF6'}
                    strokeOpacity={isSel ? 0.85 : 0.24}
                    strokeWidth={isSel ? 2 : 1}
                    strokeDasharray={isSel ? '5 5' : undefined}
                    className={isSel ? 'animate-dash-flow' : undefined}
                  />
                );
              })}
            </svg>

            {/* Central Knowledge Core */}
            <div className="pointer-events-none relative md:absolute md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 flex flex-col items-center justify-center">
              <div className="relative w-28 h-28 md:w-36 md:h-36 rounded-full overflow-hidden border border-tertiary/45 shadow-[0_0_40px_rgba(96,165,250,0.35)]">
                <img
                  src="/images/education/core.png"
                  alt="Central Illuminated Knowledge Core"
                  className="w-full h-full object-cover opacity-90"
                />
              </div>
              <div className="mt-1 px-gutter-sm py-0.5 rounded-full bg-surface-container/90 border border-tertiary/40">
                <span className="font-hud text-hud-sm text-tertiary">KNOWLEDGE CORE</span>
              </div>
            </div>

            {/* Connected Nodes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 items-center gap-gutter-xs md:block">
              {items.map((item) => {
                const isSel = item.slug === selectedSlug;
                const isAcademic = item.isTimeline;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedSlug(item.slug)}
                    style={{ left: item.nodeLeft, top: item.nodeTop }}
                    aria-pressed={isSel}
                    className={`relative md:absolute md:-translate-x-1/2 md:-translate-y-1/2 flex flex-col items-center gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender transition-all duration-200 ${
                      isSel ? 'md:scale-105 z-20' : 'opacity-90 hover:opacity-100 z-10'
                    }`}
                  >
                    <div
                      className={`w-full md:w-auto justify-center inline-flex items-center gap-gutter-xs px-gutter-sm md:px-gutter-md py-gutter-xs backdrop-blur-md border text-on-surface transition-all ${
                        isAcademic ? 'rounded-lg' : 'rounded-full'
                      } ${
                        isSel
                          ? 'bg-primary/65 border-lavender shadow-[0_0_24px_rgba(139,92,246,0.45)]'
                          : 'bg-surface-container/85 border-outline-variant hover:border-lavender/60'
                      }`}
                    >
                      <span
                        className={`material-symbols-outlined text-body-md shrink-0 ${
                          isAcademic ? 'text-tertiary' : 'text-lavender'
                        }`}
                        aria-hidden="true"
                      >
                        {item.slug === 'undergrad'
                          ? 'school'
                          : item.slug === 'intermediate'
                            ? 'menu_book'
                            : item.slug === 'school'
                              ? 'auto_stories'
                              : 'hub'}
                      </span>
                      <span className="font-label text-label-lg">{item.title}</span>
                    </div>
                    {item.slug === 'undergrad' && (
                      <span className="font-mono text-mono-meta text-tertiary bg-surface/85 px-2 py-0.5 rounded-full border border-tertiary/30">
                        B.Tech · AI &amp; DS
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Floating Information Panel + Mini Likhitha */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-gutter-md">
            <article
              aria-live="polite"
              className="flex-1 rounded-xl bg-surface-container/80 backdrop-blur-md border border-lavender/35 p-gutter-lg shadow-[0_16px_48px_rgba(8,8,23,0.72)] flex flex-col justify-between gap-gutter-md"
            >
              {activeItem && (
                <>
                  <div className="flex flex-col gap-gutter-sm">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span className="font-hud text-hud-sm uppercase text-tertiary">
                        {activeItem.category}
                      </span>
                      <span className="font-mono text-mono-meta text-lavender bg-surface-container-high px-gutter-sm py-0.5 rounded-full border border-secondary/40 tabular-nums">
                        {activeItem.status}
                      </span>
                    </div>

                    <h3 className="font-headline text-headline-md text-on-surface">
                      {activeItem.title}
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm pt-gutter-xs">
                      <div className="flex flex-col gap-0.5">
                        <span className="font-hud text-hud-sm uppercase text-on-surface-variant">
                          QUALIFICATION
                        </span>
                        <span className="font-body text-body-sm text-on-surface">
                          {activeItem.degree}
                        </span>
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <span className="font-hud text-hud-sm uppercase text-on-surface-variant">
                          SPECIALIZATION
                        </span>
                        <span className="font-body text-body-sm text-lavender">
                          {activeItem.specialization}
                        </span>
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <span className="font-hud text-hud-sm uppercase text-on-surface-variant">
                          LOCATION
                        </span>
                        <span className="font-body text-body-sm text-on-surface">
                          {activeItem.location}
                        </span>
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <span className="font-hud text-hud-sm uppercase text-on-surface-variant">
                          TIMELINE
                        </span>
                        <span className="font-body text-body-sm text-on-surface-variant">
                          {activeItem.dates}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-0.5 pt-gutter-xs">
                      <span className="font-hud text-hud-sm uppercase text-on-surface-variant">
                        ARCHIVE NOTES
                      </span>
                      <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                        {activeItem.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-gutter-sm border-t border-outline-variant/60 flex flex-col gap-gutter-xs">
                    <span className="font-hud text-hud-sm uppercase text-on-surface-variant">
                      CERTIFICATES / SUPPORTING DOCUMENTS
                    </span>
                    <div className="flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-lg bg-surface/65 border border-dashed border-lavender/30">
                      <span className="material-symbols-outlined text-body-md text-lavender shrink-0" aria-hidden="true">
                        description
                      </span>
                      {activeItem.documentUrl ? (
                        <a
                          href={activeItem.documentUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-mono-meta text-tertiary hover:underline"
                        >
                          View Supporting Document ↗
                        </a>
                      ) : (
                        <span className="font-mono text-mono-meta text-on-surface-variant">
                          {activeItem.documentsNote}
                        </span>
                      )}
                    </div>
                  </div>
                </>
              )}
            </article>

            <MiniLikhitha
              roleTag="ARCHIVIST"
              gesture="explaining"
              messages={[
                'Select School, Intermediate, or Undergraduate in the timeline above to inspect each academic milestone.',
                'You can also explore the five learning pathways orbiting the Knowledge Core!',
              ]}
            />
          </div>
        </div>
      </section>

      <UniverseDock active="education" />
    </main>
  );
}
