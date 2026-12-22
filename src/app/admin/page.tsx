import Link from 'next/link';

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-surface text-on-surface flex flex-col items-center justify-center p-gutter-lg">
      <div className="w-full max-w-md rounded-xl bg-surface-container/80 backdrop-blur-md border border-lavender/30 p-gutter-xl shadow-[0_16px_48px_rgba(8,8,23,0.75)] flex flex-col gap-gutter-md">
        <span className="font-hud text-hud-sm uppercase text-lavender">STATIC MODE</span>
        <h1 className="font-display text-headline-lg text-on-surface">
          LIKHITHA<span className="text-lavender">.OS</span>
        </h1>
        <p className="font-body text-body-sm text-on-surface-variant">
          This site is configured as a static export (`out/`). Server-side Admin CMS and Google
          OAuth APIs are disabled in static mode.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center px-gutter-md py-gutter-xs rounded-full bg-primary/40 border border-lavender/40 text-lavender hover:text-on-surface font-label text-label-lg"
        >
          Return to Universe
        </Link>
      </div>
    </main>
  );
}
