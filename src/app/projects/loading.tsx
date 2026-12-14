import { ProjectListSkeleton } from '@/components/ProjectList';

export default function ProjectsLoading() {
  return <div className="portfolio-page"><h1 className="page-title">Projects</h1><ProjectListSkeleton /></div>;
}
