import { EducationArchiveClient } from '@/components/EducationArchiveClient';
import { DEFAULT_EDUCATION } from '@/lib/default-data';

export default function EducationPage() {
  return <EducationArchiveClient items={DEFAULT_EDUCATION} />;
}
