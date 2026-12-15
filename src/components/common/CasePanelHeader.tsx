export function CasePanelHeader({ number, period, onClose }: { number: number; period?: string; onClose: () => void }) {
  return (
    <div className="case-panel-toolbar">
      <div className="case-panel-toolbar-meta">
        <span className="drawer-kicker">CASE STUDY / {String(number).padStart(2, '0')}</span>
        {period && <span className="case-panel-period">{period}</span>}
      </div>
      <button type="button" className="case-panel-close" aria-label="닫기" onClick={onClose}>
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <path d="m6 6 12 12M18 6 6 18" />
        </svg>
      </button>
    </div>
  );
}
