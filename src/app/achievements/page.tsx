import { AchievementVaultClient } from '@/components/AchievementVaultClient';
import { DEFAULT_ACHIEVEMENTS } from '@/lib/default-data';

export default function AchievementsPage() {
  return <AchievementVaultClient achievements={DEFAULT_ACHIEVEMENTS} />;
}
