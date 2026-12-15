'use client';

import { useEffect, useRef, useState } from 'react';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { faCopy, faFilePdf } from '@fortawesome/free-regular-svg-icons';
import { contact } from '@/lib/consts/contact';
import { resumePdfPath } from '@/lib/consts/resume';
import styles from './ProfileHeader.module.css';

function ContactIcon({ icon }: { icon: typeof faGithub }) {
  const [width, height, , , data] = icon.icon;
  return (
    <svg className={styles.icon} width="14" height="14" viewBox={`0 0 ${width} ${height}`} fill="currentColor" aria-hidden="true" focusable="false">
      {(Array.isArray(data) ? data : [data]).map((path, index) => <path key={index} d={path} />)}
    </svg>
  );
}

export function ProfileHeader({ compact = false }: { compact?: boolean }) {
  const [feedback, setFeedback] = useState<'copied' | 'failed' | null>(null);
  const dismissTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (dismissTimer.current) clearTimeout(dismissTimer.current);
  }, []);

  async function copyEmail() {
    let result: 'copied' | 'failed';
    try {
      await navigator.clipboard.writeText(contact.email);
      result = 'copied';
    } catch {
      result = 'failed';
    }

    if (dismissTimer.current) clearTimeout(dismissTimer.current);
    setFeedback(result);
    if (result === 'copied') {
      dismissTimer.current = setTimeout(() => setFeedback(null), 2400);
    }
  }

  return (
    <div className="contact-links" role="group" aria-label="연락처 및 이력서">
      <a className="small-button resume-download" href={resumePdfPath} target="_blank" rel="noreferrer">
        <ContactIcon icon={faFilePdf} />
        이력서 (PDF)
      </a>
      {!compact && <>
      <a className="small-button" href={contact.github} target="_blank" rel="noreferrer">
        <ContactIcon icon={faGithub} />
        GitHub
      </a>
      <a className="small-button" href={contact.linkedin} target="_blank" rel="noreferrer">
        <ContactIcon icon={faLinkedin} />
        LinkedIn
      </a>
      </>}
      <button className={`small-button ${styles.copyButton}`} type="button" onClick={copyEmail}>
        <ContactIcon icon={faCopy} />
        이메일 복사
      </button>

      <div className={styles.feedback} role="status" aria-atomic="true">
        {feedback === 'copied' && <span className={styles.toast}>이메일 주소를 복사했어요.</span>}
        {feedback === 'failed' && (
          <span className={styles.toast}>
            자동으로 복사할 수 없어요. <span className={styles.address}>{contact.email}</span>
          </span>
        )}
      </div>
    </div>
  );
}
