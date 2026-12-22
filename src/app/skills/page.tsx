import { SkillLabClient } from '@/components/SkillLabClient';
import { DEFAULT_SKILLS } from '@/lib/default-data';

export default function SkillsPage() {
  return <SkillLabClient skills={DEFAULT_SKILLS} />;
}
