'use client';

import { ServiceLogYear } from '@/components/common/ServiceLogYear';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { resumePdfPath } from '@/lib/consts/resume';
import { contact } from '@/lib/consts/contact';

const pages = [
  { href: '/about', label: 'About', hint: '소개', icon: 'M3 5h18v14H3z M7 9h4v5H7z M14 9h4 M14 13h4' },
  { href: '/projects', label: 'Projects', hint: '프로젝트', icon: 'M3 7h18v13H3z M8 7V4h8v3 M3 12h18' },
  { href: '/career', label: '경력', hint: 'Career', icon: 'M7 3v18 M7 7h12 M7 12h9 M7 17h12' },
];

export function Navigation({ logYear }: { logYear: number }) {
  const pathname = usePathname();
  return (
    <header className="site-sidebar">
      <div className="site-profile-row">
        <Link href="/about" className="site-profile">
          <Image src="/images/portfolio/github.jpg" alt="" width={39} height={39} priority />
          <span><strong>석상환</strong><small>프론트엔드 개발자</small></span>
        </Link>
      </div>
      <div className="service-log-label sidebar-log">SERVICE LOG <span><ServiceLogYear initialYear={logYear} range /></span></div>
      <nav aria-label="메인 메뉴" className="site-navigation">
        <div className="nav-caption">INDEX <span aria-hidden="true">/ 03</span></div>
        {pages.map(({ href, label, hint, icon }) => (
          <Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icon} /></svg>
            <span>{label}</span><small aria-hidden="true">{hint}</small>
          </Link>
        ))}
      </nav>
      <div className="site-links">
        <div className="nav-caption">LINKS <span aria-hidden="true">/ 03</span></div>
        <a href={contact.github} target="_blank" rel="noreferrer">GitHub ↗</a>
        <a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
        <a href={resumePdfPath} target="_blank" rel="noreferrer">이력서 (PDF) ↗</a>
      </div>
      <div className="sidebar-signature"><span>석상환</span><small>Service log / <ServiceLogYear initialYear={logYear} /></small></div>
    </header>
  );
}
