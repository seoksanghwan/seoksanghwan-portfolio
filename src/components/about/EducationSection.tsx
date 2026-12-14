import { educationAndEtc } from '@/lib/consts/education';

export const EducationSection = () => (
  <ul className="flex flex-col gap-[1.2rem]">
    {educationAndEtc.map((item) => (
      <li key={item} className="text-[1.7rem] text-[#333] break-keep">
        {item}
      </li>
    ))}
  </ul>
);
