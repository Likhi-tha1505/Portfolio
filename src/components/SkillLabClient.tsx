'use client';

import { useState, useMemo } from 'react';
import type { SkillData } from '@/lib/default-data';
import { HudHeader } from './HudHeader';
import { UniverseDock } from './UniverseDock';
import { MiniLikhitha } from './MiniLikhitha';

type SkillCategory = 'all' | 'languages' | 'web' | 'ai' | 'tools';

const CATEGORIES: { key: SkillCategory; label: string }[] = [
  { key: 'all', label: 'All Systems' },
  { key: 'languages', label: 'Programming Languages' },
  { key: 'web', label: 'Web Development' },
  { key: 'ai', label: 'AI & Data Science' },
  { key: 'tools', label: 'Tools & Platforms' },
];

const DEPT_CONFIG: Record<
  SkillCategory,
  {
    coreIcon: string;
    coreLabel: string;
    bannerIcon?: string;
    bannerTitle?: string;
    bannerSub?: string;
  }
> = {
  all: { coreIcon: 'neurology', coreLabel: 'CORE' },
  languages: {
    coreIcon: 'code',
    coreLabel: 'CODING',
    bannerIcon: 'code',
    bannerTitle: 'DEPT 01 // CODING ENVIRONMENT',
    bannerSub: 'PYTHON · JAVA · SQL',
  },
  web: {
    coreIcon: 'layers',
    coreLabel: 'STUDIO',
    bannerIcon: 'web',
    bannerTitle: 'DEPT 03 // INTERFACE STUDIO',
    bannerSub: 'HTML · CSS · JAVASCRIPT',
  },
  ai: {
    coreIcon: 'neurology',
    coreLabel: 'NEURAL',
    bannerIcon: 'hub',
    bannerTitle: 'DEPT 02 // NEURAL INTELLIGENCE',
    bannerSub: 'ML · EDA · DATA VIZ · TENSORFLOW',
  },
  tools: {
    coreIcon: 'terminal',
    coreLabel: 'STATION',
    bannerIcon: 'terminal',
    bannerTitle: 'DEPT 04 // ENGINEERING WORKSTATION',
    bannerSub: 'GIT & GITHUB · VS CODE · AWS SAGEMAKER',
  },
};

export function SkillLabClient({ skills }: { skills: SkillData[] }) {
  const [activeCat, setActiveCat] = useState<SkillCategory>('all');
  const [activeSlug, setActiveSlug] = useState<string>(skills[0]?.slug || 'python');

  const skillMap = useMemo(() => {
    const map = new Map<string, SkillData>();
    skills.forEach((s) => map.set(s.slug, s));
    return map;
  }, [skills]);

  const activeSkill = skillMap.get(activeSlug) ?? skills[0];
  const dept = DEPT_CONFIG[activeCat];
  const isAll = activeCat === 'all';

  const activeLinks = useMemo(() => {
    if (!activeSkill) return [];
    return isAll ? activeSkill.links : activeSkill.deptLinks;
  }, [activeSkill, isAll]);

  const connectedSet = useMemo(() => new Set(activeLinks), [activeLinks]);

  function handleSelectCategory(cat: SkillCategory) {
    setActiveCat(cat);
    if (cat !== 'all' && activeSkill && activeSkill.category !== cat) {
      const firstInCat = skills.find((s) => s.category === cat);
      if (firstInCat) setActiveSlug(firstInCat.slug);
    }
  }

  function handleJumpToSkill(slug: string) {
    const target = skillMap.get(slug);
    if (!target) return;
    if (activeCat !== 'all' && target.category !== activeCat) {
      setActiveCat('all');
    }
    setActiveSlug(slug);
  }

  function getPos(skill: SkillData) {
    if (!isAll && skill.category === activeCat) {
      return { x: skill.deptX, y: skill.deptY, left: skill.deptLeft, top: skill.deptTop };
    }
    return { x: skill.x, y: skill.y, left: skill.leftPct, top: skill.topPct };
  }

  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-surface flex flex-col justify-between">
      {/* Layer 1: Backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <img
          src="/images/skills/bg.png"
          alt="Futuristic AI neural research facility inside cosmic purple space"
          className="w-full h-full object-cover object-center opacity-80"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 70% at 45% 52%, rgba(8, 8, 23, 0.36) 0%, rgba(8, 8, 23, 0.74) 68%, rgba(8, 8, 23, 0.94) 100%), linear-gradient(180deg, rgba(8, 8, 23, 0.72) 0%, rgba(8, 8, 23, 0.24) 45%, rgba(8, 8, 23, 0.86) 100%)',
          }}
        />
      </div>

      {/* Layer 2: Particles */}
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden" aria-hidden="true">
        <span className="animate-particle-a absolute left-[24%] top-[28%] w-1.5 h-1.5 rounded-full bg-electric-blue/70 blur-[0.5px]" />
        <span className="animate-particle-b absolute left-[52%] top-[22%] w-1.5 h-1.5 rounded-full bg-lavender/70 blur-[0.5px]" />
        <span className="animate-particle-a absolute right-[36%] bottom-[24%] w-2 h-2 rounded-full bg-secondary/60 blur-[1px]" />
      </div>

      <HudHeader
        badgeText="02 // SKILL LAB"
        statusText="NEURAL SYSTEMS · OPERATIONAL"
        showBackButton
      />

      <section
        aria-label="Skill Lab Interactive Neural Network"
        className="relative z-20 flex-1 flex flex-col justify-center px-gutter-md md:px-hud-margin py-gutter-sm max-w-[1340px] w-full mx-auto gap-gutter-md"
      >
        {/* Title & Category Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-display text-headline-lg text-on-surface">SKILL LAB</h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Every skill is a new possibility waiting to be explored.
            </p>
          </div>

          <div role="tablist" aria-label="Skill Categories" className="flex flex-wrap items-center gap-gutter-xs">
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
                      ? 'px-gutter-md py-gutter-xs rounded-full bg-secondary/30 text-on-surface border border-lavender/70 shadow-[0_0_16px_rgba(139,92,246,0.35)] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender'
                      : 'px-gutter-md py-gutter-xs rounded-full bg-surface-container/60 text-on-surface-variant border border-outline-variant hover:text-on-surface hover:border-lavender/45 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender'
                  }
                >
                  <span className="font-label text-label-lg">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 12-Column Responsive Neural Stage + Inspector */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-stretch min-h-[540px]">
          {/* Left/Center: Neural Stage */}
          <div className="md:col-span-7 lg:col-span-8 relative min-h-[380px] md:min-h-[540px] rounded-lg bg-surface-container/45 backdrop-blur-md border border-lavender/20 overflow-hidden shadow-[0_16px_48px_rgba(8,8,23,0.65)] p-gutter-md md:p-0">
            {/* Department Mode Banner */}
            {!isAll && (
              <div className="pointer-events-none md:absolute md:left-4 md:top-4 md:right-4 z-10 mb-gutter-sm md:mb-0 flex items-center justify-between gap-gutter-sm px-gutter-md py-gutter-xs rounded-md bg-surface/75 backdrop-blur-md border border-lavender/30">
                <div className="flex items-center gap-gutter-xs">
                  <span className="material-symbols-outlined text-body-sm text-lavender" aria-hidden="true">
                    {dept.bannerIcon}
                  </span>
                  <span className="font-hud text-hud-sm uppercase text-lavender">
                    {dept.bannerTitle}
                  </span>
                </div>
                <span className="font-mono text-mono-meta text-tertiary hidden sm:inline">
                  {dept.bannerSub}
                </span>
              </div>
            )}

            {/* 4 Zone Backdrops (Desktop/Tablet in All Systems view) */}
            {isAll && (
              <div className="hidden md:block">
                <div className="pointer-events-none absolute left-3 top-3 w-[44%] h-[44%] rounded-md border border-lavender/15 bg-surface/25 p-3">
                  <div className="flex items-center gap-gutter-xs">
                    <span className="material-symbols-outlined text-body-sm text-lavender" aria-hidden="true">
                      code
                    </span>
                    <span className="font-hud text-hud-sm uppercase text-lavender">01 // CODING ENV</span>
                  </div>
                </div>
                <div className="pointer-events-none absolute right-3 top-3 w-[44%] h-[48%] rounded-md border border-tertiary/20 bg-surface/25 p-3 flex justify-end items-start">
                  <div className="flex items-center gap-gutter-xs">
                    <span className="material-symbols-outlined text-body-sm text-tertiary" aria-hidden="true">
                      hub
                    </span>
                    <span className="font-hud text-hud-sm uppercase text-tertiary">02 // NEURAL CORE</span>
                  </div>
                </div>
                <div className="pointer-events-none absolute left-3 bottom-3 w-[44%] h-[42%] rounded-md border border-secondary/20 bg-surface/25 p-3 flex items-end">
                  <div className="flex items-center gap-gutter-xs">
                    <span className="material-symbols-outlined text-body-sm text-lavender" aria-hidden="true">
                      web
                    </span>
                    <span className="font-hud text-hud-sm uppercase text-lavender">03 // UI STUDIO</span>
                  </div>
                </div>
                <div className="pointer-events-none absolute right-3 bottom-3 w-[44%] h-[40%] rounded-md border border-tertiary/15 bg-surface/25 p-3 flex justify-end items-end">
                  <div className="flex items-center gap-gutter-xs">
                    <span className="material-symbols-outlined text-body-sm text-tertiary" aria-hidden="true">
                      terminal
                    </span>
                    <span className="font-hud text-hud-sm uppercase text-tertiary">04 // WORKSTATION</span>
                  </div>
                </div>
              </div>
            )}

            {/* Central Holographic Neural Core (md+) */}
            <img
              src="/images/skills/core.png"
              alt=""
              aria-hidden="true"
              className="hidden md:block pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] object-contain mix-blend-screen opacity-45"
            />
            <div className="hidden md:flex pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center w-24 h-24 rounded-full bg-surface-container/85 border border-lavender/50 shadow-[0_0_32px_rgba(139,92,246,0.45)] transition-transform duration-300">
              <span className="material-symbols-outlined text-headline-lg text-lavender" aria-hidden="true">
                {dept.coreIcon}
              </span>
              <span className="font-hud text-hud-sm text-on-surface">{dept.coreLabel}</span>
            </div>

            {/* SVG Neural Pathways (md+) */}
            <svg
              className="hidden md:block pointer-events-none absolute inset-0 w-full h-full"
              viewBox="0 0 800 540"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {activeCat === 'all' && (
                <g>
                  <ellipse cx="400" cy="270" rx="145" ry="95" transform="rotate(-12 400 270)" fill="none" stroke="#8B5CF6" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="3 6" />
                  <ellipse cx="400" cy="270" rx="240" ry="155" transform="rotate(8 400 270)" fill="none" stroke="#60A5FA" strokeOpacity="0.16" strokeWidth="1" strokeDasharray="2 8" />
                </g>
              )}
              {activeCat === 'languages' && (
                <g>
                  <polygon points="400,115 540,192 540,348 400,425 260,348 260,192" fill="none" stroke="#C4B5FD" strokeOpacity="0.24" strokeWidth="1.2" strokeDasharray="6 4" />
                  <circle cx="400" cy="270" r="195" fill="none" stroke="#8B5CF6" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="2 6" />
                </g>
              )}
              {activeCat === 'web' && (
                <g>
                  <rect x="175" y="105" width="450" height="330" rx="20" fill="none" stroke="#8B5CF6" strokeOpacity="0.26" strokeWidth="1.2" strokeDasharray="5 5" />
                  <rect x="235" y="145" width="330" height="250" rx="14" fill="none" stroke="#60A5FA" strokeOpacity="0.2" strokeWidth="1" />
                </g>
              )}
              {activeCat === 'ai' && (
                <g>
                  <circle cx="400" cy="270" r="120" fill="none" stroke="#60A5FA" strokeOpacity="0.28" strokeWidth="1.2" strokeDasharray="4 4" />
                  <circle cx="400" cy="270" r="205" fill="none" stroke="#8B5CF6" strokeOpacity="0.24" strokeWidth="1.2" strokeDasharray="3 7" />
                </g>
              )}
              {activeCat === 'tools' && (
                <g>
                  <circle cx="400" cy="270" r="155" fill="none" stroke="#60A5FA" strokeOpacity="0.26" strokeWidth="1.2" strokeDasharray="8 4" />
                  <polygon points="400,115 585,380 215,380" fill="none" stroke="#60A5FA" strokeOpacity="0.18" strokeWidth="1" />
                </g>
              )}

              {/* Radial lines from core to visible nodes */}
              {skills
                .filter((s) => isAll || s.category === activeCat)
                .map((s) => {
                  const pos = getPos(s);
                  const isHot = s.slug === activeSkill?.slug || connectedSet.has(s.slug);
                  return (
                    <line
                      key={`core-${s.slug}`}
                      x1={400}
                      y1={270}
                      x2={pos.x}
                      y2={pos.y}
                      stroke={isHot ? '#8B5CF6' : '#C4B5FD'}
                      strokeOpacity={isHot ? 0.52 : 0.16}
                      strokeWidth={isHot ? 1.6 : 1}
                    />
                  );
                })}

              {/* Highlighted pathways between active skill and connected skills */}
              {activeSkill &&
                activeLinks.map((targetSlug, idx) => {
                  const target = skillMap.get(targetSlug);
                  if (!target) return null;
                  if (!isAll && target.category !== activeCat) return null;
                  const from = getPos(activeSkill);
                  const to = getPos(target);
                  return (
                    <path
                      key={`link-${activeSkill.slug}-${targetSlug}-${idx}`}
                      className="animate-dash-flow"
                      d={`M ${from.x} ${from.y} L ${to.x} ${to.y}`}
                      fill="none"
                      stroke="#60A5FA"
                      strokeOpacity={0.85}
                      strokeWidth={2.2}
                      strokeDasharray="5 5"
                    />
                  );
                })}
            </svg>

            {/* Skill Nodes (Grid on mobile, Spatial absolute on md+) */}
            <div className="flex flex-wrap gap-gutter-sm md:block md:absolute md:inset-0">
              {skills.map((skill) => {
                const isHidden = !isAll && skill.category !== activeCat;
                if (isHidden) return null;
                const pos = getPos(skill);
                const isSelected = activeSkill?.slug === skill.slug;
                const isConnected = !isSelected && connectedSet.has(skill.slug);

                const nodeStyle = isSelected
                  ? 'border-secondary bg-primary/65 shadow-[0_0_28px_rgba(139,92,246,0.58)] md:scale-105 z-20'
                  : isConnected
                    ? 'border-tertiary/85 bg-surface-container/95 shadow-[0_0_18px_rgba(96,165,250,0.35)] z-10'
                    : 'border-outline-variant bg-surface-container/85 hover:border-lavender/80 hover:bg-surface-container-high/90';

                const shapeClass =
                  skill.category === 'ai'
                    ? 'rounded-full'
                    : skill.category === 'web'
                      ? 'rounded-lg'
                      : 'rounded-md';

                return (
                  <button
                    key={skill.id}
                    type="button"
                    onClick={() => setActiveSlug(skill.slug)}
                    style={{ left: pos.left, top: pos.top }}
                    aria-pressed={isSelected}
                    className={`md:absolute md:-translate-x-1/2 md:-translate-y-1/2 inline-flex items-center gap-gutter-xs md:gap-gutter-sm px-gutter-sm md:px-gutter-md py-gutter-xs md:py-gutter-sm ${shapeClass} backdrop-blur-md border text-on-surface cursor-pointer transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender ${nodeStyle}`}
                  >
                    {skill.category === 'ai' ? (
                      <span className="w-2 h-2 rounded-full bg-tertiary shrink-0" />
                    ) : (
                      <span
                        className={`material-symbols-outlined text-body-sm shrink-0 ${
                          skill.category === 'web'
                            ? 'text-secondary'
                            : skill.category === 'tools'
                              ? 'text-tertiary'
                              : 'text-lavender'
                        }`}
                        aria-hidden="true"
                      >
                        {skill.icon}
                      </span>
                    )}
                    <span className="font-label text-label-lg whitespace-nowrap">{skill.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Inspector + Mini Likhitha */}
          <div className="md:col-span-5 lg:col-span-4 flex flex-col justify-between gap-gutter-md">
            <aside className="flex-1 rounded-lg bg-surface-container/65 backdrop-blur-md border border-lavender/20 p-gutter-lg flex flex-col justify-between shadow-[0_16px_48px_rgba(8,8,23,0.65)] gap-gutter-md">
              {activeSkill && (
                <>
                  <div className="flex flex-col gap-gutter-md">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span className="font-hud text-hud-sm uppercase text-tertiary">
                        {activeSkill.catLabel}
                      </span>
                      <span className="font-mono text-mono-meta text-lavender">MODULE ACTIVE</span>
                    </div>

                    <div className="flex flex-col gap-gutter-sm">
                      <h3 className="font-display text-headline-lg text-on-surface">
                        {activeSkill.title}
                      </h3>
                      <p className="font-body text-body-md text-on-surface-variant text-pretty">
                        {activeSkill.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-gutter-md border-t border-outline-variant/60 flex flex-col gap-gutter-sm">
                    <span className="font-hud text-hud-sm uppercase text-lavender">
                      CONNECTED NEURAL PATHWAYS
                    </span>
                    <div className="flex flex-wrap gap-gutter-xs">
                      {activeSkill.links.map((lk) => {
                        const target = skillMap.get(lk);
                        if (!target) return null;
                        return (
                          <button
                            key={lk}
                            type="button"
                            onClick={() => handleJumpToSkill(lk)}
                            className="px-gutter-sm py-gutter-xs rounded-full bg-surface/70 border border-tertiary/40 text-on-surface hover:border-lavender transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender"
                          >
                            <span className="font-body text-body-sm">{target.title}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}
            </aside>

            <MiniLikhitha
              roleTag="LAB GUIDE"
              gesture="thinking"
              messages={[
                "Every skill connects to another. Let's explore my learning journey!",
                'Try switching categories above to inspect each department’s neural network.',
                'Click any connected pathway chip to jump directly across skills.',
              ]}
            />
          </div>
        </div>
      </section>

      <UniverseDock active="skills" />
    </main>
  );
}
