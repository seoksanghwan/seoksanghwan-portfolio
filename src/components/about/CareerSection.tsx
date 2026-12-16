import Image from 'next/image';
import ReactMarkdown from 'react-markdown';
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
type Employment = { name: string; role?: string; period?: string; summary?: string; details?: string; brand?: Brand; icon?: 'freelance' };

function Mark({ brand }: { brand: Brand }) {
  const { image, width, height } = brands[brand];
  return (
    <div className="company-mark-tile">
      <Image className="company-mark" loading="eager" unoptimized src={`/images/portfolio/${image}`} alt="" width={width} height={height} />
    </div>
  );
}

function FreelanceMark() {
  return (
    <div className="company-mark-tile" aria-hidden="true">
      <svg className="company-mark" width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#30343b" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="7" width="18" height="13" rx="3" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12.5a20 20 0 0 0 18 0M12 12v3" />
      </svg>
    </div>
  );
}

type IntroPart = 'lead' | 'body' | 'all';

export function AboutIntro({ part = 'all' }: { part?: IntroPart }) {
  const blocks = introMarkdown.replace(/^\*\*결제·구독처럼[^\n]+\*\*\n\n/m, '').split('\n\n');
  const greetAt = blocks.findIndex((block) => block.startsWith('안녕하세요,'));
  const greeting = greetAt < 0 ? [] : [blocks[greetAt]];
  const lead = [...greeting, ...blocks.slice(0, Math.max(0, greetAt))];
  const body = blocks.slice(greetAt + 1);
  const markdown = (part === 'lead' ? lead : part === 'body' ? body : [...lead, ...body]).join('\n\n');
  return <div className="about-copy"><ReactMarkdown skipHtml>{markdown}</ReactMarkdown></div>;
}

function CareerDetails({ markdown, withIndex }: { markdown: string; withIndex: boolean }) {
  if (!withIndex) return <div className="career-copy"><ReactMarkdown skipHtml>{markdown}</ReactMarkdown></div>;
  const headings = Array.from(markdown.matchAll(/^#### (.+)$/gm));
  if (!headings.length) return <div className="career-copy"><ReactMarkdown skipHtml>{markdown}</ReactMarkdown></div>;
  const preface = markdown.slice(0, headings[0].index).trim();
  return (
    <div className="career-copy career-accordion">
      {preface && <ReactMarkdown skipHtml>{preface}</ReactMarkdown>}
      {headings.map((match, i) => {
        const label = match[1];
        const date = label.match(/( · \d{4}\.\d{2} (?:–|~) (?:\d{4}\.\d{2}|현재))$/);
        const content = markdown.slice(match.index + match[0].length, headings[i + 1]?.index).trim();
        return (
          <details key={label} open={i === 0}>
            <summary>
              <span className="career-accordion-number" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <span className="career-accordion-title">{date ? label.slice(0, date.index) : label}</span>
              {date && <span className="career-topic-period">{date[0]}</span>}
            </summary>
            <div className="career-accordion-content"><ReactMarkdown skipHtml>{content}</ReactMarkdown></div>
          </details>
        );
      })}
    </div>
  );
}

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

function CareerTimeline({ items, heading: Heading = 'h3' }: { items: Employment[]; heading?: 'h3' | 'h4' }) {
  return (
    <ol className="career-timeline">
      {items.map((item) => (
        <li className="career-timeline-item" key={item.name}>
          {item.brand ? <Mark brand={item.brand} /> : item.icon === 'freelance' ? <FreelanceMark /> : null}
          <article className="career-entry">
            {item.period && <p className="career-period">{item.period}</p>}
            <Heading className="career-company">{item.name}{item.role && <span>{item.role}</span>}</Heading>
            {item.summary && <p className="career-summary">{item.summary}</p>}
            {item.details && <CareerDetails markdown={item.details} withIndex={item.brand === 'clo'} />}
          </article>
        </li>
      ))}
    </ol>
  );
}

export function CareerSection({ publishingArchive }: { publishingArchive?: string } = {}) {
  const items = getEmployments();
  if (!publishingArchive) return <CareerTimeline items={items} />;

  const publishers = items.filter(({ role }) => role === '웹 퍼블리셔');
  const freelance: Employment = { name: '웹 퍼블리싱', role: '외주', period: '2017', icon: 'freelance' };
  const publishingTimeline = publishers.flatMap((item) => item.brand === 'joinsm' ? [freelance, item] : [item]);
  return (
    <>
      <CareerTimeline items={items.filter(({ role }) => role !== '웹 퍼블리셔')} />
      {publishers.length > 0 && (
        <section className="career-publishing" aria-labelledby="career-publishing-heading">
          <div className="career-publishing-heading">
            <h3 id="career-publishing-heading">웹 퍼블리싱 경력</h3>
            <a className="small-button" href={publishingArchive} target="_blank" rel="noreferrer">
              퍼블리싱 기록 (외주 포함) ↗
            </a>
          </div>
          <CareerTimeline items={publishingTimeline} heading="h4" />
        </section>
      )}
    </>
  );
}
