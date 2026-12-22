'use client';

import { useState, type FormEvent } from 'react';
import type { SiteProfileData } from '@/lib/default-data';
import { HudHeader } from './HudHeader';
import { UniverseDock } from './UniverseDock';
import { MiniLikhitha } from './MiniLikhitha';

export function ContactStationClient({ profile }: { profile: SiteProfileData }) {
  const [channelFeedback, setChannelFeedback] = useState('SIGNAL READY · 4 CHANNELS');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{
    persisted: boolean;
    message: string;
    subject: string;
  } | null>(null);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard?.writeText(profile.email);
      setChannelFeedback(
        profile.email.startsWith('[')
          ? 'EMAIL PLACEHOLDER COPIED · UPDATE IN ADMIN'
          : `COPIED: ${profile.email}`
      );
    } catch {
      setChannelFeedback('CLIPBOARD UNAVAILABLE');
    }
  }

  function handleOpenUrl(label: string, url: string) {
    if (url.startsWith('http://') || url.startsWith('https://')) {
      window.open(url, '_blank', 'noopener,noreferrer');
      setChannelFeedback(`OPENING ${label.toUpperCase()} CHANNEL`);
    } else {
      setChannelFeedback(`${label.toUpperCase()} PLACEHOLDER · UPDATE IN ADMIN`);
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    const n = name.trim();
    const em = email.trim();
    const sub = subject.trim();
    const msg = message.trim();

    if (!n || !em || !sub || !msg) {
      setError('Please complete all fields before sending.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    setSubmitResult({
      persisted: false,
      subject: sub,
      message: `Preview ready for "${sub}" from ${n} (${em}). Static site mode is active—no backend email delivery service is connected, so this message was not transmitted externally.`,
    });
    setSubmitting(false);
  }

  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-surface flex flex-col justify-between">
      {/* Layer 1: Interstellar Hub Backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <img
          src="/images/contact/bg.png"
          alt="Futuristic interstellar space communication hub inside cosmic purple space"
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

      <HudHeader
        badgeText="06 // CONTACT STATION"
        statusText="QUANTUM RELAY · ONLINE"
        showBackButton
      />

      <section
        aria-label="Contact Station Interstellar Hub"
        className="relative z-20 flex-1 flex flex-col justify-center px-gutter-md md:px-hud-margin py-gutter-sm max-w-[1340px] w-full mx-auto gap-gutter-md"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-display text-headline-lg text-on-surface">CONTACT STATION</h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Open a direct channel across the LIKHITHA.OS universe.
            </p>
          </div>

          <div className="flex flex-col lg:items-end gap-0.5">
            <span className="font-hud text-hud-sm uppercase text-lavender">
              UNTIL OUR PATHS CROSS AGAIN...
            </span>
            <span className="font-body text-body-sm text-on-surface-variant">
              Thanks for exploring my little universe.
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-stretch">
          {/* Left: Holographic Communication Console & 4 Channels */}
          <div className="lg:col-span-6 relative rounded-xl bg-surface-container/35 backdrop-blur-sm border border-lavender/20 p-gutter-md md:p-gutter-lg flex flex-col justify-between gap-gutter-md overflow-hidden">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-hud text-hud-sm uppercase text-tertiary">
                TRANSMISSION PORTAL
              </span>
              <span className="font-mono text-mono-meta text-lavender" aria-live="polite">
                {channelFeedback}
              </span>
            </div>

            <div className="relative flex items-center justify-center py-gutter-sm">
              <svg className="pointer-events-none absolute w-56 h-56 md:w-64 md:h-64" viewBox="0 0 240 240" aria-hidden="true">
                <circle cx="120" cy="120" r="108" fill="none" stroke="#8B5CF6" strokeOpacity="0.24" strokeWidth="1" strokeDasharray="4 6" />
                <circle cx="120" cy="120" r="88" fill="none" stroke="#60A5FA" strokeOpacity="0.32" strokeWidth="1.2" />
              </svg>
              <div className="relative w-32 h-32 md:w-36 md:h-36 rounded-full overflow-hidden border border-tertiary/50 shadow-[0_0_40px_rgba(96,165,250,0.35)]">
                <img
                  src="/images/contact/console.png"
                  alt="Central Holographic Communication Console"
                  className="w-full h-full object-cover opacity-90"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
              {/* Email */}
              <div className="rounded-lg bg-surface-container/85 backdrop-blur-md border border-lavender/30 p-gutter-md flex flex-col justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <span className="material-symbols-outlined text-headline-md text-tertiary shrink-0" aria-hidden="true">
                    mail
                  </span>
                  <div className="flex flex-col min-w-0">
                    <span className="font-label text-label-lg text-on-surface">Email</span>
                    <span className="font-mono text-mono-meta text-on-surface-variant truncate">
                      {profile.email}
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-body text-body-sm text-on-surface-variant">Direct inbox</span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="px-gutter-sm py-1 rounded-full bg-primary/35 border border-lavender/40 text-lavender hover:bg-secondary/35 hover:text-on-surface transition-colors cursor-pointer"
                  >
                    <span className="font-mono text-mono-meta">Copy</span>
                  </button>
                </div>
              </div>

              {/* LinkedIn */}
              <div className="rounded-lg bg-surface-container/85 backdrop-blur-md border border-lavender/30 p-gutter-md flex flex-col justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <span className="material-symbols-outlined text-headline-md text-lavender shrink-0" aria-hidden="true">
                    work
                  </span>
                  <div className="flex flex-col min-w-0">
                    <span className="font-label text-label-lg text-on-surface">LinkedIn</span>
                    <span className="font-mono text-mono-meta text-on-surface-variant truncate">
                      {profile.linkedinUrl}
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-body text-body-sm text-on-surface-variant">Professional network</span>
                  <button
                    type="button"
                    onClick={() => handleOpenUrl('LinkedIn', profile.linkedinUrl)}
                    className="px-gutter-sm py-1 rounded-full bg-surface-container-high border border-outline-variant text-on-surface-variant hover:border-lavender/50 hover:text-on-surface transition-colors cursor-pointer"
                  >
                    <span className="font-mono text-mono-meta">Connect</span>
                  </button>
                </div>
              </div>

              {/* GitHub */}
              <div className="rounded-lg bg-surface-container/85 backdrop-blur-md border border-lavender/30 p-gutter-md flex flex-col justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <span className="material-symbols-outlined text-headline-md text-tertiary shrink-0" aria-hidden="true">
                    code
                  </span>
                  <div className="flex flex-col min-w-0">
                    <span className="font-label text-label-lg text-on-surface">GitHub</span>
                    <span className="font-mono text-mono-meta text-on-surface-variant truncate">
                      {profile.githubUrl}
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-body text-body-sm text-on-surface-variant">Code &amp; repositories</span>
                  <button
                    type="button"
                    onClick={() => handleOpenUrl('GitHub', profile.githubUrl)}
                    className="px-gutter-sm py-1 rounded-full bg-surface-container-high border border-outline-variant text-on-surface-variant hover:border-lavender/50 hover:text-on-surface transition-colors cursor-pointer"
                  >
                    <span className="font-mono text-mono-meta">Open</span>
                  </button>
                </div>
              </div>

              {/* Location */}
              <div className="rounded-lg bg-surface-container/85 backdrop-blur-md border border-lavender/30 p-gutter-md flex flex-col justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <span className="material-symbols-outlined text-headline-md text-lavender shrink-0" aria-hidden="true">
                    location_on
                  </span>
                  <div className="flex flex-col min-w-0">
                    <span className="font-label text-label-lg text-on-surface">Location</span>
                    <span className="font-mono text-mono-meta text-on-surface-variant truncate">
                      {profile.location}
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {profile.locationNote}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setChannelFeedback(`COORDINATES: ${profile.location.toUpperCase()}`)
                    }
                    className="px-gutter-sm py-1 rounded-full bg-surface-container-high border border-outline-variant text-on-surface-variant hover:border-lavender/50 hover:text-on-surface transition-colors cursor-pointer"
                  >
                    <span className="font-mono text-mono-meta">Ping</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Message Composition Panel + Mini Likhitha */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-gutter-md">
            <section
              aria-label="Send a Message"
              className="flex-1 rounded-xl bg-surface-container/80 backdrop-blur-md border border-lavender/35 p-gutter-lg shadow-[0_16px_48px_rgba(8,8,23,0.72)] flex flex-col justify-between gap-gutter-md"
            >
              <div className="flex items-center justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <span className="material-symbols-outlined text-headline-md text-lavender" aria-hidden="true">
                    send
                  </span>
                  <h3 className="font-headline text-headline-md text-on-surface">Send a Message</h3>
                </div>
                <span className="font-mono text-mono-meta text-tertiary">COSMIC INBOX</span>
              </div>

              {!submitResult ? (
                <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-sm">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                    <label className="flex flex-col gap-1">
                      <span className="font-hud text-hud-sm uppercase text-on-surface-variant">
                        NAME
                      </span>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full rounded-lg bg-surface/80 border border-outline-variant px-gutter-md py-gutter-sm text-body-sm text-on-surface placeholder:text-on-surface-variant/60 focus:border-lavender focus:ring-1 focus:ring-lavender focus:outline-none"
                      />
                    </label>

                    <label className="flex flex-col gap-1">
                      <span className="font-hud text-hud-sm uppercase text-on-surface-variant">
                        EMAIL ADDRESS
                      </span>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@domain.com"
                        className="w-full rounded-lg bg-surface/80 border border-outline-variant px-gutter-md py-gutter-sm text-body-sm text-on-surface placeholder:text-on-surface-variant/60 focus:border-lavender focus:ring-1 focus:ring-lavender focus:outline-none"
                      />
                    </label>
                  </div>

                  <label className="flex flex-col gap-1">
                    <span className="font-hud text-hud-sm uppercase text-on-surface-variant">
                      SUBJECT
                    </span>
                    <input
                      type="text"
                      required
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Project collaboration, opportunity, or hello"
                      className="w-full rounded-lg bg-surface/80 border border-outline-variant px-gutter-md py-gutter-sm text-body-sm text-on-surface placeholder:text-on-surface-variant/60 focus:border-lavender focus:ring-1 focus:ring-lavender focus:outline-none"
                    />
                  </label>

                  <label className="flex flex-col gap-1">
                    <span className="font-hud text-hud-sm uppercase text-on-surface-variant">
                      MESSAGE
                    </span>
                    <textarea
                      rows={3}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your idea or message..."
                      className="w-full rounded-lg bg-surface/80 border border-outline-variant px-gutter-md py-gutter-sm text-body-sm text-on-surface placeholder:text-on-surface-variant/60 focus:border-lavender focus:ring-1 focus:ring-lavender focus:outline-none resize-none"
                    />
                  </label>

                  {error && (
                    <p className="font-body text-body-sm text-amber-300" role="alert">
                      {error}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-xs">
                    <span className="font-mono text-mono-meta text-on-surface-variant">
                      Saved to Cosmic Inbox · No external email relay
                    </span>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-primary text-on-primary border border-secondary/60 shadow-[0_0_20px_rgba(139,92,246,0.35)] hover:bg-secondary hover:text-on-secondary transition-colors duration-150 cursor-pointer disabled:opacity-60"
                    >
                      <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                        send
                      </span>
                      <span className="font-label text-label-lg">
                        {submitting ? 'Sending...' : 'Send Message'}
                      </span>
                    </button>
                  </div>
                </form>
              ) : (
                <div className="flex-1 flex flex-col items-start justify-center gap-gutter-md py-gutter-md">
                  <div className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-full bg-tertiary/15 border border-tertiary/45 text-tertiary">
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      {submitResult.persisted ? 'check_circle' : 'info'}
                    </span>
                    <span className="font-mono text-mono-meta">
                      {submitResult.persisted
                        ? 'SAVED TO COSMIC INBOX'
                        : 'VALIDATION COMPLETE · NO DB'}
                    </span>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <h4 className="font-headline text-headline-md text-on-surface">
                      {submitResult.subject}
                    </h4>
                    <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                      {submitResult.message}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitResult(null);
                      setName('');
                      setEmail('');
                      setSubject('');
                      setMessage('');
                    }}
                    className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-full bg-surface-container-high border border-lavender/45 text-lavender hover:bg-primary/40 hover:text-on-surface transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      edit
                    </span>
                    <span className="font-label text-label-lg">Compose Another</span>
                  </button>
                </div>
              )}
            </section>

            <MiniLikhitha
              roleTag="COMMS OFFICER"
              gesture="waving"
              messages={[
                "Found something interesting? Have an idea? I'd love to hear from you!",
                'Messages submitted here are stored in the Cosmic Inbox for admin review.',
              ]}
            />
          </div>
        </div>
      </section>

      <UniverseDock active="contact" />
    </main>
  );
}
