import { Suspense } from 'react';
import { getBlogPosts } from '@/lib/notion';
import { ProjectList, ProjectListSkeleton } from '@/components/ProjectList';

export const dynamic = 'force-dynamic';

export default function ProjectsPage() {
  return (
    <div className="portfolio-page">
      <h1 className="page-title">Projects</h1>
      <p className="page-caption">운영한 서비스에서 맡은 역할과 바꾼 내용을 정리했습니다.</p>
      <Suspense fallback={<ProjectListSkeleton />}>
        <ProjectsFromNotion />
      </Suspense>
    </div>
  );
}

async function ProjectsFromNotion() {
  const posts = await getBlogPosts();
  return <ProjectList posts={posts} />;
}
