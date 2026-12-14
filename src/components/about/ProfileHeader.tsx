import { contact } from '@/lib/consts/contact';

export function ProfileHeader() {
  return (
    <div className="contact-links" aria-label="연락처">
      <a className="small-button" href={contact.github} target="_blank" rel="noreferrer">GitHub ↗</a>
      <a className="small-button" href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
      <a className="small-button" href={`mailto:${contact.email}`}>이메일</a>
    </div>
  );
}
