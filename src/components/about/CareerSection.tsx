import { Career, CareerTask } from '@/types';
import { getDuration } from '@/lib/getDuration';

const introText = '복잡한 결제 흐름을 쉽게 만들고, 팀이 같은 문제를 반복해서 풀지 않도록 설계합니다.';

const aboutParagraphs = [
  '웹 퍼블리셔로 시작한 프론트엔드 개발자입니다. 화면을 구현하는 데서 그치지 않고, 디자이너와 개발자가 함께 쓰는 컴포넌트와 팀이 유지보수하기 쉬운 구조를 만듭니다.',
  '글로벌 구독 결제 시스템을 5년간 설계·운영하며 구독 취소율을 35%에서 22%로 낮췄습니다. 트라이얼 CTA A/B 테스트에서는 유료 전환율을 3.8%에서 6.5%로 높였고, 매출 $128K를 기록했습니다.',
  '2026년에는 프론트엔드 개발자 2인으로 Marvelous Designer 웹사이트 전면 리뉴얼을 주도했습니다. 동료와 FSD 기반 모노레포를 공동 설계했고, 오픈 후 신규 월 구독은 전년 동기 대비 39% 늘었습니다.',
];

function CareerTaskItem({ task }: { task: CareerTask }) {
  return (
    <li className="mb-[1.5rem]">
      <p className="text-[2rem] font-bold mb-[0.8rem] relative pl-[1.2rem] before:content-['•'] before:absolute before:left-[-5px] flex flex-wrap items-baseline gap-x-[1.2rem]">
        <span>{task.service}</span>
        {task.period && (
          <span className="text-[1.3rem] font-normal text-[#888]">{task.period}</span>
        )}
      </p>
      <ul className="pl-[2.5rem] flex flex-col gap-[5px]">
        {task.descriptions.map((desc, dIdx) => (
          <li
            key={dIdx}
            className="text-[2rem] leading-[1.6] text-[#444] relative before:content-['◦'] before:absolute before:left-[-20px] before:text-[#888] break-keep"
          >
            {desc}
          </li>
        ))}
      </ul>
    </li>
  );
}

function CareerCard({ career }: { career: Career }) {
  return (
    <div className="flex flex-col gap-[1.5rem]">
      <div>
        <div className="text-[2.4rem] font-bold text-[#111]">{career.company}</div>
        <div className="text-[1.5rem] text-[#555]">
          {career.startDate} ~{' '}
          {career.isGoing ? (
            <span className="text-[#00c471] font-semibold ml-1">재직 중</span>
          ) : (
            career.endDate
          )}
          <span className="text-[#666] ml-[8px]">
            ({getDuration(career.startDate, career.endDate, career.isGoing)})
          </span>
        </div>
      </div>
      <div className="flex flex-col gap-[1rem]">
        <ul className="list-none p-0">
          {career.tasks.map((task, tIdx) => (
            <CareerTaskItem key={tIdx} task={task} />
          ))}
        </ul>
      </div>
    </div>
  );
}

export const AboutIntro = () => (
  <div className="flex flex-col gap-[10px] text-[2rem] leading-[1.6] text-[#18181c] break-keep">
    <p>
      <b>{introText}</b>
    </p>
    {aboutParagraphs.map((p, i) => (
      <p key={i}>{p}</p>
    ))}
  </div>
);

type CareerSectionProps = {
  careers: Career[];
};

export const CareerSection = ({ careers }: CareerSectionProps) => (
  <div className="flex flex-col gap-[30px]">
    {careers.map((career, idx) => (
      <CareerCard key={idx} career={career} />
    ))}
  </div>
);
