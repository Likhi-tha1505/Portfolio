'use client';

import { useState } from 'react';
import Link from 'next/link';
import { HudHeader } from './HudHeader';
import { UniverseDock, type DestinationKey } from './UniverseDock';
import { MiniLikhitha } from './MiniLikhitha';

interface WorldConfig {
  key: Exclude<DestinationKey, 'home'>;
  num: string;
  label: string;
  alt: string;
  href: string;
  image: string;
  posClass: string;
  sizeClass: string;
  floatClass: string;
  auraGradient: string;
  dialogueTag: string;
  dialogueLine: string;
}

const WORLDS: WorldConfig[] = [
  {
    key: 'about',
    num: '01',
    label: 'ABOUT ME',
    alt: 'About Me — Floating Observatory Sanctuary',
    href: '/about',
    image: '/images/galaxy/world-about.png',
    posClass: 'md:left-[7%] md:top-[13%]',
    sizeClass: 'w-[120px] h-[120px] md:w-[172px] md:h-[172px] lg:w-[192px] lg:h-[192px]',
    floatClass: 'animate-float-a',
    auraGradient:
      'radial-gradient(circle, rgba(139, 92, 246, 0.34) 0%, rgba(84, 38, 168, 0.14) 52%, transparent 74%)',
    dialogueTag: '01 // ABOUT',
    dialogueLine: "Hey! Welcome to my universe. I'm Mini Likhitha. Shall we explore?",
  },
  {
    key: 'skills',
    num: '02',
    label: 'SKILLS',
    alt: 'Skills — AI Neural Core Island',
    href: '/skills',
    image: '/images/galaxy/world-skills.png',
    posClass: 'md:right-[10%] md:top-[8%]',
    sizeClass: 'w-[112px] h-[112px] md:w-[152px] md:h-[152px] lg:w-[172px] lg:h-[172px]',
    floatClass: 'animate-float-b',
    auraGradient:
      'radial-gradient(circle, rgba(96, 165, 250, 0.32) 0%, rgba(139, 92, 246, 0.12) 52%, transparent 74%)',
    dialogueTag: '02 // SKILLS',
    dialogueLine: 'That neural-core island holds my AI, machine learning, and data science stack.',
  },
  {
    key: 'projects',
    num: '03',
    label: 'PROJECTS',
    alt: 'Projects — Orbital Engineering World with Floating Platforms',
    href: '/projects',
    image: '/images/galaxy/world-projects.png',
    posClass: 'md:left-[10%] md:bottom-[21%]',
    sizeClass: 'w-[120px] h-[120px] md:w-[172px] md:h-[172px] lg:w-[196px] lg:h-[196px]',
    floatClass: 'animate-float-c',
    auraGradient:
      'radial-gradient(circle, rgba(139, 92, 246, 0.34) 0%, rgba(96, 165, 250, 0.12) 52%, transparent 74%)',
    dialogueTag: '03 // PROJECTS',
    dialogueLine: 'Welcome to the orbital shipyard—where models, experiments, and systems launch.',
  },
  {
    key: 'achievements',
    num: '04',
    label: 'ACHIEVEMENTS',
    alt: 'Achievements — Monumental Celestial Sanctuary',
    href: '/achievements',
    image: '/images/galaxy/world-achievements.png',
    posClass: 'md:right-[6%] md:top-[40%]',
    sizeClass: 'w-[116px] h-[116px] md:w-[164px] md:h-[164px] lg:w-[184px] lg:h-[184px]',
    floatClass: 'animate-float-a',
    auraGradient:
      'radial-gradient(circle, rgba(196, 181, 253, 0.32) 0%, rgba(139, 92, 246, 0.14) 52%, transparent 74%)',
    dialogueTag: '04 // ACHIEVEMENTS',
    dialogueLine: 'Up ahead is the celestial spire, charting milestones, volunteering, and hackathons.',
  },
  {
    key: 'education',
    num: '05',
    label: 'EDUCATION',
    alt: 'Education — Cosmic Library Archive',
    href: '/education',
    image: '/images/galaxy/world-education.png',
    posClass: 'md:left-[27%] md:bottom-[11%]',
    sizeClass: 'w-[108px] h-[108px] md:w-[144px] md:h-[144px] lg:w-[160px] lg:h-[160px]',
    floatClass: 'animate-float-b',
    auraGradient:
      'radial-gradient(circle, rgba(139, 92, 246, 0.3) 0%, rgba(84, 38, 168, 0.12) 52%, transparent 74%)',
    dialogueTag: '05 // EDUCATION',
    dialogueLine: 'The cosmic archive preserves my academic journey in AI and Data Science.',
  },
  {
    key: 'contact',
    num: '06',
    label: 'CONTACT',
    alt: 'Contact — Deep-Space Quantum Relay',
    href: '/contact',
    image: '/images/galaxy/world-contact.png',
    posClass: 'md:right-[21%] md:bottom-[12%]',
    sizeClass: 'w-[110px] h-[110px] md:w-[148px] md:h-[148px] lg:w-[168px] lg:h-[168px]',
    floatClass: 'animate-float-c',
    auraGradient:
      'radial-gradient(circle, rgba(96, 165, 250, 0.32) 0%, rgba(139, 92, 246, 0.14) 52%, transparent 74%)',
    dialogueTag: '06 // CONTACT',
    dialogueLine: 'Ready to connect? The quantum relay opens a direct channel across the galaxy.',
  },
];

export function GalaxyHomeClient() {
  const [selectedKey, setSelectedKey] = useState<Exclude<DestinationKey, 'home'>>('about');

  const activeWorld = WORLDS.find((w) => w.key === selectedKey) ?? WORLDS[0];

  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-surface flex flex-col justify-between">
      {/* Layer 1: Deep Space Starfield, Nebula Clouds & Atmospheric Lighting */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <img
          src="/images/galaxy/bg.png"
          alt="Cosmic purple deep-space galaxy environment"
          className="w-full h-full object-cover object-center opacity-75 scale-105"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 75% 55% at 50% 48%, rgba(84, 38, 168, 0.22) 0%, transparent 65%), radial-gradient(ellipse 45% 40% at 22% 28%, rgba(139, 92, 246, 0.14) 0%, transparent 70%), radial-gradient(ellipse 45% 40% at 82% 62%, rgba(96, 165, 250, 0.12) 0%, transparent 70%), radial-gradient(circle at 50% 46%, transparent 25%, rgba(8, 8, 23, 0.58) 68%, rgba(8, 8, 23, 0.96) 100%)',
          }}
        />
        <div
          className="animate-core absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 w-[360px] h-[360px] md:w-[560px] md:h-[560px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(245, 243, 255, 0.2) 0%, rgba(196, 181, 253, 0.24) 20%, rgba(139, 92, 246, 0.16) 42%, rgba(96, 165, 250, 0.08) 60%, transparent 76%)',
            filter: 'blur(24px)',
          }}
        />
        <img
          src="/images/galaxy/core.png"
          alt=""
          aria-hidden="true"
          className="absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] md:w-[640px] md:h-[640px] object-contain mix-blend-screen opacity-75 mask-radial-world"
        />
      </div>

      {/* Layer 2: Multi-Depth Starfield & Orbital Geometry */}
      <svg
        className="pointer-events-none absolute inset-0 z-10 w-full h-full hidden md:block"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="orbitGradOuter" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.28" />
            <stop offset="50%" stopColor="#60A5FA" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#C4B5FD" stopOpacity="0.28" />
          </linearGradient>
          <linearGradient id="orbitGradInner" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#C4B5FD" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.18" />
          </linearGradient>
        </defs>
        <g opacity="0.55" fill="#F5F3FF">
          <circle cx="94" cy="128" r="1" />
          <circle cx="212" cy="76" r="1.2" />
          <circle cx="430" cy="112" r="0.9" />
          <circle cx="620" cy="68" r="1.1" />
          <circle cx="845" cy="92" r="1" />
          <circle cx="1080" cy="78" r="1.3" />
          <circle cx="1310" cy="134" r="1" />
          <circle cx="1385" cy="310" r="1.2" />
          <circle cx="1342" cy="540" r="0.9" />
          <circle cx="1290" cy="760" r="1.1" />
          <circle cx="960" cy="835" r="1" />
          <circle cx="480" cy="825" r="1.2" />
          <circle cx="145" cy="790" r="1" />
          <circle cx="68" cy="590" r="1.2" />
          <circle cx="52" cy="340" r="0.9" />
        </g>
        <g transform="rotate(-7 720 440)">
          <ellipse
            cx="720"
            cy="440"
            rx="590"
            ry="265"
            fill="none"
            stroke="url(#orbitGradOuter)"
            strokeWidth="1"
            strokeDasharray="3 9"
          />
          <ellipse
            cx="720"
            cy="440"
            rx="430"
            ry="195"
            fill="none"
            stroke="url(#orbitGradInner)"
            strokeWidth="1"
            opacity="0.7"
          />
        </g>
        <g>
          <ellipse
            cx="720"
            cy="432"
            rx="225"
            ry="110"
            transform="rotate(-14 720 432)"
            fill="none"
            stroke="#C4B5FD"
            strokeOpacity="0.32"
            strokeWidth="1"
          />
          <ellipse
            cx="720"
            cy="432"
            rx="225"
            ry="110"
            transform="rotate(14 720 432)"
            fill="none"
            stroke="#60A5FA"
            strokeOpacity="0.26"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <circle
            cx="720"
            cy="432"
            r="168"
            fill="none"
            stroke="#8B5CF6"
            strokeOpacity="0.22"
            strokeWidth="1"
            strokeDasharray="2 8"
          />
        </g>
      </svg>

      {/* Layer 2B: Subtle Foreground Atmospheric Particles */}
      <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden" aria-hidden="true">
        <span className="animate-particle-a absolute left-[22%] top-[32%] w-1.5 h-1.5 rounded-full bg-lavender/70 blur-[0.5px]" />
        <span className="animate-particle-b absolute left-[37%] top-[68%] w-2 h-2 rounded-full bg-electric-blue/50 blur-[1px]" />
        <span className="animate-particle-c absolute right-[31%] top-[24%] w-1.5 h-1.5 rounded-full bg-lavender/60 blur-[0.5px]" />
        <span className="animate-particle-a absolute right-[26%] bottom-[26%] w-2 h-2 rounded-full bg-secondary/60 blur-[1px]" />
      </div>

      {/* Layer 3: Top HUD Header */}
      <HudHeader badgeText="v2.6" statusText="NEURAL LINK · ONLINE" />

      {/* Layer 4: Main Interactive Galaxy Stage */}
      <section
        aria-label="Interactive Personal Galaxy"
        className="relative z-20 flex-1 w-full max-w-[1440px] mx-auto px-gutter-md py-gutter-md flex flex-col md:block items-center justify-center gap-gutter-lg min-h-[640px]"
      >
        {/* Central Mini Likhitha Protagonist */}
        <div className="relative md:absolute md:left-1/2 md:top-[47%] md:-translate-x-1/2 md:-translate-y-1/2 flex flex-col items-center justify-center z-20">
          <MiniLikhitha
            size="md"
            bubblePosition="top-right"
            roleTag={activeWorld.dialogueTag}
            gesture="waving"
            messages={[
              activeWorld.dialogueLine,
              "Click any floating planet or use the dock below to explore my universe!",
            ]}
          />
          <p className="sm:hidden mt-2 px-gutter-md py-gutter-xs rounded-lg bg-surface-container/80 border border-lavender/30 font-body text-body-sm text-on-surface text-center max-w-xs">
            {activeWorld.dialogueLine}
          </p>
        </div>

        {/* 6 Floating Worlds (Grid on mobile, orbital absolute layout on md+) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-gutter-md w-full max-w-2xl md:max-w-none md:contents">
          {WORLDS.map((world) => {
            const isActive = selectedKey === world.key;
            return (
              <Link
                key={world.key}
                href={world.href}
                onMouseEnter={() => setSelectedKey(world.key)}
                onFocus={() => setSelectedKey(world.key)}
                className={`group relative md:absolute ${world.posClass} flex flex-col items-center gap-gutter-xs rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${world.floatClass} cursor-pointer z-10`}
              >
                <div className={`relative ${world.sizeClass} flex items-center justify-center`}>
                  <div
                    className={`absolute inset-3 rounded-full transition-all duration-300 ${
                      isActive ? 'opacity-95 scale-105' : 'opacity-30 group-hover:opacity-90'
                    }`}
                    style={{ background: world.auraGradient, filter: 'blur(14px)' }}
                  />
                  <img
                    src={world.image}
                    alt={world.alt}
                    className="relative w-full h-full object-contain mix-blend-screen mask-radial-world transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div
                  className={`inline-flex items-center gap-gutter-sm px-gutter-sm md:px-gutter-md py-gutter-xs rounded-full backdrop-blur-md border transition-all duration-150 ${
                    isActive
                      ? 'border-secondary/75 bg-primary/40 shadow-[0_0_18px_rgba(139,92,246,0.32)]'
                      : 'bg-surface-container/65 border-outline-variant/70'
                  }`}
                >
                  <span className="font-mono text-mono-meta text-tertiary tabular-nums">
                    {world.num}
                  </span>
                  <span className="font-hud text-hud-sm uppercase text-on-surface whitespace-nowrap">
                    {world.label}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Layer 5: Bottom Floating Navigation Dock */}
      <UniverseDock
        active="home"
        hoveredKey={selectedKey}
        onHoverItem={(key) => setSelectedKey(key)}
      />
    </main>
  );
}
