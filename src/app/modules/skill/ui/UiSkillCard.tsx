import type { TypeSkillItem } from '../type';

export function UiSkillCard({ skill }: { skill: TypeSkillItem }) {
  return (
    <li className="group flex min-w-0 items-center gap-2.5 rounded-xl border border-white/10 bg-(--surface)/70 p-2.5 sm:gap-3 sm:p-3 backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:bg-(--surface)">
      <span
        aria-hidden="true"
        className="flex size-9 shrink-0 sm:size-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 transition-transform duration-300 group-hover:scale-105"
      >
        {skill.logo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={skill.logo} alt="" width={22} height={22} loading="lazy" className="size-5.5 object-contain" />
        ) : (
          <span className="bg-linear-to-br from-(--brand) to-(--brand-2) bg-clip-text font-mono text-sm font-bold text-transparent">
            {skill.name.slice(0, 2)}
          </span>
        )}
      </span>
      <span className="min-w-0 text-[13px] font-medium leading-tight text-white break-words sm:text-sm">{skill.name}</span>
    </li>
  );
}
