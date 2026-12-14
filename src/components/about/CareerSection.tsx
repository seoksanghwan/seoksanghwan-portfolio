import Image from 'next/image';
import ReactMarkdown from 'react-markdown';
import type { Components } from 'react-markdown';
import { careerMarkdown, currentCareerStart, introMarkdown } from '@/lib/consts/career';
import { getDuration } from '@/lib/getDuration';

const brands = {
  clo: { name: '클로버추얼패션', image: 'clo.png', width: 66, height: 26 },
  codeit: { name: '코드잇', image: 'codeit.png', width: 38, height: 38 },
  neuralbc: { name: '뉴럴비씨', image: 'neuralbc.png', width: 38, height: 38 },
  ipartners: { name: 'IPARTNERS', image: 'ipartners.png', width: 66, height: 18 },
  joinsm: { name: '(주)조인스엠', image: 'joinsm.jpg', width: 62, height: 30 },
} as const;

type Brand = keyof typeof brands;
type Employment = { name: string; role?: string; period?: string; summary: string; details?: string; brand?: Brand };

function Mark({ brand }: { brand: Brand }) {
  const { image, width, height } = brands[brand];
  return (
    <div className="company-mark-tile">
      <Image className="company-mark" src={`/images/portfolio/${image}`} alt="" width={width} height={height} />
    </div>
  );
}

export const AboutIntro = () => (
  <div className="about-copy">
    <ReactMarkdown skipHtml>{introMarkdown.replace(/^\*\*결제·구독처럼[^\n]+\*\*\n\n/m, '')}</ReactMarkdown>
  </div>
);

const careerComponents: Components = { h4: ({ children }) => <h3>{children}</h3> };

function getEmployments(): Employment[] {
  const tenure = getDuration(currentCareerStart, null, true);
  return careerMarkdown.replace('{tenure}', tenure).split(/^### /m).filter(Boolean).flatMap<Employment>((entry) => {
    const [heading, ...blocks] = entry.trim().split('\n\n');
    if (heading.startsWith('이전 경력')) {
      return blocks.flatMap((block) => block.split('\n')).filter(Boolean).map((line) => {
        const match = line.match(/^- \*\*(.+?)\*\* \((.+?)\) · (.+)$/);
        if (!match) return { name: heading, summary: line };
        const [, name, period, summary] = match;
        const brand = (['ipartners', 'joinsm'] as const).find((key) => name === brands[key].name);
        return { name, role: '웹 퍼블리셔', period, summary, brand };
      });
    }
    const [name, role] = heading.split(' — ');
    const [metadata = '', ...details] = blocks;
    const meta = metadata.match(/^\*\*(.+?)\*\* · (.+)$/);
    const brand = (['clo', 'codeit', 'neuralbc'] as const).find((key) => name.startsWith(brands[key].name));
    return [{ name, role, period: meta?.[1], summary: meta?.[2] ?? metadata, details: details.join('\n\n'), brand }];
  });
}

export function CareerSection() {
  return (
    <ol className="career-timeline">
      {getEmployments().map((item) => (
        <li className="career-timeline-item" key={item.name}>
          {item.brand && <Mark brand={item.brand} />}
          <article className="career-entry">
            {item.period && <p className="career-period">{item.period}</p>}
            <h2>{item.name}{item.role && <span>{item.role}</span>}</h2>
            <p className="career-summary">{item.summary}</p>
            {item.details && <div className="career-copy">
              <ReactMarkdown skipHtml components={careerComponents}>{item.details}</ReactMarkdown>
            </div>}
          </article>
        </li>
      ))}
    </ol>
  );
}
