'use client';

import Link from 'next/link';
import { useState, useRef, useEffect } from 'react';

interface HudHeaderProps {
  badgeText: string;
  statusText?: string;
  showBackButton?: boolean;
}

export function HudHeader({
  badgeText,
  statusText = 'NEURAL LINK · ONLINE',
  showBackButton = false,
}: HudHeaderProps) {
  const [soundOn, setSoundOn] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  useEffect(() => {
    return () => {
      try {
        oscRef.current?.stop();
        audioCtxRef.current?.close();
      } catch {
        // Ignore cleanup errors
      }
    };
  }, []);

  function toggleSound() {
    const next = !soundOn;
    setSoundOn(next);

    try {
      if (next) {
        const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!audioCtxRef.current) {
          audioCtxRef.current = new Ctx();
        }
        const ctx = audioCtxRef.current;
        if (ctx.state === 'suspended') {
          ctx.resume();
        }
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(110, ctx.currentTime);
        gain.gain.setValueAtTime(0.015, ctx.currentTime);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        oscRef.current = osc;
        gainRef.current = gain;
      } else {
        oscRef.current?.stop();
        oscRef.current = null;
        gainRef.current = null;
      }
    } catch {
      // Browser audio policy fallback
    }
  }

  return (
    <header className="relative z-30 flex flex-wrap items-center justify-between gap-gutter-md px-gutter-md md:px-hud-margin pt-gutter-lg">
      <div className="flex flex-wrap items-center gap-gutter-md md:gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <div className="flex items-center gap-gutter-sm">
            <Link
              href="/"
              className="font-display text-headline-lg tracking-tight text-on-surface hover:text-lavender transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender rounded-sm"
            >
              LIKHITHA<span className="text-lavender">.OS</span>
            </Link>
            <span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-surface-container/80 backdrop-blur-md border border-secondary/35 text-lavender">
              <span className="font-mono text-mono-meta tabular-nums">{badgeText}</span>
            </span>
          </div>
          <p className="font-body text-body-sm text-on-surface-variant">
            A universe of ideas. An operating system of possibilities.
          </p>
        </div>

        {showBackButton && (
          <Link
            href="/"
            className="inline-flex items-center gap-gutter-sm h-10 px-gutter-md rounded-full bg-surface-container/75 backdrop-blur-md text-lavender border border-lavender/30 hover:border-secondary hover:bg-primary/40 hover:text-on-surface transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender"
          >
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              arrow_back
            </span>
            <span className="font-label text-label-lg">Return to Universe</span>
          </Link>
        )}
      </div>

      <div className="flex items-center gap-gutter-sm">
        <div className="hidden sm:inline-flex items-center gap-gutter-sm h-10 px-gutter-md rounded-full bg-surface-container/75 backdrop-blur-md border border-outline-variant">
          <span
            role="status"
            aria-label={statusText}
            className="inline-block w-2 h-2 rounded-full bg-tertiary shadow-[0_0_10px_rgba(96,165,250,0.9)]"
          />
          <span className="font-mono text-mono-meta text-on-surface tabular-nums">
            {statusText}
          </span>
        </div>

        <button
          type="button"
          onClick={toggleSound}
          aria-label={soundOn ? 'Mute ambient sound' : 'Play ambient sound'}
          aria-pressed={soundOn}
          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container/75 backdrop-blur-md text-on-surface border border-outline-variant hover:border-secondary/60 hover:text-lavender transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender"
        >
          <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
            {soundOn ? 'volume_up' : 'volume_off'}
          </span>
        </button>

        <Link
          href="/admin"
          aria-label="System settings & Admin Console"
          title="Admin Console"
          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container/75 backdrop-blur-md text-on-surface border border-outline-variant hover:border-secondary/60 hover:text-lavender transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender"
        >
          <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
            tune
          </span>
        </Link>
      </div>
    </header>
  );
}
