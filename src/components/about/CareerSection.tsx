import Image from 'next/image';
import ReactMarkdown from 'react-markdown';
import type { Components } from 'react-markdown';
import { careerMarkdown, currentCareerStart, introMarkdown } from '@/lib/consts/career';
import { getDuration } from '@/lib/getDuration';

const marks = {
  clo: { name: '클로버추얼패션', width: 44, height: 24 },
  codeit: { name: '코드잇', width: 24, height: 24 },
  neuralbc: { name: '뉴럴비씨', width: 26, height: 26 },
  ipartners: { name: 'IPARTNERS', width: 73, height: 18 },
  joinsm: { name: '(주)조인스엠', ext: 'jpg', width: 58, height: 23 },
} as const;

function Mark({ brand }: { brand: keyof typeof marks }) {
  const { width, height } = marks[brand];
  return <Image className="company-mark" src={`/images/portfolio/${brand}.${brand === 'joinsm' ? 'jpg' : 'png'}`} alt="" width={width} height={height} style={{ width, height }} />;
}

export const AboutIntro = () => (
  <div className="about-copy">
    <ReactMarkdown skipHtml>{introMarkdown.replace(/^\*\*결제·구독처럼[^\n]+\*\*\n\n/m, '')}</ReactMarkdown>
  </div>
);

const careerComponents: Components = {
  h4: ({ children }) => <h3>{children}</h3>,
  li: ({ children, node }) => {
    const first = node?.children.find((child) => child.type === 'element' && child.tagName === 'strong');
    const label = first?.type === 'element' && first.children[0]?.type === 'text' ? first.children[0].value : '';
    const brand = (['ipartners', 'joinsm'] as const).find((key) => marks[key].name === label);
    return brand ? <li className="career-logo-line"><Mark brand={brand} /><span>{children}</span></li> : <li>{children}</li>;
  },
};

export function CareerSection() {
  const tenure = getDuration(currentCareerStart, null, true);
  const companies = careerMarkdown.replace('{tenure}', tenure).split(/^### /m).filter(Boolean);

  return (
    <div className="career-stack">
      {companies.map((section) => {
        const end = section.indexOf('\n');
        const heading = section.slice(0, end);
        const brand = (['clo', 'codeit', 'neuralbc'] as const).find((key) => heading.startsWith(marks[key].name));
        return (
          <article className="career-card" key={heading}>
            <h2>{brand && <Mark brand={brand} />}{heading}</h2>
            <div className="career-copy"><ReactMarkdown skipHtml components={careerComponents}>{section.slice(end + 1).trim()}</ReactMarkdown></div>
          </article>
        );
      })}
    </div>
  );
}
