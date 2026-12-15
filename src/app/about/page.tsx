import { AboutIntro, ProfileHeader } from '@/components/about';
import { FeaturedCases } from '@/components/about/FeaturedCases';
import { highlights } from '@/lib/consts/highlights';
import { skills } from '@/lib/consts/career';

export default function AboutPage() {
  return (
    <div className="portfolio-page about-page">
      <h1 className="page-title">About</h1>
      <section className="about-hero" aria-labelledby="about-name">
        <div className="about-hero-lead">
          <p className="eyebrow">프론트엔드 개발자 · 경력 8년</p>
          <p className="about-lead">결제·구독처럼 매출이 걸린 화면을<br className="hidden max-[599px]:inline" /> 5년 넘게<br className="desktop-break" /> 설계·운영해 온<br className="hidden max-[599px]:inline" /> <span className="whitespace-nowrap">8년차 개발자입니다.</span></p>
          <ProfileHeader />
        </div>
        <div className="about-profile-panel">
          <h2 className="profile-name" id="about-name">석상환</h2>
          <AboutIntro />
        </div>
      </section>
      <section className="page-section about-featured">
        <FeaturedCases />
      </section>
      <section className="page-section" aria-labelledby="highlights">
        <h2 id="highlights">핵심 성과</h2>
        <div className="highlight-grid">
          {highlights.map(({ metric, description }) => (
            <article className="highlight-card" key={metric}><h3>{metric}</h3><p>{description}</p></article>
          ))}
        </div>
      </section>
      <section className="page-section" aria-labelledby="skills">
        <h2 id="skills">기술 스택</h2>
        <dl className="skill-table">
          {Object.entries(skills).map(([group, values]) => (
            <div key={group}><dt>{group}</dt><dd>{values.join(', ')}</dd></div>
          ))}
        </dl>
      </section>
      <footer className="portfolio-footer">석상환 · 프론트엔드 개발자</footer>
    </div>
  );
}
