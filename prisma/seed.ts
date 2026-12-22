import { PrismaClient } from '@prisma/client';
import {
  DEFAULT_ACHIEVEMENTS,
  DEFAULT_EDUCATION,
  DEFAULT_HIGHLIGHTS,
  DEFAULT_INTERESTS,
  DEFAULT_PROFILE,
  DEFAULT_PROJECTS,
  DEFAULT_SKILLS,
} from '../src/lib/default-data';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding LIKHITHA.OS PostgreSQL database...');

  await prisma.siteProfile.upsert({
    where: { id: DEFAULT_PROFILE.id },
    update: {},
    create: DEFAULT_PROFILE,
  });

  for (const item of DEFAULT_INTERESTS) {
    await prisma.interest.upsert({
      where: { id: item.id },
      update: {},
      create: item,
    });
  }

  for (const item of DEFAULT_HIGHLIGHTS) {
    await prisma.highlight.upsert({
      where: { id: item.id },
      update: {},
      create: item,
    });
  }

  for (const proj of DEFAULT_PROJECTS) {
    await prisma.project.upsert({
      where: { slug: proj.slug },
      update: {},
      create: proj,
    });
  }

  for (const skill of DEFAULT_SKILLS) {
    await prisma.skill.upsert({
      where: { slug: skill.slug },
      update: {},
      create: skill,
    });
  }

  for (const edu of DEFAULT_EDUCATION) {
    await prisma.education.upsert({
      where: { slug: edu.slug },
      update: {},
      create: edu,
    });
  }

  for (const ach of DEFAULT_ACHIEVEMENTS) {
    await prisma.achievement.upsert({
      where: { slug: ach.slug },
      update: {},
      create: ach,
    });
  }

  console.log('Seed completed successfully.');
}

main()
  .catch((e) => {
    console.error('Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
