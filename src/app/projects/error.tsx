'use client';

export default function ProjectsError({ reset }: { reset: () => void }) {
  return (
    <div className="portfolio-page">
      <h1 className="page-title">Projects</h1>
      <p className="page-message">프로젝트 목록을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.</p>
      <button type="button" className="small-button" onClick={reset}>다시 시도</button>
    </div>
  );
}
