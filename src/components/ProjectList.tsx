'use client';

import { useCallback, useMemo, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import type { ProjectPost } from '@/types';
import { ProjectModal } from './ProjectModal';
import { ProjectCard } from './ProjectCard';

const projectParam = 'project';
const projectHistoryKey = 'portfolioProject';
const saemnoteId = '438760e0-712e-8162-91dc-f4178ec740dc';

function projectSlug(id: string): string {
  return id === saemnoteId ? 'saemnote' : id;
}

export function ProjectListSkeleton() {
  return <div role="status" className="page-message">프로젝트를 불러오는 중입니다…</div>;
}

export function ProjectList({ posts }: { posts: ProjectPost[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const token = searchParams.get(projectParam);
  // Only listed, server-supplied project IDs may open the panel.
  const selectedProject = token
    ? posts.find((project) => projectSlug(project.id) === token || project.id === token) ?? null
    : null;
  const routeId = selectedProject?.id ?? null;
  const [panel, setPanel] = useState({ routeId, project: selectedProject, serial: 0 });
  if (panel.routeId !== routeId) {
    // Keep the departing content mounted for the drawer's exit animation.
    setPanel({
      routeId,
      project: selectedProject ?? panel.project,
      serial: selectedProject ? panel.serial + 1 : panel.serial,
    });
  }

  function openProject(project: ProjectPost) {
    const url = new URL(window.location.href);
    const slug = projectSlug(project.id);
    if (url.searchParams.get(projectParam) === slug) return;
    url.searchParams.set(projectParam, slug);
    window.history.pushState({ [projectHistoryKey]: project.id }, '', url);
  }

  function finishProject(project: ProjectPost, serial: number) {
    setPanel((state) => state.serial === serial ? { ...state, project: null } : state);
    const url = new URL(window.location.href);
    const current = url.searchParams.get(projectParam);
    if (current !== projectSlug(project.id) && current !== project.id) return;

    if (window.history.state?.[projectHistoryKey] === project.id) {
      // This entry was opened from our own list, so Back restores that list.
      window.history.back();
    } else {
      // An original/shared URL may have an unrelated previous document.
      url.searchParams.delete(projectParam);
      window.history.replaceState(null, '', url);
    }
  }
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
      {projects.map((project, index) => <ProjectCard key={project.id} project={project} index={offset + index} layout={featuredGrid ? "featured" : "list"} onClick={() => openProject(project)} />)}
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
      {panel.project && <ProjectModal key={panel.serial} project={panel.project}
        number={displayOrder.findIndex(({ id }) => id === panel.project?.id) + 1}
        closeRequested={!selectedProject}
        onClose={() => { if (panel.project) finishProject(panel.project, panel.serial); }} />}
    </>
  );
}
