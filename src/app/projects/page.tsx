import { ProjectVerseClient } from '@/components/ProjectVerseClient';
import { DEFAULT_PROJECTS } from '@/lib/default-data';

export default function ProjectsPage() {
  return <ProjectVerseClient projects={DEFAULT_PROJECTS} />;
}
