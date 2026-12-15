import Image from 'next/image';
import Link from 'next/link';
import { ServiceLogYear } from '@/components/common/ServiceLogYear';
import { getServiceLogYear } from '@/lib/consts/service-log';
import { AboutIntro, ProfileHeader } from '@/components/about';
import { FeaturedCases } from '@/components/about/FeaturedCases';
import { highlights } from '@/lib/consts/highlights';
import { careerMarkdown, currentCareerStart, skills } from '@/lib/consts/career';

const tenureLines = careerMarkdown.split('\n');
const currentDescription = tenureLines.find((line) => line.startsWith(`**${currentCareerStart}`))?.split('** · ')[1];
const timeline = [
  ['2019', '웹사이트 Next.js 전환'],
  ['2020–25', '글로벌 결제·구독 파이프라인'],
  ['2024', '트라이얼 CTA A/B 테스트'],
  ['2026', 'Marvelous Designer 웹사이트 전면 리뉴얼'],
] as const;

export default function AboutPage() {
  const logYear = getServiceLogYear();
  return (
    <div className="portfolio-page about-page">
      <h1 className="page-title editorial-heading" data-path="석상환 / Portfolio">About</h1>
      <section className="about-hero" aria-labelledby="about-name">
        <div className="about-hero-lead">
          <p className="service-log-label">SERVICE LOG <span><ServiceLogYear initialYear={logYear} range /></span></p>
          <p className="eyebrow">프론트엔드 개발자 · 경력 8년</p>
          <p className="about-lead"><span>결제·구독처럼 매출이 걸린 화면을</span>{' '}<span>5년 넘게 설계·운영해 온</span>{' '}<span>8년차 개발자입니다.</span></p>
          <ProfileHeader />
        </div>
        <div className="about-profile-panel">
          <h2 className="profile-name" id="about-name">석상환</h2>
          <AboutIntro part="lead" />
          {currentDescription && <div className="current-scope">
            <span className="case-role-label">현재 담당</span>
            <p>{currentDescription}</p>
          </div>}
        </div>
      </section>
      <section className="about-timeline" aria-labelledby="timeline-title">
        <div className="about-timeline-heading">
          <p className="service-log-label">THE SERVICE <span><ServiceLogYear initialYear={logYear} range /></span></p>
          <h2 id="timeline-title">프로젝트 타임라인</h2>
        </div>
        <ol>{timeline.map(([period, title], index) => (
          <li key={period} aria-current={index === timeline.length - 1 ? 'step' : undefined}>
            <span className="timeline-year">{period}</span><span>{title}</span>
          </li>
        ))}</ol>
      </section>
      <section className="page-section about-featured editorial-section" data-section="01">
        <FeaturedCases />
      </section>
      <section className="page-section" aria-labelledby="highlights">
        <h2 id="highlights" className="editorial-section-heading" data-section="02">핵심 성과</h2>
        <div className="highlight-grid">
          {highlights.map(({ metric, description }) => (
            <article className="highlight-card" key={metric}>
              <h3>{metric.split(/(\+?\d+(?:\.\d+)?%(?: → \d+(?:\.\d+)?%)?|\d+건)/).map((part, index) =>
                index % 2 ? <span className="highlight-number" key={index}>{part}</span> : part
              )}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="page-section about-full-intro">
        <h2 className="editorial-section-heading" data-section="03">소개 전문</h2>
        <AboutIntro part="body" />
      </section>
      <section className="page-section about-career-summary" aria-labelledby="about-career">
        <div className="section-heading">
          <h2 id="about-career" className="editorial-section-heading" data-section="04">하나의 서비스를 오래 책임진 경험</h2>
          <Link className="small-button" href="/career">전체 경력 ↗</Link>
        </div>
        <Link className="career-summary-card" href="/career" aria-label="클로버추얼패션 전체 경력 보기">
          <div className="company-mark-tile">
            <Image className="company-mark" src="/images/portfolio/clo.png" width={66} height={26} alt="" unoptimized />
          </div>
          <div className="career-summary-card-copy">
            <p className="career-period">{currentCareerStart} – 현재</p>
            <h3>클로버추얼패션 <span>CLO Virtual Fashion</span></h3>
            <p className="career-summary">프론트엔드 개발자 · Marvelous Designer</p>
            <ul className="project-tags" aria-label="담당 영역">
              <li className="project-tag">글로벌 웹사이트</li>
              <li className="project-tag">결제·구독</li>
              <li className="project-tag">사내 어드민</li>
              <li className="project-tag">통합 로그인</li>
            </ul>
          </div>
          <span className="career-summary-arrow" aria-hidden="true">↗</span>
        </Link>
      </section>
      <section className="page-section" aria-labelledby="skills">
        <h2 id="skills" className="editorial-section-heading" data-section="05">기술 스택</h2>
        <dl className="skill-table">
          {Object.entries(skills).map(([group, values]) => (
            <div key={group}><dt>{group}</dt><dd>{values.join(', ')}</dd></div>
          ))}
        </dl>
      </section>
      <footer className="portfolio-footer about-footer">
        <div className="footer-meta"><span>LET’S CONNECT</span>
        <p>석상환 · 프론트엔드 개발자</p></div>
        <ProfileHeader compact />
      </footer>
    </div>
  );
}
