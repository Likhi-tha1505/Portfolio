import { HudHeader } from '@/components/HudHeader';
import { UniverseDock } from '@/components/UniverseDock';
import { MiniLikhitha } from '@/components/MiniLikhitha';
import {
  DEFAULT_CERTIFICATIONS,
  DEFAULT_EXPERIENCES,
  DEFAULT_HIGHLIGHTS,
  DEFAULT_INTERESTS,
  DEFAULT_PROFILE,
} from '@/lib/default-data';

export default function AboutPage() {
  const profile = DEFAULT_PROFILE;
  const interests = DEFAULT_INTERESTS;
  const highlights = DEFAULT_HIGHLIGHTS;
  const certifications = DEFAULT_CERTIFICATIONS;
  const experiences = DEFAULT_EXPERIENCES;

  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-surface flex flex-col justify-between">
      {/* Layer 1: Panoramic Futuristic Observatory Sanctuary Backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <img
          src="/images/about/bg.png"
          alt="Floating cosmic purple observatory sanctuary architecture"
          className="w-full h-full object-cover object-center opacity-85"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 70% at 50% 50%, rgba(8, 8, 23, 0.35) 0%, rgba(8, 8, 23, 0.68) 65%, rgba(8, 8, 23, 0.9) 100%), linear-gradient(180deg, rgba(8, 8, 23, 0.68) 0%, rgba(8, 8, 23, 0.22) 45%, rgba(8, 8, 23, 0.82) 100%)',
          }}
        />
      </div>

      {/* Layer 2: Subtle Foreground Atmospheric Particles */}
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden" aria-hidden="true">
        <span className="animate-particle-a absolute left-[18%] top-[24%] w-1.5 h-1.5 rounded-full bg-lavender/65 blur-[0.5px]" />
        <span className="animate-particle-b absolute right-[24%] top-[20%] w-2 h-2 rounded-full bg-electric-blue/50 blur-[1px]" />
        <span className="animate-particle-a absolute left-[48%] bottom-[16%] w-1.5 h-1.5 rounded-full bg-secondary/60 blur-[0.5px]" />
      </div>

      <HudHeader
        badgeText="01 // SANCTUARY"
        statusText="NEURAL LINK · ONLINE"
        showBackButton
      />

      <section
        aria-label="About Sai Likhitha"
        className="relative z-20 flex-1 flex flex-col items-center justify-center px-gutter-md md:px-hud-margin py-gutter-md gap-gutter-md"
      >
        <div className="w-full max-w-[1220px] grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
          <aside className="lg:col-span-4 flex flex-col justify-between rounded-lg bg-surface-container/65 backdrop-blur-md border border-lavender/20 p-gutter-lg shadow-[0_16px_48px_rgba(8,8,23,0.65)] gap-gutter-md">
            <div className="flex flex-col gap-gutter-md">
              <div className="relative w-full aspect-[4/3.8] rounded-md overflow-hidden border border-lavender/25 bg-surface">
                <img
                  src={profile.portraitUrl || '/images/about/portrait.png'}
                  alt={`Portrait of ${profile.name}`}
                  className="w-full h-full object-cover object-top"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background: 'linear-gradient(180deg, transparent 62%, rgba(8, 8, 23, 0.72) 100%)',
                  }}
                />
                <div className="absolute bottom-3 left-3 inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-surface/80 backdrop-blur-md border border-secondary/40">
                  <span className="w-1.5 h-1.5 rounded-full bg-tertiary" />
                  <span className="font-hud text-hud-sm uppercase text-lavender">EXPLORER</span>
                </div>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-display text-headline-lg text-on-surface">{profile.name}</h2>
                <p className="font-body text-body-md text-lavender">{profile.role}</p>
                <p className="font-mono text-mono-meta text-tertiary">{profile.institution}</p>
              </div>
            </div>

            <div className="flex flex-col gap-gutter-sm pt-gutter-md border-t border-outline-variant/60">
              <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                {profile.tagline}
              </p>
            </div>
          </aside>

          <div className="lg:col-span-8 flex flex-col gap-gutter-md">
            <article className="rounded-lg bg-surface-container/60 backdrop-blur-md border border-lavender/20 p-gutter-lg shadow-[0_16px_48px_rgba(8,8,23,0.55)]">
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm mb-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <span className="material-symbols-outlined text-headline-md text-lavender" aria-hidden="true">
                    auto_awesome
                  </span>
                  <h2 className="font-headline text-headline-md text-on-surface">My Story</h2>
                </div>
                <span className="font-hud text-hud-sm uppercase text-tertiary">
                  01 // ORIGIN &amp; AMBITION
                </span>
              </div>

              <p className="font-body text-body-md text-on-surface/90 text-pretty mb-gutter-sm">
                {profile.storyLead}
              </p>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {profile.storyBody}
              </p>
            </article>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md flex-1">
              <article className="md:col-span-6 rounded-lg bg-surface-container/60 backdrop-blur-md border border-lavender/20 p-gutter-lg flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-gutter-sm mb-gutter-md">
                    <h2 className="font-headline text-headline-md text-on-surface">
                      Beyond Academics
                    </h2>
                    <span className="font-mono text-mono-meta text-lavender">INTERESTS</span>
                  </div>

                  <ul className="flex flex-col gap-gutter-sm">
                    {interests.map((item, idx) => (
                      <li key={item.id} className="flex items-start gap-gutter-sm">
                        <span
                          className={`material-symbols-outlined text-headline-md mt-0.5 ${
                            idx % 2 === 0 ? 'text-tertiary' : 'text-lavender'
                          }`}
                          aria-hidden="true"
                        >
                          {item.icon}
                        </span>
                        <div className="flex flex-col">
                          <span className="font-label text-label-lg text-on-surface">
                            {item.title}
                          </span>
                          <span className="font-body text-body-sm text-on-surface-variant">
                            {item.description}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>

              <article className="md:col-span-6 rounded-lg bg-surface-container/60 backdrop-blur-md border border-lavender/20 p-gutter-lg flex flex-col justify-between">
                <div className="flex items-center justify-between gap-gutter-sm mb-gutter-md">
                  <h2 className="font-headline text-headline-md text-on-surface">
                    Personal Highlights
                  </h2>
                  <span className="font-mono text-mono-meta text-lavender">PILLARS</span>
                </div>

                <div className="grid grid-cols-2 gap-gutter-sm flex-1">
                  {highlights.map((hl, idx) => (
                    <div
                      key={hl.id}
                      className="rounded-md bg-surface/55 border border-outline-variant/70 p-gutter-sm flex flex-col justify-between"
                    >
                      <span
                        className={`material-symbols-outlined text-headline-md mb-gutter-xs ${
                          idx === 0 || idx === 3 ? 'text-lavender' : 'text-tertiary'
                        }`}
                        aria-hidden="true"
                      >
                        {hl.icon}
                      </span>
                      <div>
                        <h3 className="font-label text-label-lg text-on-surface">{hl.title}</h3>
                        <p className="font-body text-body-sm text-on-surface-variant">
                          {hl.subtitle}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            </div>

            {experiences.length > 0 && certifications.length > 0 && null}
          </div>
        </div>

        <div className="w-full max-w-[1220px] flex justify-end">
          <MiniLikhitha
            roleTag="GUIDE"
            gesture="explaining"
            messages={[
              'Welcome to my Personal Sanctuary! Click me for highlights.',
              "I'm studying AI & Data Science at Vishnu Institute of Technology, focusing on intelligent, human-centered systems.",
              'Outside code, I love reading, exploring emerging tech, and learning something new every week.',
            ]}
          />
        </div>
      </section>

      <UniverseDock active="about" />
    </main>
  );
}
