import { CareerSection } from '@/components/about/CareerSection';
import { educationAndEtc } from '@/lib/consts/education';

export const revalidate = 3600;

export default function CareerPage() {
  return (
    <div className="portfolio-page">
      <h1 className="page-title">경력</h1>
      <CareerSection />
      <section className="page-section" aria-labelledby="education">
        <h2 id="education">학력 및 교육</h2>
        <div className="career-card education-card">
          {educationAndEtc.map((item) => <p key={item}>{item}</p>)}
        </div>
      </section>
      <footer className="portfolio-footer">석상환 · 프론트엔드 개발자</footer>
    </div>
  );
}
