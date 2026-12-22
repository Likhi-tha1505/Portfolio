import { describe, expect, it } from 'vitest';
import {
  normalizeEmail,
  resolveUserRole,
  signSessionToken,
  verifySessionToken,
} from '@/lib/auth';
import {
  DEFAULT_ACHIEVEMENTS,
  DEFAULT_EDUCATION,
  DEFAULT_PROJECTS,
  DEFAULT_SKILLS,
} from '@/lib/default-data';
import { contactSchema } from '@/lib/validators';

describe('Two-Admin RBAC & Session Security', () => {
  it('grants ADMIN to both authorized emails regardless of case or whitespace', () => {
    expect(resolveUserRole('  SaiLikhithaDonkina.1505@gmail.com ', true)).toBe('ADMIN');
    expect(resolveUserRole('DONKINASAILIKHITHA.1505@GMAIL.COM', true)).toBe('ADMIN');
  });

  it('denies ADMIN if email is not verified', () => {
    expect(resolveUserRole('sailikhithadonkina.1505@gmail.com', false)).toBe('VIEWER');
  });

  it('grants VIEWER to all other authenticated users', () => {
    expect(resolveUserRole('visitor@example.com', true)).toBe('VIEWER');
    expect(normalizeEmail('  User@Domain.COM ')).toBe('user@domain.com');
  });

  it('signs and verifies session JWTs accurately', async () => {
    const token = await signSessionToken({
      email: 'sailikhithadonkina.1505@gmail.com',
      name: 'Sai Likhitha',
      role: 'ADMIN',
    });
    const decoded = await verifySessionToken(token);
    expect(decoded).not.toBeNull();
    expect(decoded?.email).toBe('sailikhithadonkina.1505@gmail.com');
    expect(decoded?.role).toBe('ADMIN');
  });
});

describe('Portfolio Content Accuracy', () => {
  it('represents EUNOIA accurately without claiming OpenAI API completion', () => {
    const eunoia = DEFAULT_PROJECTS.find((p) => p.slug === 'eunoia');
    expect(eunoia).toBeDefined();
    expect(eunoia?.technologies).toContain('localStorage');
    expect(eunoia?.overview.toLowerCase()).not.toContain('openai');
  });

  it('represents E-Commerce Reviews as EDA and US Traffic without hotspot claims', () => {
    const ecom = DEFAULT_PROJECTS.find((p) => p.slug === 'ecommerce');
    const traffic = DEFAULT_PROJECTS.find((p) => p.slug === 'traffic');
    expect(ecom?.status).toContain('EXPLORATORY DATA ANALYSIS');
    expect(traffic?.overview.toLowerCase()).not.toContain('hotspot');
  });

  it('includes all 8 genuine achievements and all 3 education timeline stages', () => {
    expect(DEFAULT_ACHIEVEMENTS).toHaveLength(8);
    const failathon = DEFAULT_ACHIEVEMENTS.find((a) => a.slug === 'failathon');
    expect(failathon?.role).toContain('3rd place among 90 teams');

    const timeline = DEFAULT_EDUCATION.filter((e) => e.isTimeline).map((e) => e.slug);
    expect(timeline).toEqual(expect.arrayContaining(['school', 'intermediate', 'undergrad']));
  });

  it('includes Python, Java, SQL across Skill Lab', () => {
    const slugs = DEFAULT_SKILLS.map((s) => s.slug);
    expect(slugs).toEqual(expect.arrayContaining(['python', 'java', 'sql']));
  });
});

describe('API Validators', () => {
  it('validates contact form input', () => {
    expect(
      contactSchema.safeParse({
        name: 'Alex',
        email: 'alex@example.com',
        subject: 'Hello',
        message: 'Great universe!',
      }).success
    ).toBe(true);

    expect(
      contactSchema.safeParse({
        name: 'Alex',
        email: 'not-an-email',
        subject: 'Hello',
        message: 'Hi',
      }).success
    ).toBe(false);
  });
});
