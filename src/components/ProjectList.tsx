'use client';

import { useCallback, useMemo, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import type { ProjectPost } from '@/types';
import { projectPresentation } from '@/lib/consts/project-presentation';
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
  const [isFilterOpen, setIsFilterOpen] = useState(() => selectedTags.length > 0);

  const toggleTag = useCallback((tag: string) => {
    const next = selectedTags.includes(tag) ? selectedTags.filter((t) => t !== tag) : [...selectedTags, tag];
    const params = new URLSearchParams(searchParams.toString());
    if (next.length) params.set('tags', next.join(','));
    else params.delete('tags');
    router.replace(params.size ? `${pathname}?${params}` : pathname, { scroll: false });
  }, [selectedTags, searchParams, router, pathname]);

  const visible = useMemo(() => posts
    .filter((project) => !selectedTags.length || project.tags.some((tag) => selectedTags.includes(tag)))
    .sort((a, b) => (projectPresentation(a.title)?.order ?? 999) - (projectPresentation(b.title)?.order ?? 999)
      || Number(b.featured) - Number(a.featured) || a.priority - b.priority), [posts, selectedTags]);

  const featured = visible.slice(0, 6);
  const others = visible.slice(6);
  const renderGrid = (projects: ProjectPost[], offset: number) => (
    <ul className="project-grid">
      {projects.map((project, index) => <ProjectCard key={project.id} project={project} index={offset + index} onClick={() => setSelectedProject(project)} />)}
    </ul>
  );

  return (
    <>
      {allTags.length > 0 && (
        <div className="project-filter">
          <button type="button" className="small-button" onClick={() => setIsFilterOpen((value) => !value)} aria-expanded={isFilterOpen} aria-controls="project-tags">
            필터{selectedTags.length ? ` (${selectedTags.length})` : ''} ▾
          </button>
          {isFilterOpen && <div id="project-tags" className="project-tags">
            {allTags.map((tag) => <button type="button" className="small-button" aria-pressed={selectedTags.includes(tag)} key={tag} onClick={() => toggleTag(tag)}>{tag}</button>)}
          </div>}
        </div>
      )}
      {featured.length ? renderGrid(featured, 0) : <p className="page-message">표시할 프로젝트가 없습니다.</p>}
      {others.length > 0 && <><h2 className="project-subtitle">그 외 작업</h2>{renderGrid(others, 6)}</>}
      {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </>
  );
}
