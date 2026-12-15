import { contact } from '@/lib/consts/contact';
import { resumeDownloadPath } from '@/lib/consts/resume';

export function ProfileHeader() {
  return (
    <div className="contact-links" aria-label="연락처 및 이력서">
      <a className="small-button resume-download" href={resumeDownloadPath} download>
        <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12m-4-4 4 4 4-4M5 16v4h14v-4"/></svg>
        이력서 다운로드
      </a>
      <a className="small-button" href={contact.github} target="_blank" rel="noreferrer">GitHub ↗</a>
      <a className="small-button" href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
      <a className="small-button" href={`mailto:${contact.email}`}>이메일</a>
    </div>
  );
}
