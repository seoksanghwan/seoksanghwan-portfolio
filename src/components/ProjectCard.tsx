'use client';

import { useEffect, useRef, useState } from 'react';
import type { ProjectPost } from '@/types';
import { projectPresentation } from '@/lib/consts/project-presentation';

export function ProjectCard({ project, onClick, index }: {
  project: ProjectPost;
  onClick: () => void;
  index: number;
}) {
  const [brokenCover, setBrokenCover] = useState<string | null>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const presentation = projectPresentation(project.title);
  const cover = project.coverImage;
  const noCover = !cover || brokenCover === cover;
  const tags = project.tags.slice(0, 2);

  useEffect(() => {
    if (cover && imageRef.current?.complete && !imageRef.current.naturalWidth) setBrokenCover(cover);
  }, [cover]);

  return (
    <li className="project-card" onClick={onClick}>
      <h2>{project.title}</h2>
      <div className="project-cover">
        {!noCover ? (
          <img ref={imageRef} src={cover} alt="" loading={index > 2 ? 'lazy' : 'eager'}
            onError={() => setBrokenCover(cover)} width={480} height={270} />
        ) : (
          <span><strong>SCREENSHOT / {String(index + 1).padStart(2, '0')}</strong>{presentation?.note ?? '프로젝트 이미지'}</span>
        )}
      </div>
      <p className="project-description">{presentation?.summary || project.description}</p>
      {presentation && <p className="project-metric">{presentation.metric}</p>}
      <div className="project-card-bottom">
        <div className="project-tags" aria-label="기술 스택">
          {tags.map((tag) => <span className="project-tag" key={tag}>{tag}</span>)}
        </div>
        <button type="button" className="small-button" aria-label={`${project.title} 상세 보기`} onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}>상세 보기 ↗</button>
      </div>
    </li>
  );
}
