'use client';

import { useCallback, useMemo, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import type { ProjectPost } from '@/types';
import { ProjectModal } from './ProjectModal';
import { ProjectCard } from './ProjectCard';

export function ProjectListSkeleton() {
  return <div role="status" className="page-message">프로젝트를 불러오는 중입니다…</div>;
}

export function ProjectList({ posts }: { posts: ProjectPost[] }) {
  const [selectedProject, setSelectedProject] = useState<ProjectPost | null>(null);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const selectedTags = useMemo(() => searchParams.get('tags')?.split(',').filter(Boolean) ?? [], [searchParams]);
  const allTags = useMemo(() => Array.from(new Set(posts.flatMap((post) => post.tags))).sort((a, b) => a.localeCompare(b)), [posts]);

  const toggleTag = useCallback((tag: string) => {
    const next = selectedTags.includes(tag) ? selectedTags.filter((t) => t !== tag) : [...selectedTags, tag];
    const params = new URLSearchParams(searchParams.toString());
    if (next.length) params.set('tags', next.join(','));
    else params.delete('tags');
    router.replace(params.size ? `${pathname}?${params}` : pathname, { scroll: false });
  }, [selectedTags, searchParams, router, pathname]);

  const clearTags = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete('tags');
    router.replace(params.size ? `${pathname}?${params}` : pathname, { scroll: false });
  };

  const visible = useMemo(() => posts
    .filter((project) => !selectedTags.length || project.tags.some((tag) => selectedTags.includes(tag)))
    .sort((a, b) => a.priority - b.priority), [posts, selectedTags]);

  const displayOrder = useMemo(() => [...posts].sort((a, b) =>
    Number(b.featured) - Number(a.featured) || a.priority - b.priority
  ), [posts]);
  const featured = visible.filter((project) => project.featured);
  const others = visible.filter((project) => !project.featured);
  const renderGrid = (projects: ProjectPost[], offset: number, featuredGrid = false) => (
    <ul className={featuredGrid ? "project-grid project-grid-featured" : "project-grid project-grid-list"}>
      {projects.map((project, index) => <ProjectCard key={project.id} project={project} index={offset + index} layout={featuredGrid ? "featured" : "list"} onClick={() => setSelectedProject(project)} />)}
    </ul>
  );

  return (
    <>
      {allTags.length > 0 && (
        <div className="project-filter editorial-filter">
          <div className="filter-heading"><span>필터</span><span aria-live="polite">{visible.length}개 작업</span></div>
          <div className="project-tags" role="group" aria-label="프로젝트 기술 필터">
            <button type="button" className="small-button" aria-pressed={!selectedTags.length} onClick={clearTags}>전체</button>
            {allTags.map((tag) => <button type="button" className="small-button" aria-pressed={selectedTags.includes(tag)} key={tag} onClick={() => toggleTag(tag)}>{tag}</button>)}
          </div>
        </div>
      )}
      {featured.length > 0 && <><h2 className="project-subtitle editorial-section-heading" data-section="01">대표 사례</h2>{renderGrid(featured, 0, true)}</>}
      {visible.length === 0 && <p className="page-message">표시할 프로젝트가 없습니다.</p>}
      {others.length > 0 && <><h2 className="project-subtitle editorial-section-heading" data-section={featured.length ? "02" : "01"}>그 외 작업</h2>{renderGrid(others, featured.length)}</>}
      {selectedProject && <ProjectModal project={selectedProject} number={displayOrder.findIndex(({ id }) => id === selectedProject.id) + 1} onClose={() => setSelectedProject(null)} />}
    </>
  );
}
