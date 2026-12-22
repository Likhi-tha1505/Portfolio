'use client';

import { useState } from 'react';

export type MiniGesture = 'idle' | 'waving' | 'pointing' | 'thinking' | 'explaining' | 'celebrating';

interface MiniLikhithaProps {
  roleTag: string;
  messages: string[];
  gesture?: MiniGesture;
  size?: 'sm' | 'md';
  className?: string;
  bubblePosition?: 'left' | 'top-right';
}

const GESTURE_CLASS: Record<MiniGesture, string> = {
  idle: 'animate-astronaut',
  waving: 'animate-astronaut-wave',
  pointing: 'animate-astronaut',
  thinking: 'animate-astronaut',
  explaining: 'animate-astronaut',
  celebrating: 'animate-astronaut-celebrate',
};

const GESTURE_ICON: Record<MiniGesture, string> = {
  idle: 'auto_awesome',
  waving: 'waving_hand',
  pointing: 'near_me',
  thinking: 'psychology',
  explaining: 'chat_bubble',
  celebrating: 'celebration',
};

export function MiniLikhitha({
  roleTag,
  messages,
  gesture = 'idle',
  size = 'sm',
  className = '',
  bubblePosition = 'left',
}: MiniLikhithaProps) {
  const [msgIndex, setMsgIndex] = useState(0);
  const [dismissed, setDismissed] = useState(false);
  const [currentGesture, setCurrentGesture] = useState<MiniGesture>(gesture);

  const activeMessage = messages[msgIndex % Math.max(messages.length, 1)] || '';

  function handleCycle() {
    if (dismissed) {
      setDismissed(false);
      return;
    }
    setMsgIndex((prev) => (prev + 1) % Math.max(messages.length, 1));
    setCurrentGesture((prev) => (prev === 'waving' ? 'explaining' : 'waving'));
  }

  const avatarSize =
    size === 'md'
      ? 'w-[180px] h-[180px] sm:w-[220px] sm:h-[220px] lg:w-[280px] lg:h-[280px]'
      : 'w-[76px] h-[76px] sm:w-[88px] sm:h-[88px]';

  if (bubblePosition === 'top-right') {
    return (
      <div className={`relative flex items-center justify-center ${className}`}>
        <div
          className="pointer-events-none absolute w-[260px] h-[260px] sm:w-[340px] sm:h-[340px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(139, 92, 246, 0.32) 0%, rgba(96, 165, 250, 0.14) 45%, transparent 72%)',
            filter: 'blur(18px)',
          }}
        />

        <button
          type="button"
          onClick={handleCycle}
          aria-label={dismissed ? 'Show Mini Likhitha greeting' : 'Cycle Mini Likhitha message'}
          className={`relative ${GESTURE_CLASS[currentGesture]} ${avatarSize} flex items-center justify-center rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender`}
        >
          <img
            src="/images/mini-likhitha.png"
            alt="Mini Likhitha astronaut character"
            className="w-full h-full object-contain mask-radial-astronaut drop-shadow-[0_12px_36px_rgba(139,92,246,0.45)]"
          />
        </button>

        {!dismissed && (
          <aside
            aria-label="Mini Likhitha Guide Dialogue"
            className="hidden sm:block absolute left-[78%] -top-4 w-[240px] md:w-[264px] rounded-lg bg-surface-container/85 backdrop-blur-md border border-lavender/30 px-gutter-md py-gutter-md shadow-[0_12px_40px_rgba(8,8,23,0.72)] z-30"
          >
            <div
              className="absolute -left-[7px] bottom-6 w-3 h-3 rotate-45 bg-surface-container/85 border-l border-b border-lavender/30"
              aria-hidden="true"
            />
            <div className="flex items-center justify-between gap-gutter-sm mb-gutter-xs">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-body-sm text-lavender" aria-hidden="true">
                  {GESTURE_ICON[currentGesture]}
                </span>
                <span className="font-hud text-hud-sm uppercase text-lavender">MINI LIKHITHA</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="font-mono text-mono-meta text-tertiary">{roleTag}</span>
                <button
                  type="button"
                  onClick={() => setDismissed(true)}
                  aria-label="Dismiss Mini Likhitha message"
                  className="inline-flex items-center justify-center w-5 h-5 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/60 transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>
            </div>
            <p className="font-body text-body-md text-on-surface text-pretty">{activeMessage}</p>
          </aside>
        )}
      </div>
    );
  }

  return (
    <div className={`flex items-end justify-end gap-gutter-sm ${className}`}>
      {!dismissed && (
        <aside
          aria-label={`Mini Likhitha ${roleTag}`}
          className="relative flex-1 max-w-[280px] rounded-lg bg-surface-container/85 backdrop-blur-md border border-lavender/30 px-gutter-md py-gutter-sm shadow-[0_12px_32px_rgba(8,8,23,0.75)] mb-gutter-xs"
        >
          <div
            className="absolute -right-[6px] bottom-4 w-3 h-3 rotate-45 bg-surface-container/90 border-r border-t border-lavender/30"
            aria-hidden="true"
          />
          <div className="flex items-center justify-between gap-gutter-sm mb-gutter-xs">
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-body-sm text-lavender" aria-hidden="true">
                {GESTURE_ICON[currentGesture]}
              </span>
              <span className="font-hud text-hud-sm uppercase text-lavender">MINI LIKHITHA</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-mono text-mono-meta text-tertiary">{roleTag}</span>
              <button
                type="button"
                onClick={() => setDismissed(true)}
                aria-label="Dismiss Mini Likhitha message"
                className="inline-flex items-center justify-center w-5 h-5 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/60 transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
          </div>
          <p className="font-body text-body-sm text-on-surface text-pretty">{activeMessage}</p>
        </aside>
      )}

      <button
        type="button"
        onClick={handleCycle}
        aria-label={dismissed ? 'Open Mini Likhitha guide' : 'Cycle Mini Likhitha guide message'}
        title={dismissed ? 'Click to talk to Mini Likhitha' : 'Click for next tip'}
        className={`relative ${GESTURE_CLASS[currentGesture]} ${avatarSize} shrink-0 flex items-center justify-center rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender`}
      >
        <img
          src="/images/mini-likhitha.png"
          alt="Mini Likhitha astronaut guide"
          className="w-full h-full object-contain mask-radial-astronaut drop-shadow-[0_8px_24px_rgba(139,92,246,0.45)]"
        />
      </button>
    </div>
  );
}
