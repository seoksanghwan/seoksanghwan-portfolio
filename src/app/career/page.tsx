import { ProfileHeader } from '@/components/about/ProfileHeader';
import { CareerSection } from '@/components/about/CareerSection';
import { educationAndEtc } from '@/lib/consts/education';

export const revalidate = 3600;

export default function CareerPage() {
  return (
    <div className="portfolio-page">
      <h1 className="page-title editorial-heading" data-path="석상환 / Portfolio">경력</h1>
      <section aria-label="경력 목록">
        <h2 className="editorial-section-heading career-index-heading" data-section="01">경력</h2>
        <CareerSection />
      </section>
      <section className="page-section" aria-labelledby="education">
        <h2 id="education" className="editorial-section-heading" data-section="02">학력 및 교육</h2>
        <div className="career-card education-card">
          {educationAndEtc.map((item) => <p key={item}>{item}</p>)}
        </div>
      </section>
      <footer className="portfolio-footer about-footer">
        <div className="footer-meta"><span>LET’S CONNECT</span><p>석상환 · 프론트엔드 개발자</p></div>
        <ProfileHeader compact />
      </footer>
    </div>
  );
}
