import { Reveal } from '../components/Reveal';

export function SectionHeader({ index, title, subtitle }) {
  return (
    <Reveal className="mb-10 sm:mb-14">
      <div className="flex flex-col gap-2.5 border-b border-zinc-200 dark:border-zinc-800/80 pb-6">
        {index && (
          <span className="text-xs font-medium tracking-wider text-zinc-400 dark:text-zinc-500 tabular-nums">
            {index}
          </span>
        )}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] xl:text-5xl 2xl:text-[3.5rem] font-semibold tracking-[-0.025em] text-zinc-950 dark:text-zinc-50 text-balance">
            {title}
          </h2>
          {subtitle && (
            <p className="text-sm sm:text-base xl:text-lg text-zinc-500 dark:text-zinc-400 max-w-lg xl:max-w-xl leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </Reveal>
  );
}
