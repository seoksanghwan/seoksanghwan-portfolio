'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { contact } from '@/lib/consts/contact';
import { ThemeControl } from './ThemeControl';

const pages = [
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/career', label: '경력' },
];

export function Navigation() {
  const pathname = usePathname();
  return (
    <header className="site-sidebar">
      <div className="site-profile-row">
        <Link href="/about" className="site-profile">
          <Image src="/images/portfolio/github.jpg" alt="" width={39} height={39} priority />
          <span><strong>석상환</strong><small>프론트엔드 개발자</small></span>
        </Link>
        <div className="mobile-theme"><ThemeControl /></div>
      </div>
      <nav aria-label="메인 메뉴" className="site-navigation">
        <div className="nav-caption">Portfolio</div>
        {pages.map(({ href, label }) => (
          <Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined}>{label}</Link>
        ))}
      </nav>
      <div className="site-links">
        <div className="nav-caption">Links</div>
        <a href={contact.github} target="_blank" rel="noreferrer">GitHub ↗</a>
        <a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
        <ThemeControl />
      </div>
    </header>
  );
}
