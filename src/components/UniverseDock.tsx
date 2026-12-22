'use client';

import Link from 'next/link';

export type DestinationKey =
  | 'home'
  | 'about'
  | 'skills'
  | 'projects'
  | 'achievements'
  | 'education'
  | 'contact';

interface DockItem {
  key: Exclude<DestinationKey, 'home'>;
  label: string;
  href: string;
  icon: string;
}

const DOCK_ITEMS: DockItem[] = [
  { key: 'about', label: 'About', href: '/about', icon: 'explore' },
  { key: 'skills', label: 'Skills', href: '/skills', icon: 'memory' },
  { key: 'projects', label: 'Projects', href: '/projects', icon: 'rocket_launch' },
  { key: 'achievements', label: 'Achievements', href: '/achievements', icon: 'workspace_premium' },
  { key: 'education', label: 'Education', href: '/education', icon: 'school' },
  { key: 'contact', label: 'Contact', href: '/contact', icon: 'satellite_alt' },
];

interface UniverseDockProps {
  active: DestinationKey;
  hoveredKey?: string | null;
  onHoverItem?: (key: Exclude<DestinationKey, 'home'>) => void;
}

export function UniverseDock({ active, hoveredKey, onHoverItem }: UniverseDockProps) {
  return (
    <footer className="relative z-30 flex items-center justify-center pb-gutter-lg px-gutter-md md:px-hud-margin pt-gutter-sm">
      <nav
        aria-label="Universe Navigation Dock"
        className="flex flex-wrap items-center justify-center gap-gutter-xs p-gutter-xs rounded-2xl md:rounded-full bg-surface-container/50 backdrop-blur-md border border-lavender/15 shadow-[0_8px_24px_rgba(8,8,23,0.45)] max-w-full"
      >
        {DOCK_ITEMS.map((item) => {
          const isCurrent = active === item.key || (active === 'home' && hoveredKey === item.key);
          return (
            <Link
              key={item.key}
              href={item.href}
              aria-current={active === item.key ? 'page' : undefined}
              onMouseEnter={() => onHoverItem?.(item.key)}
              onFocus={() => onHoverItem?.(item.key)}
              className={
                isCurrent
                  ? 'inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-full bg-secondary/25 text-on-surface border border-secondary/50 shadow-[0_0_16px_rgba(139,92,246,0.28)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender'
                  : 'inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-full bg-transparent text-on-surface-variant border border-transparent hover:text-on-surface hover:bg-surface-container-high/50 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender'
              }
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                {item.icon}
              </span>
              <span className="font-label text-label-lg">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </footer>
  );
}
