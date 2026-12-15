'use client';

import { useEffect, useRef, useState } from 'react';
import type { ProjectPost } from '@/types';
import { projectPresentation } from '@/lib/consts/project-presentation';

export function ProjectCard({ project, onClick, index, layout = "featured" }: {
  project: ProjectPost;
  onClick: () => void;
  index: number;
  layout?: "featured" | "list";
}) {
  const [brokenCover, setBrokenCover] = useState<string | null>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const presentation = projectPresentation(project.title);
  const cover = project.coverImage;
  const mailchimpCover = project.id === '30d760e0-712e-8099-9f0b-d2e6060e8d44';
  const framed = /전면 리뉴얼|CLOVER/i.test(project.title);
  const noCover = !cover || brokenCover === cover;
  const suffix = project.title.match(/\s+(\(\d{4}(?:\.\d{2})?(?:\s*[~–—-]\s*(?:\d{4}(?:\.\d{2})?|현재))?\))$/);
  const tags = project.tags.slice(0, 2);

  useEffect(() => {
    if (cover && imageRef.current?.complete && !imageRef.current.naturalWidth) setBrokenCover(cover);
  }, [cover]);

  const cloverPeriod = !suffix && project.title === '사내 어드민 개발 · CLOVER 이관' && project.startDate
    ? `${project.startDate.slice(0, 7).replace('-', '.')} – ${project.endDate ? project.endDate.slice(0, 7).replace('-', '.') : '현재'}` : null;
  const title = <h2>{suffix ? <>{project.title.slice(0, suffix.index)}<span className="project-card-period">{suffix[0]}</span></> : <>{project.title}{cloverPeriod && <span className="project-card-period">{cloverPeriod}</span>}</>}</h2>;
  const image = !noCover && (
    <div className={mailchimpCover ? "project-cover project-cover-mailchimp" : framed ? "project-cover browser-cover" : "project-cover"}>
      <img ref={imageRef} src={cover} alt="" loading={index > 2 ? 'lazy' : 'eager'}
        onError={() => setBrokenCover(cover)} width={480} height={270} />
    </div>
  );
  const description = <p className="project-description">{presentation?.summary || project.description}</p>;
  const metric = presentation && <p className="project-metric">{presentation.metric}</p>;
  const tagList = (
    <div className="project-tags" aria-label="기술 스택">
      {tags.map((tag) => <span className="project-tag" key={tag}>{tag}</span>)}
    </div>
  );
  const action = (
    <button type="button" className={layout === 'list' ? "small-button project-work-action" : "small-button"}
      aria-label={`${project.title} 상세 보기`} onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}>상세 보기 ↗</button>
  );
  const baseClass = noCover ? "project-card project-card-text" : "project-card";

  if (layout === 'list') {
    return (
      <li className={`${baseClass} project-work-row`} onClick={onClick}>
        <div className="project-work-copy">{title}{description}{metric}{tagList}</div>
        {image}
        {action}
      </li>
    );
  }

  return (
    <li className={baseClass} onClick={onClick}>
      {title}
      {image}
      {description}
      {metric}
      <div className="project-card-bottom">{tagList}{action}</div>
    </li>
  );
}
