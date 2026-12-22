'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import type { SessionUser } from '@/lib/auth';
import type {
  AchievementData,
  CertificationData,
  EducationData,
  ExperienceData,
  ProjectData,
  SiteProfileData,
  SkillData,
} from '@/lib/default-data';

interface MediaItem {
  id: string;
  filename: string;
  url: string;
  mimeType: string;
  sizeBytes: number;
  kind: string;
}

interface MessageItem {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  read: boolean;
  createdAt: string;
}

interface AdminOverview {
  profile: SiteProfileData | null;
  projects: ProjectData[];
  skills: SkillData[];
  education: EducationData[];
  achievements: AchievementData[];
  certifications: CertificationData[];
  experiences: ExperienceData[];
  media: MediaItem[];
  messages: MessageItem[];
}

type AdminTab =
  | 'profile'
  | 'projects'
  | 'skills'
  | 'education'
  | 'achievements'
  | 'certifications'
  | 'experiences'
  | 'media'
  | 'inbox';

export function AdminDashboardClient({
  initialUser,
  googleClientId,
}: {
  initialUser: SessionUser | null;
  googleClientId: string;
}) {
  const [user, setUser] = useState<SessionUser | null>(initialUser);
  const [tab, setTab] = useState<AdminTab>('profile');
  const [data, setData] = useState<AdminOverview | null>(null);
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const gsiBtnRef = useRef<HTMLDivElement | null>(null);

  // Form states for quick creation/editing
  const [projTitle, setProjTitle] = useState('');
  const [projSlug, setProjSlug] = useState('');
  const [projStatus, setProjStatus] = useState('CONCEPT & PROTOTYPE');
  const [projOverview, setProjOverview] = useState('');
  const [projTech, setProjTech] = useState('Python, Data Visualization');
  const [projRepo, setProjRepo] = useState('');
  const [projDemo, setProjDemo] = useState('');

  const [skillTitle, setSkillTitle] = useState('');
  const [skillSlug, setSkillSlug] = useState('');
  const [skillCat, setSkillCat] = useState<'languages' | 'web' | 'ai' | 'tools'>('ai');
  const [skillDesc, setSkillDesc] = useState('');

  const [achTitle, setAchTitle] = useState('');
  const [achSlug, setAchSlug] = useState('');
  const [achCat, setAchCat] = useState<'competitions' | 'volunteering' | 'programs'>('competitions');
  const [achOrg, setAchOrg] = useState('');
  const [achYear, setAchYear] = useState('2026');
  const [achRole, setAchRole] = useState('Participant');
  const [achDesc, setAchDesc] = useState('');

  const [certTitle, setCertTitle] = useState('');
  const [certIssuer, setCertIssuer] = useState('');
  const [certDate, setCertDate] = useState('2026');
  const [certUrl, setCertUrl] = useState('');

  const [expTitle, setExpTitle] = useState('');
  const [expOrg, setExpOrg] = useState('');
  const [expType, setExpType] = useState('Internship');
  const [expDuration, setExpDuration] = useState('');
  const [expDesc, setExpDesc] = useState('');

  const [profileForm, setProfileForm] = useState<SiteProfileData | null>(null);

  async function loadOverview() {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/admin/overview');
      const json = await res.json();
      if (!res.ok) {
        setErrorMsg(json.error || 'Failed to load admin data.');
      } else {
        setData(json);
        if (json.profile) setProfileForm(json.profile);
      }
    } catch {
      setErrorMsg('Network error loading admin data.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (user?.role === 'ADMIN') {
      loadOverview();
    }
  }, [user]);

  useEffect(() => {
    if (user || !googleClientId) return;
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = () => {
      const g = (window as unknown as {
        google?: {
          accounts: {
            id: {
              initialize: (opts: {
                client_id: string;
                callback: (resp: { credential?: string }) => void;
              }) => void;
              renderButton: (el: HTMLElement, opts: Record<string, string>) => void;
            };
          };
        };
      }).google;
      if (!g || !gsiBtnRef.current) return;
      g.accounts.id.initialize({
        client_id: googleClientId,
        callback: async (response) => {
          if (!response.credential) return;
          setErrorMsg(null);
          const res = await fetch('/api/auth/google', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ credential: response.credential }),
          });
          const json = await res.json();
          if (!res.ok) {
            setErrorMsg(json.error || 'Google sign-in failed.');
          } else {
            setUser(json.user);
          }
        },
      });
      g.accounts.id.renderButton(gsiBtnRef.current, {
        theme: 'filled_black',
        size: 'large',
        shape: 'pill',
        text: 'signin_with',
      });
    };
    document.body.appendChild(script);
    return () => {
      script.remove();
    };
  }, [user, googleClientId]);

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    setUser(null);
    setData(null);
  }

  async function saveProfile(e: FormEvent) {
    e.preventDefault();
    if (!profileForm) return;
    setStatusMsg(null);
    setErrorMsg(null);
    const res = await fetch('/api/admin/profile', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(profileForm),
    });
    const json = await res.json();
    if (!res.ok) {
      setErrorMsg(json.error || 'Failed to save profile.');
    } else {
      setStatusMsg('Profile & Contact information saved to PostgreSQL.');
      loadOverview();
    }
  }

  async function togglePublish(resource: string, id: string, current: boolean) {
    setErrorMsg(null);
    const res = await fetch(`/api/admin/${resource}/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ published: !current }),
    });
    if (res.ok) {
      setStatusMsg(`Updated publish status.`);
      loadOverview();
    } else {
      const json = await res.json().catch(() => ({}));
      setErrorMsg(json.error || 'Update failed.');
    }
  }

  async function deleteItem(resource: string, id: string) {
    setErrorMsg(null);
    const res = await fetch(`/api/admin/${resource}/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setStatusMsg('Item deleted.');
      loadOverview();
    } else {
      const json = await res.json().catch(() => ({}));
      setErrorMsg(json.error || 'Delete failed.');
    }
  }

  async function createProject(e: FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    const res = await fetch('/api/admin/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        slug: projSlug.trim() || projTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        code: `PROJECT TERMINAL // ${(data?.projects.length ?? 0) + 1}`,
        envLabel: 'CUSTOM ORBITAL MODULE',
        status: projStatus,
        title: projTitle,
        shortLabel: projTitle.slice(0, 22),
        overview: projOverview,
        objectives: ['Explore and validate project architecture.'],
        contribution: 'Design and implementation.',
        technologies: projTech.split(',').map((s) => s.trim()).filter(Boolean),
        imageUrl: '/images/projects/eunoia.png',
        repoUrl: projRepo.trim() || null,
        demoUrl: projDemo.trim() || null,
        published: true,
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      setErrorMsg(json.error || 'Failed to add project.');
    } else {
      setProjTitle('');
      setProjSlug('');
      setProjOverview('');
      setStatusMsg('Project added to ProjectVerse.');
      loadOverview();
    }
  }

  async function createSkill(e: FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    const catLabels: Record<string, string> = {
      languages: 'PROGRAMMING LANGUAGES',
      web: 'WEB DEVELOPMENT',
      ai: 'AI & DATA SCIENCE',
      tools: 'TOOLS & PLATFORMS',
    };
    const res = await fetch('/api/admin/skills', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        slug: skillSlug.trim() || skillTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        title: skillTitle,
        category: skillCat,
        catLabel: catLabels[skillCat],
        description: skillDesc,
        icon: 'code',
        links: ['python'],
        deptLinks: ['python'],
        published: true,
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      setErrorMsg(json.error || 'Failed to add skill.');
    } else {
      setSkillTitle('');
      setSkillSlug('');
      setSkillDesc('');
      setStatusMsg('Skill added to Skill Lab.');
      loadOverview();
    }
  }

  async function createAchievement(e: FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    const catLabels: Record<string, string> = {
      competitions: 'COMPETITIONS & HACKATHONS',
      volunteering: 'VOLUNTEERING & COMMUNITY',
      programs: 'GOOGLE PROGRAMS & RECOGNITION',
    };
    const res = await fetch('/api/admin/achievements', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        slug: achSlug.trim() || achTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        category: achCat,
        catLabel: catLabels[achCat],
        title: achTitle,
        org: achOrg,
        year: achYear,
        role: achRole,
        description: achDesc,
        contribution: 'Active participation and contribution.',
        proofNote: 'Certificate / proof image will be added when available.',
        published: true,
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      setErrorMsg(json.error || 'Failed to add achievement.');
    } else {
      setAchTitle('');
      setAchSlug('');
      setAchOrg('');
      setAchDesc('');
      setStatusMsg('Achievement added to Vault.');
      loadOverview();
    }
  }

  async function createCertification(e: FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    const res = await fetch('/api/admin/certifications', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: certTitle,
        issuer: certIssuer,
        issueDate: certDate,
        credentialUrl: certUrl.trim() || null,
        published: true,
      }),
    });
    const json = await res.json();
    if (!res.ok) setErrorMsg(json.error || 'Failed to add certification.');
    else {
      setCertTitle('');
      setCertIssuer('');
      setCertUrl('');
      setStatusMsg('Certification added.');
      loadOverview();
    }
  }

  async function createExperience(e: FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    const res = await fetch('/api/admin/experiences', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: expTitle,
        organization: expOrg,
        roleType: expType,
        duration: expDuration,
        description: expDesc,
        published: true,
      }),
    });
    const json = await res.json();
    if (!res.ok) setErrorMsg(json.error || 'Failed to add experience.');
    else {
      setExpTitle('');
      setExpOrg('');
      setExpDuration('');
      setExpDesc('');
      setStatusMsg('Experience added.');
      loadOverview();
    }
  }

  async function handleFileUpload(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    setErrorMsg(null);
    const res = await fetch('/api/admin/media', { method: 'POST', body: formData });
    const json = await res.json();
    if (!res.ok) setErrorMsg(json.error || 'Upload failed.');
    else {
      form.reset();
      setStatusMsg(`Uploaded ${json.item.filename} (${json.item.url})`);
      loadOverview();
    }
  }

  // Unauthenticated view
  if (!user) {
    return (
      <main className="min-h-screen bg-surface text-on-surface flex flex-col items-center justify-center p-gutter-lg">
        <div className="w-full max-w-md rounded-xl bg-surface-container/80 backdrop-blur-md border border-lavender/30 p-gutter-xl shadow-[0_16px_48px_rgba(8,8,23,0.75)] flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <span className="font-hud text-hud-sm uppercase text-lavender">ADMIN COMMAND</span>
            <Link href="/" className="font-mono text-mono-meta text-tertiary hover:underline">
              ← Return to Universe
            </Link>
          </div>
          <h1 className="font-display text-headline-lg text-on-surface">
            LIKHITHA<span className="text-lavender">.OS</span> Auth
          </h1>
          <p className="font-body text-body-sm text-on-surface-variant">
            Sign in with Google to access the portfolio content management console. Only the two
            authorized administrator accounts receive ADMIN permissions.
          </p>

          {googleClientId ? (
            <div className="flex flex-col items-center gap-gutter-sm py-gutter-sm">
              <div ref={gsiBtnRef} />
            </div>
          ) : (
            <div className="rounded-lg bg-surface/80 border border-amber-300/40 p-gutter-md text-body-sm text-amber-200">
              <p className="font-label mb-1">Google OAuth Client ID not configured</p>
              <p className="font-mono text-mono-meta text-on-surface-variant">
                Set GOOGLE_CLIENT_ID and NEXT_PUBLIC_GOOGLE_CLIENT_ID in your environment variables
                to enable Google Sign-In.
              </p>
            </div>
          )}

          {errorMsg && (
            <p className="font-body text-body-sm text-amber-300" role="alert">
              {errorMsg}
            </p>
          )}
        </div>
      </main>
    );
  }

  // Authenticated VIEWER (Non-Admin) -> 403 UI
  if (user.role !== 'ADMIN') {
    return (
      <main className="min-h-screen bg-surface text-on-surface flex flex-col items-center justify-center p-gutter-lg">
        <div className="w-full max-w-md rounded-xl bg-surface-container/80 backdrop-blur-md border border-amber-300/40 p-gutter-xl shadow-[0_16px_48px_rgba(8,8,23,0.75)] flex flex-col gap-gutter-md">
          <span className="font-hud text-hud-sm uppercase text-amber-300">HTTP 403 // VIEWER ONLY</span>
          <h1 className="font-display text-headline-lg text-on-surface">Access Restricted</h1>
          <p className="font-body text-body-sm text-on-surface-variant">
            Signed in as <span className="text-on-surface font-mono">{user.email}</span> (VIEWER).
            Administrative permissions are restricted to the portfolio owner’s two authorized Google
            accounts.
          </p>
          <div className="flex items-center gap-gutter-sm pt-gutter-sm">
            <Link
              href="/"
              className="px-gutter-md py-gutter-xs rounded-full bg-primary/40 border border-lavender/40 text-lavender hover:text-on-surface font-label text-label-lg"
            >
              Return to Universe
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="px-gutter-md py-gutter-xs rounded-full bg-surface-container-high border border-outline-variant text-on-surface-variant hover:text-on-surface font-label text-label-lg cursor-pointer"
            >
              Sign Out
            </button>
          </div>
        </div>
      </main>
    );
  }

  const TABS: { key: AdminTab; label: string }[] = [
    { key: 'profile', label: 'Profile & Contact' },
    { key: 'projects', label: 'Projects' },
    { key: 'skills', label: 'Skills' },
    { key: 'education', label: 'Education' },
    { key: 'achievements', label: 'Achievements' },
    { key: 'certifications', label: 'Certifications' },
    { key: 'experiences', label: 'Experience' },
    { key: 'media', label: 'Media & Resume' },
    { key: 'inbox', label: 'Cosmic Inbox' },
  ];

  return (
    <main className="min-h-screen bg-surface text-on-surface p-gutter-md md:p-gutter-xl">
      <div className="max-w-[1320px] mx-auto flex flex-col gap-gutter-lg">
        {/* Top Bar */}
        <header className="flex flex-wrap items-center justify-between gap-gutter-md rounded-xl bg-surface-container/75 border border-lavender/25 px-gutter-lg py-gutter-md">
          <div className="flex items-center gap-gutter-md">
            <Link href="/" className="font-display text-headline-lg text-on-surface">
              LIKHITHA<span className="text-lavender">.OS</span>
            </Link>
            <span className="px-gutter-sm py-0.5 rounded-full bg-secondary/25 border border-secondary/50 font-mono text-mono-meta text-lavender">
              ADMIN CONSOLE
            </span>
          </div>
          <div className="flex items-center gap-gutter-sm">
            <span className="font-mono text-mono-meta text-tertiary hidden sm:inline">
              {user.email}
            </span>
            <Link
              href="/"
              className="px-gutter-md py-gutter-xs rounded-full bg-surface-container-high border border-outline-variant text-on-surface-variant hover:text-on-surface font-label text-label-lg"
            >
              View Public Universe
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="px-gutter-md py-gutter-xs rounded-full bg-primary/40 border border-lavender/40 text-lavender hover:text-on-surface font-label text-label-lg cursor-pointer"
            >
              Sign Out
            </button>
          </div>
        </header>

        {/* Tab Strip */}
        <nav aria-label="Admin Sections" className="flex flex-wrap gap-gutter-xs">
          {TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(t.key)}
              className={
                tab === t.key
                  ? 'px-gutter-md py-gutter-xs rounded-full bg-secondary/30 border border-lavender/70 text-on-surface font-label text-label-lg cursor-pointer'
                  : 'px-gutter-md py-gutter-xs rounded-full bg-surface-container/60 border border-outline-variant text-on-surface-variant hover:text-on-surface font-label text-label-lg cursor-pointer'
              }
            >
              {t.label}
            </button>
          ))}
        </nav>

        {statusMsg && (
          <div className="rounded-lg bg-tertiary/15 border border-tertiary/45 px-gutter-md py-gutter-sm font-body text-body-sm text-tertiary">
            {statusMsg}
          </div>
        )}
        {errorMsg && (
          <div className="rounded-lg bg-amber-500/15 border border-amber-300/45 px-gutter-md py-gutter-sm font-body text-body-sm text-amber-200">
            {errorMsg}
          </div>
        )}

        {loading && <p className="font-mono text-mono-meta text-lavender">Loading database...</p>}

        {/* PROFILE & CONTACT TAB */}
        {tab === 'profile' && profileForm && (
          <form
            onSubmit={saveProfile}
            className="rounded-xl bg-surface-container/65 border border-lavender/25 p-gutter-lg grid grid-cols-1 md:grid-cols-2 gap-gutter-md"
          >
            <label className="flex flex-col gap-1">
              <span className="font-hud text-hud-sm text-lavender">NAME</span>
              <input
                value={profileForm.name}
                onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                className="rounded-lg bg-surface/80 border border-outline-variant px-3 py-2 text-body-sm"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-hud text-hud-sm text-lavender">ROLE</span>
              <input
                value={profileForm.role}
                onChange={(e) => setProfileForm({ ...profileForm, role: e.target.value })}
                className="rounded-lg bg-surface/80 border border-outline-variant px-3 py-2 text-body-sm"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-hud text-hud-sm text-lavender">INSTITUTION</span>
              <input
                value={profileForm.institution}
                onChange={(e) => setProfileForm({ ...profileForm, institution: e.target.value })}
                className="rounded-lg bg-surface/80 border border-outline-variant px-3 py-2 text-body-sm"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-hud text-hud-sm text-lavender">PORTRAIT URL</span>
              <input
                value={profileForm.portraitUrl}
                onChange={(e) => setProfileForm({ ...profileForm, portraitUrl: e.target.value })}
                className="rounded-lg bg-surface/80 border border-outline-variant px-3 py-2 text-body-sm"
              />
            </label>
            <label className="flex flex-col gap-1 md:col-span-2">
              <span className="font-hud text-hud-sm text-lavender">STORY LEAD</span>
              <textarea
                rows={3}
                value={profileForm.storyLead}
                onChange={(e) => setProfileForm({ ...profileForm, storyLead: e.target.value })}
                className="rounded-lg bg-surface/80 border border-outline-variant px-3 py-2 text-body-sm"
              />
            </label>
            <label className="flex flex-col gap-1 md:col-span-2">
              <span className="font-hud text-hud-sm text-lavender">STORY BODY</span>
              <textarea
                rows={2}
                value={profileForm.storyBody}
                onChange={(e) => setProfileForm({ ...profileForm, storyBody: e.target.value })}
                className="rounded-lg bg-surface/80 border border-outline-variant px-3 py-2 text-body-sm"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-hud text-hud-sm text-lavender">CONTACT EMAIL</span>
              <input
                value={profileForm.email}
                onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                className="rounded-lg bg-surface/80 border border-outline-variant px-3 py-2 text-body-sm"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-hud text-hud-sm text-lavender">LINKEDIN URL</span>
              <input
                value={profileForm.linkedinUrl}
                onChange={(e) => setProfileForm({ ...profileForm, linkedinUrl: e.target.value })}
                className="rounded-lg bg-surface/80 border border-outline-variant px-3 py-2 text-body-sm"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-hud text-hud-sm text-lavender">GITHUB URL</span>
              <input
                value={profileForm.githubUrl}
                onChange={(e) => setProfileForm({ ...profileForm, githubUrl: e.target.value })}
                className="rounded-lg bg-surface/80 border border-outline-variant px-3 py-2 text-body-sm"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-hud text-hud-sm text-lavender">RESUME URL</span>
              <input
                value={profileForm.resumeUrl ?? ''}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, resumeUrl: e.target.value || null })
                }
                placeholder="/uploads/resume.pdf"
                className="rounded-lg bg-surface/80 border border-outline-variant px-3 py-2 text-body-sm"
              />
            </label>
            <div className="md:col-span-2 flex justify-end">
              <button
                type="submit"
                className="px-gutter-lg py-gutter-sm rounded-full bg-primary text-on-primary border border-secondary/60 font-label text-label-lg cursor-pointer"
              >
                Save Profile &amp; Contact
              </button>
            </div>
          </form>
        )}

        {/* PROJECTS TAB */}
        {tab === 'projects' && data && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md">
            <form
              onSubmit={createProject}
              className="lg:col-span-4 rounded-xl bg-surface-container/65 border border-lavender/25 p-gutter-lg flex flex-col gap-gutter-sm"
            >
              <h2 className="font-headline text-headline-md">Add Project</h2>
              <input required placeholder="Title" value={projTitle} onChange={(e) => setProjTitle(e.target.value)} className="rounded-lg bg-surface/80 border border-outline-variant px-3 py-2 text-body-sm" />
              <input placeholder="Slug (optional)" value={projSlug} onChange={(e) => setProjSlug(e.target.value)} className="rounded-lg bg-surface/80 border border-outline-variant px-3 py-2 text-body-sm" />
              <input placeholder="Status" value={projStatus} onChange={(e) => setProjStatus(e.target.value)} className="rounded-lg bg-surface/80 border border-outline-variant px-3 py-2 text-body-sm" />
              <textarea required rows={3} placeholder="Overview" value={projOverview} onChange={(e) => setProjOverview(e.target.value)} className="rounded-lg bg-surface/80 border border-outline-variant px-3 py-2 text-body-sm" />
              <input placeholder="Technologies (comma separated)" value={projTech} onChange={(e) => setProjTech(e.target.value)} className="rounded-lg bg-surface/80 border border-outline-variant px-3 py-2 text-body-sm" />
              <input placeholder="Repo URL (optional)" value={projRepo} onChange={(e) => setProjRepo(e.target.value)} className="rounded-lg bg-surface/80 border border-outline-variant px-3 py-2 text-body-sm" />
              <input placeholder="Demo URL (optional)" value={projDemo} onChange={(e) => setProjDemo(e.target.value)} className="rounded-lg bg-surface/80 border border-outline-variant px-3 py-2 text-body-sm" />
              <button type="submit" className="px-gutter-md py-gutter-xs rounded-full bg-primary text-on-primary border border-secondary/60 cursor-pointer">
                Add Project
              </button>
            </form>
            <div className="lg:col-span-8 flex flex-col gap-gutter-sm">
              {data.projects.map((p) => (
                <div key={p.id} className="rounded-lg bg-surface-container/65 border border-outline-variant p-gutter-md flex flex-wrap items-center justify-between gap-gutter-sm">
                  <div>
                    <p className="font-label text-label-lg text-on-surface">{p.title}</p>
                    <p className="font-mono text-mono-meta text-on-surface-variant">{p.status}</p>
                  </div>
                  <div className="flex items-center gap-gutter-xs">
                    <button type="button" onClick={() => togglePublish('projects', p.id, p.published)} className="px-3 py-1 rounded-full border border-lavender/40 text-mono-meta font-mono cursor-pointer">
                      {p.published ? 'Published' : 'Draft'}
                    </button>
                    <button type="button" onClick={() => deleteItem('projects', p.id)} className="px-3 py-1 rounded-full border border-amber-300/40 text-amber-200 text-mono-meta font-mono cursor-pointer">
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SKILLS TAB */}
        {tab === 'skills' && data && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md">
            <form onSubmit={createSkill} className="lg:col-span-4 rounded-xl bg-surface-container/65 border border-lavender/25 p-gutter-lg flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-md">Add Skill</h2>
              <input required placeholder="Skill Title" value={skillTitle} onChange={(e) => setSkillTitle(e.target.value)} className="rounded-lg bg-surface/80 border border-outline-variant px-3 py-2 text-body-sm" />
              <input placeholder="Slug (optional)" value={skillSlug} onChange={(e) => setSkillSlug(e.target.value)} className="rounded-lg bg-surface/80 border border-outline-variant px-3 py-2 text-body-sm" />
              <select value={skillCat} onChange={(e) => setSkillCat(e.target.value as typeof skillCat)} className="rounded-lg bg-surface/80 border border-outline-variant px-3 py-2 text-body-sm">
                <option value="languages">Programming Languages</option>
                <option value="web">Web Development</option>
                <option value="ai">AI &amp; Data Science</option>
                <option value="tools">Tools &amp; Platforms</option>
              </select>
              <textarea required rows={3} placeholder="Description" value={skillDesc} onChange={(e) => setSkillDesc(e.target.value)} className="rounded-lg bg-surface/80 border border-outline-variant px-3 py-2 text-body-sm" />
              <button type="submit" className="px-gutter-md py-gutter-xs rounded-full bg-primary text-on-primary border border-secondary/60 cursor-pointer">
                Add Skill
              </button>
            </form>
            <div className="lg:col-span-8 flex flex-col gap-gutter-sm">
              {data.skills.map((s) => (
                <div key={s.id} className="rounded-lg bg-surface-container/65 border border-outline-variant p-gutter-md flex flex-wrap items-center justify-between gap-gutter-sm">
                  <div>
                    <p className="font-label text-label-lg text-on-surface">{s.title}</p>
                    <p className="font-mono text-mono-meta text-tertiary">{s.catLabel}</p>
                  </div>
                  <div className="flex items-center gap-gutter-xs">
                    <button type="button" onClick={() => togglePublish('skills', s.id, s.published)} className="px-3 py-1 rounded-full border border-lavender/40 text-mono-meta font-mono cursor-pointer">
                      {s.published ? 'Published' : 'Draft'}
                    </button>
                    <button type="button" onClick={() => deleteItem('skills', s.id)} className="px-3 py-1 rounded-full border border-amber-300/40 text-amber-200 text-mono-meta font-mono cursor-pointer">
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* EDUCATION TAB */}
        {tab === 'education' && data && (
          <div className="flex flex-col gap-gutter-sm">
            {data.education.map((edu) => (
              <div key={edu.id} className="rounded-lg bg-surface-container/65 border border-outline-variant p-gutter-md flex flex-wrap items-center justify-between gap-gutter-sm">
                <div>
                  <p className="font-label text-label-lg text-on-surface">{edu.title}</p>
                  <p className="font-mono text-mono-meta text-lavender">{edu.category} · {edu.status}</p>
                </div>
                <div className="flex items-center gap-gutter-xs">
                  <button type="button" onClick={() => togglePublish('education', edu.id, edu.published)} className="px-3 py-1 rounded-full border border-lavender/40 text-mono-meta font-mono cursor-pointer">
                    {edu.published ? 'Published' : 'Draft'}
                  </button>
                  <button type="button" onClick={() => deleteItem('education', edu.id)} className="px-3 py-1 rounded-full border border-amber-300/40 text-amber-200 text-mono-meta font-mono cursor-pointer">
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ACHIEVEMENTS TAB */}
        {tab === 'achievements' && data && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md">
            <form onSubmit={createAchievement} className="lg:col-span-4 rounded-xl bg-surface-container/65 border border-lavender/25 p-gutter-lg flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-md">Add Achievement</h2>
              <input required placeholder="Title" value={achTitle} onChange={(e) => setAchTitle(e.target.value)} className="rounded-lg bg-surface/80 border border-outline-variant px-3 py-2 text-body-sm" />
              <input placeholder="Slug (optional)" value={achSlug} onChange={(e) => setAchSlug(e.target.value)} className="rounded-lg bg-surface/80 border border-outline-variant px-3 py-2 text-body-sm" />
              <select value={achCat} onChange={(e) => setAchCat(e.target.value as typeof achCat)} className="rounded-lg bg-surface/80 border border-outline-variant px-3 py-2 text-body-sm">
                <option value="competitions">Competitions &amp; Hackathons</option>
                <option value="volunteering">Volunteering &amp; Community</option>
                <option value="programs">Google Programs &amp; Recognition</option>
              </select>
              <input required placeholder="Organization" value={achOrg} onChange={(e) => setAchOrg(e.target.value)} className="rounded-lg bg-surface/80 border border-outline-variant px-3 py-2 text-body-sm" />
              <input required placeholder="Year" value={achYear} onChange={(e) => setAchYear(e.target.value)} className="rounded-lg bg-surface/80 border border-outline-variant px-3 py-2 text-body-sm" />
              <input required placeholder="Role / Recognition" value={achRole} onChange={(e) => setAchRole(e.target.value)} className="rounded-lg bg-surface/80 border border-outline-variant px-3 py-2 text-body-sm" />
              <textarea required rows={3} placeholder="Description" value={achDesc} onChange={(e) => setAchDesc(e.target.value)} className="rounded-lg bg-surface/80 border border-outline-variant px-3 py-2 text-body-sm" />
              <button type="submit" className="px-gutter-md py-gutter-xs rounded-full bg-primary text-on-primary border border-secondary/60 cursor-pointer">
                Add Achievement
              </button>
            </form>
            <div className="lg:col-span-8 flex flex-col gap-gutter-sm">
              {data.achievements.map((a) => (
                <div key={a.id} className="rounded-lg bg-surface-container/65 border border-outline-variant p-gutter-md flex flex-wrap items-center justify-between gap-gutter-sm">
                  <div>
                    <p className="font-label text-label-lg text-on-surface">{a.title}</p>
                    <p className="font-mono text-mono-meta text-amber-200">{a.org} · {a.year}</p>
                  </div>
                  <div className="flex items-center gap-gutter-xs">
                    <button type="button" onClick={() => togglePublish('achievements', a.id, a.published)} className="px-3 py-1 rounded-full border border-lavender/40 text-mono-meta font-mono cursor-pointer">
                      {a.published ? 'Published' : 'Draft'}
                    </button>
                    <button type="button" onClick={() => deleteItem('achievements', a.id)} className="px-3 py-1 rounded-full border border-amber-300/40 text-amber-200 text-mono-meta font-mono cursor-pointer">
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CERTIFICATIONS TAB */}
        {tab === 'certifications' && data && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md">
            <form onSubmit={createCertification} className="lg:col-span-4 rounded-xl bg-surface-container/65 border border-lavender/25 p-gutter-lg flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-md">Add Certification</h2>
              <input required placeholder="Title" value={certTitle} onChange={(e) => setCertTitle(e.target.value)} className="rounded-lg bg-surface/80 border border-outline-variant px-3 py-2 text-body-sm" />
              <input required placeholder="Issuer" value={certIssuer} onChange={(e) => setCertIssuer(e.target.value)} className="rounded-lg bg-surface/80 border border-outline-variant px-3 py-2 text-body-sm" />
              <input required placeholder="Issue Date" value={certDate} onChange={(e) => setCertDate(e.target.value)} className="rounded-lg bg-surface/80 border border-outline-variant px-3 py-2 text-body-sm" />
              <input placeholder="Credential URL (optional)" value={certUrl} onChange={(e) => setCertUrl(e.target.value)} className="rounded-lg bg-surface/80 border border-outline-variant px-3 py-2 text-body-sm" />
              <button type="submit" className="px-gutter-md py-gutter-xs rounded-full bg-primary text-on-primary border border-secondary/60 cursor-pointer">
                Add Certification
              </button>
            </form>
            <div className="lg:col-span-8 flex flex-col gap-gutter-sm">
              {data.certifications.map((c) => (
                <div key={c.id} className="rounded-lg bg-surface-container/65 border border-outline-variant p-gutter-md flex flex-wrap items-center justify-between gap-gutter-sm">
                  <div>
                    <p className="font-label text-label-lg text-on-surface">{c.title}</p>
                    <p className="font-mono text-mono-meta text-tertiary">{c.issuer} · {c.issueDate}</p>
                  </div>
                  <div className="flex items-center gap-gutter-xs">
                    <button type="button" onClick={() => togglePublish('certifications', c.id, c.published)} className="px-3 py-1 rounded-full border border-lavender/40 text-mono-meta font-mono cursor-pointer">
                      {c.published ? 'Published' : 'Draft'}
                    </button>
                    <button type="button" onClick={() => deleteItem('certifications', c.id)} className="px-3 py-1 rounded-full border border-amber-300/40 text-amber-200 text-mono-meta font-mono cursor-pointer">
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* EXPERIENCES TAB */}
        {tab === 'experiences' && data && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md">
            <form onSubmit={createExperience} className="lg:col-span-4 rounded-xl bg-surface-container/65 border border-lavender/25 p-gutter-lg flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-md">Add Experience</h2>
              <input required placeholder="Role Title" value={expTitle} onChange={(e) => setExpTitle(e.target.value)} className="rounded-lg bg-surface/80 border border-outline-variant px-3 py-2 text-body-sm" />
              <input required placeholder="Organization" value={expOrg} onChange={(e) => setExpOrg(e.target.value)} className="rounded-lg bg-surface/80 border border-outline-variant px-3 py-2 text-body-sm" />
              <input required placeholder="Role Type (Internship / Volunteering)" value={expType} onChange={(e) => setExpType(e.target.value)} className="rounded-lg bg-surface/80 border border-outline-variant px-3 py-2 text-body-sm" />
              <input required placeholder="Duration" value={expDuration} onChange={(e) => setExpDuration(e.target.value)} className="rounded-lg bg-surface/80 border border-outline-variant px-3 py-2 text-body-sm" />
              <textarea required rows={3} placeholder="Description" value={expDesc} onChange={(e) => setExpDesc(e.target.value)} className="rounded-lg bg-surface/80 border border-outline-variant px-3 py-2 text-body-sm" />
              <button type="submit" className="px-gutter-md py-gutter-xs rounded-full bg-primary text-on-primary border border-secondary/60 cursor-pointer">
                Add Experience
              </button>
            </form>
            <div className="lg:col-span-8 flex flex-col gap-gutter-sm">
              {data.experiences.map((ex) => (
                <div key={ex.id} className="rounded-lg bg-surface-container/65 border border-outline-variant p-gutter-md flex flex-wrap items-center justify-between gap-gutter-sm">
                  <div>
                    <p className="font-label text-label-lg text-on-surface">{ex.title}</p>
                    <p className="font-mono text-mono-meta text-lavender">{ex.organization} · {ex.duration}</p>
                  </div>
                  <div className="flex items-center gap-gutter-xs">
                    <button type="button" onClick={() => togglePublish('experiences', ex.id, ex.published)} className="px-3 py-1 rounded-full border border-lavender/40 text-mono-meta font-mono cursor-pointer">
                      {ex.published ? 'Published' : 'Draft'}
                    </button>
                    <button type="button" onClick={() => deleteItem('experiences', ex.id)} className="px-3 py-1 rounded-full border border-amber-300/40 text-amber-200 text-mono-meta font-mono cursor-pointer">
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* MEDIA & RESUME TAB */}
        {tab === 'media' && data && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md">
            <form onSubmit={handleFileUpload} className="lg:col-span-4 rounded-xl bg-surface-container/65 border border-lavender/25 p-gutter-lg flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-md">Upload Image or Resume</h2>
              <select name="kind" className="rounded-lg bg-surface/80 border border-outline-variant px-3 py-2 text-body-sm">
                <option value="image">Image (PNG / JPEG / WEBP)</option>
                <option value="resume">Resume (PDF)</option>
                <option value="certificate">Certificate (PNG / JPEG / PDF)</option>
              </select>
              <input name="file" type="file" required accept=".png,.jpg,.jpeg,.webp,.pdf" className="text-body-sm text-on-surface-variant" />
              <button type="submit" className="px-gutter-md py-gutter-xs rounded-full bg-primary text-on-primary border border-secondary/60 cursor-pointer">
                Upload Asset
              </button>
            </form>
            <div className="lg:col-span-8 flex flex-col gap-gutter-sm">
              {data.media.map((m) => (
                <div key={m.id} className="rounded-lg bg-surface-container/65 border border-outline-variant p-gutter-md flex flex-wrap items-center justify-between gap-gutter-sm">
                  <div>
                    <p className="font-label text-label-lg text-on-surface">{m.filename}</p>
                    <p className="font-mono text-mono-meta text-tertiary">{m.url}</p>
                  </div>
                  <button type="button" onClick={() => deleteItem('media', m.id)} className="px-3 py-1 rounded-full border border-amber-300/40 text-amber-200 text-mono-meta font-mono cursor-pointer">
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* INBOX TAB */}
        {tab === 'inbox' && data && (
          <div className="flex flex-col gap-gutter-sm">
            {data.messages.length === 0 ? (
              <p className="font-body text-body-md text-on-surface-variant">
                No messages in the Cosmic Inbox yet.
              </p>
            ) : (
              data.messages.map((msg) => (
                <div key={msg.id} className="rounded-lg bg-surface-container/65 border border-outline-variant p-gutter-md flex flex-col gap-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-label text-label-lg text-on-surface">{msg.subject}</span>
                    <span className="font-mono text-mono-meta text-tertiary">
                      {msg.name} ({msg.email})
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-on-surface-variant">{msg.message}</p>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </main>
  );
}
