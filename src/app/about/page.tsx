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
  return (
    <div className="portfolio-page about-page">
      <h1 className="page-title editorial-heading" data-path="석상환 / Portfolio">About</h1>
      <section className="about-hero" aria-labelledby="about-name">
        <div className="about-hero-lead">
          <p className="service-log-label">SERVICE LOG <span>2019–2026</span></p>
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
          <p className="service-log-label">THE SERVICE <span>2019–2026</span></p>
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
      <section className="page-section" aria-labelledby="skills">
        <h2 id="skills" className="editorial-section-heading" data-section="04">기술 스택</h2>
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
