import ReactMarkdown from 'react-markdown';
import type { Components } from 'react-markdown';
import { careerMarkdown, currentCareerStart, introMarkdown } from '@/lib/consts/career';
import { getDuration } from '@/lib/getDuration';

const careerComponents: Components = {
  h3: ({ children }) => (
    <h3 className="mt-6 first:mt-0 text-[2.4rem] font-bold text-[#111] break-keep">
      {children}
    </h3>
  ),
  h4: ({ children }) => (
    <h4 className="mt-4 text-[2rem] font-bold text-[#18181c] break-keep">
      {children}
    </h4>
  ),
  p: ({ children }) => <p className="text-[1.7rem] leading-[1.6] text-[#444]">{children}</p>,
  ul: ({ children }) => <ul className="list-disc pl-[2.5rem] space-y-2">{children}</ul>,
  li: ({ children }) => (
    <li className="text-[2rem] leading-[1.6] text-[#444]">{children}</li>
  ),
};

export const AboutIntro = () => (
  <div className="flex flex-col gap-[10px] text-[2rem] leading-[1.6] text-[#18181c] break-keep">
    <ReactMarkdown
      skipHtml
      components={{ p: ({ children }) => <p>{children}</p> }}
    >
      {introMarkdown}
    </ReactMarkdown>
  </div>
);

export const CareerSection = () => {
  const tenure = getDuration(currentCareerStart, null, true);

  return (
    <div className="flex flex-col gap-3 break-keep">
      <ReactMarkdown skipHtml components={careerComponents}>
        {careerMarkdown.replace('{tenure}', tenure)}
      </ReactMarkdown>
    </div>
  );
};
