import { prisma, isDatabaseConfigured } from './prisma';
import {
  DEFAULT_ACHIEVEMENTS,
  DEFAULT_CERTIFICATIONS,
  DEFAULT_EDUCATION,
  DEFAULT_EXPERIENCES,
  DEFAULT_HIGHLIGHTS,
  DEFAULT_INTERESTS,
  DEFAULT_PROFILE,
  DEFAULT_PROJECTS,
  DEFAULT_SKILLS,
  type AchievementData,
  type CertificationData,
  type EducationData,
  type ExperienceData,
  type HighlightData,
  type InterestData,
  type ProjectData,
  type SiteProfileData,
  type SkillData,
} from './default-data';

export async function getPublicProfile(): Promise<SiteProfileData> {
  if (!isDatabaseConfigured()) return DEFAULT_PROFILE;
  try {
    const profile = await prisma.siteProfile.findUnique({ where: { id: 'default' } });
    return profile ?? DEFAULT_PROFILE;
  } catch {
    return DEFAULT_PROFILE;
  }
}

export async function getPublicInterests(): Promise<InterestData[]> {
  if (!isDatabaseConfigured()) return DEFAULT_INTERESTS;
  try {
    const rows = await prisma.interest.findMany({
      where: { published: true },
      orderBy: { sortOrder: 'asc' },
    });
    return rows.length > 0 ? rows : DEFAULT_INTERESTS;
  } catch {
    return DEFAULT_INTERESTS;
  }
}

export async function getPublicHighlights(): Promise<HighlightData[]> {
  if (!isDatabaseConfigured()) return DEFAULT_HIGHLIGHTS;
  try {
    const rows = await prisma.highlight.findMany({
      where: { published: true },
      orderBy: { sortOrder: 'asc' },
    });
    return rows.length > 0 ? rows : DEFAULT_HIGHLIGHTS;
  } catch {
    return DEFAULT_HIGHLIGHTS;
  }
}

export async function getPublicProjects(): Promise<ProjectData[]> {
  if (!isDatabaseConfigured()) return DEFAULT_PROJECTS;
  try {
    const rows = await prisma.project.findMany({
      where: { published: true },
      orderBy: { sortOrder: 'asc' },
    });
    return rows.length > 0 ? rows : DEFAULT_PROJECTS;
  } catch {
    return DEFAULT_PROJECTS;
  }
}

export async function getPublicSkills(): Promise<SkillData[]> {
  if (!isDatabaseConfigured()) return DEFAULT_SKILLS;
  try {
    const rows = await prisma.skill.findMany({
      where: { published: true },
      orderBy: { sortOrder: 'asc' },
    });
    return rows.length > 0 ? rows : DEFAULT_SKILLS;
  } catch {
    return DEFAULT_SKILLS;
  }
}

export async function getPublicEducation(): Promise<EducationData[]> {
  if (!isDatabaseConfigured()) return DEFAULT_EDUCATION;
  try {
    const rows = await prisma.education.findMany({
      where: { published: true },
      orderBy: { sortOrder: 'asc' },
    });
    return rows.length > 0 ? rows : DEFAULT_EDUCATION;
  } catch {
    return DEFAULT_EDUCATION;
  }
}

export async function getPublicAchievements(): Promise<AchievementData[]> {
  if (!isDatabaseConfigured()) return DEFAULT_ACHIEVEMENTS;
  try {
    const rows = await prisma.achievement.findMany({
      where: { published: true },
      orderBy: { sortOrder: 'asc' },
    });
    return rows.length > 0 ? rows : DEFAULT_ACHIEVEMENTS;
  } catch {
    return DEFAULT_ACHIEVEMENTS;
  }
}

export async function getPublicCertifications(): Promise<CertificationData[]> {
  if (!isDatabaseConfigured()) return DEFAULT_CERTIFICATIONS;
  try {
    return await prisma.certification.findMany({
      where: { published: true },
      orderBy: { sortOrder: 'asc' },
    });
  } catch {
    return DEFAULT_CERTIFICATIONS;
  }
}

export async function getPublicExperiences(): Promise<ExperienceData[]> {
  if (!isDatabaseConfigured()) return DEFAULT_EXPERIENCES;
  try {
    return await prisma.experience.findMany({
      where: { published: true },
      orderBy: { sortOrder: 'asc' },
    });
  } catch {
    return DEFAULT_EXPERIENCES;
  }
}
