'use client';

import { useEffect, useState } from 'react';
import type { ProjectPost } from '@/types';
import { Modal } from '@/components/common/Modal';
import { projectPresentation } from '@/lib/consts/project-presentation';
import { MarkdownContent } from './MarkdownContent';

type Detail = { status: 'loading' } | { status: 'ok'; markdown: string } | { status: 'error' };

export function ProjectModal({ project, onClose }: { project: ProjectPost; onClose: () => void }) {
  const presentation = projectPresentation(project.title);
  const summary = presentation?.summary || project.description;
  const [detail, setDetail] = useState<Detail>({ status: 'loading' });
  const [brokenCover, setBrokenCover] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/project-md?${new URLSearchParams({ id: project.id })}`, { cache: 'no-store', signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error('Project detail unavailable');
        const data = await response.json();
        setDetail({ status: 'ok', markdown: typeof data.content === 'string' ? data.content : '' });
      })
      .catch(() => {
        if (!controller.signal.aborted) setDetail({ status: 'error' });
      });
    return () => controller.abort();
  }, [project.id, attempt]);

  return (
    <Modal onClose={onClose} labelId="project-modal-title" className="project-dialog editorial-drawer">
      <div className="project-dialog-toolbar">
        <p className="project-date"><span className="drawer-kicker">CASE STUDY</span>{[project.startDate, project.endDate].filter(Boolean).join(' – ') || 'Projects'}</p>
        <button className="small-button" type="button" onClick={onClose}>닫기</button>
      </div>
      <div className="project-dialog-content">
        <h2 id="project-modal-title">{project.title}</h2>
        {project.tags.length > 0 && <div className="project-tags">{project.tags.map((tag) => <span className="project-tag" key={tag}>{tag}</span>)}</div>}
        {summary && <p className="project-dialog-lead">{summary}</p>}
        {presentation && <p className="project-dialog-result"><span>대표 성과</span><strong>{presentation.metric}</strong></p>}
        {project.coverImage && !brokenCover && <img className="detail-cover" alt="" src={project.coverImage} onError={() => setBrokenCover(true)} />}
        {(project.url || project.youtube) && <div className="contact-links">
          {project.url && <a className="small-button" href={project.url} target="_blank" rel="noreferrer">사이트 방문 ↗</a>}
          {project.youtube && <a className="small-button" href={project.youtube} target="_blank" rel="noreferrer">영상 보기 ↗</a>}
        </div>}
        {detail.status === 'loading' && <p className="page-message" role="status">상세 내용을 불러오는 중입니다…</p>}
        {detail.status === 'ok' && (detail.markdown ? <MarkdownContent content={detail.markdown} /> : <p className="page-message">등록된 상세 내용이 없습니다.</p>)}
        {detail.status === 'error' && <div className="page-message"><p role="alert">상세 내용을 불러오지 못했습니다.</p><button className="small-button" type="button" onClick={() => { setDetail({ status: 'loading' }); setAttempt((value) => value + 1); }}>다시 시도</button></div>}
      </div>
    </Modal>
  );
}
