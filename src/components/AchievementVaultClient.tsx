'use client';

import { useState } from 'react';
import type { AchievementData } from '@/lib/default-data';
import { HudHeader } from './HudHeader';
import { UniverseDock } from './UniverseDock';
import { MiniLikhitha } from './MiniLikhitha';

type AchCategory = 'all' | 'competitions' | 'volunteering' | 'programs';

const CATEGORIES: { key: AchCategory; label: string }[] = [
  { key: 'all', label: 'All Exhibits' },
  { key: 'competitions', label: 'Competitions & Hackathons' },
  { key: 'volunteering', label: 'Volunteering & Community' },
  { key: 'programs', label: 'Google Programs & Recognition' },
];

export function AchievementVaultClient({ achievements }: { achievements: AchievementData[] }) {
  const [activeCat, setActiveCat] = useState<AchCategory>('all');
  const [activeSlug, setActiveSlug] = useState<string>(achievements[0]?.slug || 'failathon');

  const activeExhibit =
    achievements.find((a) => a.slug === activeSlug) ?? achievements[0];

  function handleSelectCategory(cat: AchCategory) {
    setActiveCat(cat);
    if (cat !== 'all' && activeExhibit && activeExhibit.category !== cat) {
      const firstInCat = achievements.find((a) => a.category === cat);
      if (firstInCat) setActiveSlug(firstInCat.slug);
    }
  }

  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-surface flex flex-col justify-between">
      {/* Layer 1: Celestial Museum Backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <img
          src="/images/achievements/bg.png"
          alt="Grand futuristic celestial museum hall inside cosmic purple space"
          className="w-full h-full object-cover object-center opacity-80"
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
        <span className="animate-particle-a absolute left-[20%] top-[24%] w-1.5 h-1.5 rounded-full bg-amber-300/70 blur-[0.5px]" />
        <span className="animate-particle-b absolute left-[50%] top-[18%] w-1.5 h-1.5 rounded-full bg-lavender/70 blur-[0.5px]" />
        <span className="animate-particle-a absolute right-[30%] bottom-[24%] w-2 h-2 rounded-full bg-secondary/60 blur-[1px]" />
      </div>

      <HudHeader
        badgeText="04 // ACHIEVEMENT VAULT"
        statusText="MILESTONE ARCHIVE · ONLINE"
        showBackButton
      />

      <section
        aria-label="Achievement Vault Celestial Museum"
        className="relative z-20 flex-1 flex flex-col justify-center px-gutter-md md:px-hud-margin py-gutter-sm max-w-[1340px] w-full mx-auto gap-gutter-md"
      >
        {/* Title & Category Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-display text-headline-lg text-on-surface">ACHIEVEMENT VAULT</h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Every milestone tells a story of effort, learning and growth.
            </p>
          </div>

          <div role="tablist" aria-label="Achievement Categories" className="flex flex-wrap items-center gap-gutter-xs">
            {CATEGORIES.map((cat) => {
              const isSelected = activeCat === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectCategory(cat.key)}
                  className={
                    isSelected
                      ? 'px-gutter-md py-gutter-xs rounded-full bg-secondary/25 text-on-surface border border-lavender/60 shadow-[0_0_16px_rgba(139,92,246,0.3)] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender'
                      : 'px-gutter-md py-gutter-xs rounded-full bg-surface-container/60 text-on-surface-variant border border-outline-variant hover:text-on-surface hover:border-lavender/40 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender'
                  }
                >
                  <span className="font-label text-label-lg">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 12-Column Museum + Panel */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-stretch min-h-[540px]">
          <div className="md:col-span-7 lg:col-span-8 relative md:min-h-[540px] rounded-lg bg-surface-container/45 backdrop-blur-md border border-lavender/20 overflow-hidden shadow-[0_16px_48px_rgba(8,8,23,0.65)] p-gutter-md md:p-0 flex flex-col gap-gutter-md md:block">
            <div className="hidden md:flex pointer-events-none absolute left-4 top-3 z-10 items-center gap-gutter-xs">
              <span className="material-symbols-outlined text-body-sm text-amber-300" aria-hidden="true">
                emoji_events
              </span>
              <span className="font-hud text-hud-sm uppercase text-lavender">COMPETITIONS WING</span>
            </div>
            <div className="hidden md:flex pointer-events-none absolute right-4 top-3 z-10 items-center gap-gutter-xs">
              <span className="material-symbols-outlined text-body-sm text-tertiary" aria-hidden="true">
                workspace_premium
              </span>
              <span className="font-hud text-hud-sm uppercase text-tertiary">GOOGLE PROGRAMS</span>
            </div>
            <div className="hidden md:flex pointer-events-none absolute left-4 bottom-3 z-10 items-center gap-gutter-xs">
              <span className="material-symbols-outlined text-body-sm text-tertiary" aria-hidden="true">
                volunteer_activism
              </span>
              <span className="font-hud text-hud-sm uppercase text-tertiary">COMMUNITY &amp; VOLUNTEERING</span>
            </div>

            <svg
              className="hidden md:block pointer-events-none absolute inset-0 w-full h-full"
              viewBox="0 0 800 540"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <ellipse
                cx="400"
                cy="270"
                rx="185"
                ry="120"
                transform="rotate(-8 400 270)"
                fill="none"
                stroke="#FBBF24"
                strokeOpacity="0.18"
                strokeWidth="1"
                strokeDasharray="4 6"
              />
              <ellipse
                cx="400"
                cy="270"
                rx="295"
                ry="190"
                transform="rotate(6 400 270)"
                fill="none"
                stroke="#8B5CF6"
                strokeOpacity="0.22"
                strokeWidth="1.2"
                strokeDasharray="3 7"
              />
              {achievements.map((e) => {
                const isSel = e.slug === activeExhibit?.slug;
                const isCatMatch = activeCat === 'all' || e.category === activeCat;
                if (isSel) {
                  return (
                    <path
                      key={`path-${e.id}`}
                      className="animate-dash-flow"
                      d={`M 400 270 L ${e.x} ${e.y}`}
                      fill="none"
                      stroke="#FBBF24"
                      strokeOpacity={0.78}
                      strokeWidth={2}
                      strokeDasharray="5 5"
                    />
                  );
                }
                return (
                  <line
                    key={`line-${e.id}`}
                    x1={400}
                    y1={270}
                    x2={e.x}
                    y2={e.y}
                    stroke="#C4B5FD"
                    strokeOpacity={isCatMatch ? 0.2 : 0.07}
                    strokeWidth={1}
                  />
                );
              })}
            </svg>

            {/* Central Monument */}
            <div className="pointer-events-none relative md:absolute md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 flex flex-col items-center justify-center">
              <div className="relative w-28 h-28 md:w-40 md:h-40 rounded-full overflow-hidden border border-amber-300/35 shadow-[0_0_40px_rgba(139,92,246,0.45)]">
                <img
                  src="/images/achievements/monument.png"
                  alt="Central Grand Achievement Monument"
                  className="w-full h-full object-cover opacity-90"
                />
              </div>
              <div className="mt-1 px-gutter-sm py-0.5 rounded-full bg-surface-container/90 border border-amber-300/40">
                <span className="font-hud text-hud-sm text-amber-200">MONUMENT</span>
              </div>
            </div>

            {/* Exhibits */}
            <div className="grid grid-cols-1 sm:grid-cols-2 items-center gap-gutter-xs md:block">
              {achievements.map((item) => {
                const isSel = item.slug === activeExhibit?.slug;
                const isDimmed = activeCat !== 'all' && item.category !== activeCat;

                const shapeClass =
                  item.category === 'volunteering'
                    ? 'rounded-full border-tertiary/45'
                    : item.category === 'programs'
                      ? 'rounded-md border-secondary/55'
                      : 'rounded-lg border-amber-300/45';

                const iconName =
                  item.category === 'volunteering'
                    ? item.slug === 'isro'
                      ? 'satellite_alt'
                      : 'volunteer_activism'
                    : item.category === 'programs'
                      ? item.slug === 'gcaf'
                        ? 'cloud'
                        : 'workspace_premium'
                      : 'emoji_events';

                const iconColor =
                  item.category === 'volunteering'
                    ? 'text-tertiary'
                    : item.category === 'programs'
                      ? 'text-lavender'
                      : 'text-amber-300';

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveSlug(item.slug)}
                    style={{ left: item.posLeft, top: item.posTop }}
                    aria-pressed={isSel}
                    className={`relative md:absolute md:-translate-x-1/2 md:-translate-y-1/2 flex flex-col items-center gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender transition-all duration-200 ${
                      isSel
                        ? 'md:scale-105 opacity-100 z-20'
                        : isDimmed
                          ? 'opacity-30 hover:opacity-75 z-10'
                          : 'opacity-90 hover:opacity-100 z-10'
                    }`}
                  >
                    <div
                      className={`w-full md:w-auto justify-center inline-flex items-center gap-gutter-xs px-gutter-sm md:px-gutter-md py-gutter-xs bg-surface-container/90 backdrop-blur-md border text-on-surface ${shapeClass} ${
                        isSel
                          ? 'border-amber-300 shadow-[0_0_24px_rgba(251,191,36,0.35)]'
                          : ''
                      }`}
                    >
                      <span className={`material-symbols-outlined text-body-md shrink-0 ${iconColor}`} aria-hidden="true">
                        {iconName}
                      </span>
                      <span className="font-label text-label-lg">{item.title}</span>
                    </div>
                    {item.badgeText && (
                      <span className="font-mono text-mono-meta text-amber-200 bg-surface/80 px-2 py-0.5 rounded-full border border-amber-300/30">
                        {item.badgeText}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Milestone Panel + Mini Likhitha */}
          <div className="md:col-span-5 lg:col-span-4 flex flex-col justify-between gap-gutter-md">
            <aside
              aria-label="Milestone Information Panel"
              className="flex-1 rounded-lg bg-surface-container/70 backdrop-blur-md border border-lavender/25 p-gutter-lg flex flex-col justify-between gap-gutter-sm shadow-[0_16px_48px_rgba(8,8,23,0.65)]"
            >
              {activeExhibit && (
                <>
                  <div className="flex flex-col gap-gutter-sm">
                    <div className="flex flex-wrap items-center justify-between gap-gutter-xs">
                      <span className="font-hud text-hud-sm uppercase text-amber-300">
                        {activeExhibit.catLabel}
                      </span>
                      <span className="font-mono text-mono-meta px-gutter-sm py-0.5 rounded-full bg-surface/75 border border-outline-variant text-lavender tabular-nums">
                        {activeExhibit.year}
                      </span>
                    </div>

                    <h3 className="font-display text-headline-md text-on-surface text-balance">
                      {activeExhibit.title}
                    </h3>

                    <div className="grid grid-cols-2 gap-gutter-sm pt-gutter-xs">
                      <div className="flex flex-col gap-0.5">
                        <span className="font-hud text-hud-sm uppercase text-lavender">
                          EVENT / ORG
                        </span>
                        <span className="font-body text-body-sm text-on-surface">
                          {activeExhibit.org}
                        </span>
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <span className="font-hud text-hud-sm uppercase text-lavender">
                          RECOGNITION / ROLE
                        </span>
                        <span className="font-body text-body-sm text-amber-200">
                          {activeExhibit.role}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-0.5 pt-gutter-xs">
                      <span className="font-hud text-hud-sm uppercase text-lavender">
                        DESCRIPTION
                      </span>
                      <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                        {activeExhibit.description}
                      </p>
                    </div>

                    <div className="flex flex-col gap-0.5 pt-gutter-xs">
                      <span className="font-hud text-hud-sm uppercase text-lavender">
                        MY CONTRIBUTION / EXPERIENCE
                      </span>
                      <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                        {activeExhibit.contribution}
                      </p>
                    </div>
                  </div>

                  <div className="pt-gutter-sm border-t border-outline-variant/60 flex flex-col gap-1">
                    <span className="font-hud text-hud-sm uppercase text-lavender">
                      CERTIFICATE / PROOF
                    </span>
                    <div className="rounded-md bg-surface/65 border border-outline-variant/70 px-gutter-sm py-gutter-xs flex items-center gap-gutter-xs">
                      <span className="material-symbols-outlined text-body-sm text-lavender" aria-hidden="true">
                        verified
                      </span>
                      {activeExhibit.proofUrl ? (
                        <a
                          href={activeExhibit.proofUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-mono-meta text-tertiary hover:underline"
                        >
                          View Certificate / Proof ↗
                        </a>
                      ) : (
                        <span className="font-mono text-mono-meta text-on-surface-variant">
                          {activeExhibit.proofNote}
                        </span>
                      )}
                    </div>
                  </div>
                </>
              )}
            </aside>

            <MiniLikhitha
              roleTag="CURATOR"
              gesture="celebrating"
              messages={[
                'Welcome to the Achievement Vault! Every exhibit represents teamwork, curiosity, and growth.',
                'Filter by Competitions, Volunteering, or Google Programs above.',
              ]}
            />
          </div>
        </div>
      </section>

      <UniverseDock active="achievements" />
    </main>
  );
}
