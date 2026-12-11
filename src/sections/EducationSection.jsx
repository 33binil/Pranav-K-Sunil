import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';

export function EducationSection({ education }) {
  return (
    <section
      id="education"
      className="border-t border-zinc-200/80 dark:border-zinc-800/80 py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1840px] px-4 sm:px-6 lg:px-10 xl:px-12">
        <SectionHeader
          index="06"
          title="Education"
          subtitle="Academic foundation in business administration and commerce."
        />

        <div className="relative pl-6 sm:pl-8 border-l border-zinc-200 dark:border-zinc-800 space-y-6 sm:space-y-8">
          {education.map((edu, idx) => (
            <Reveal key={`${edu.degree}-${edu.institution}`} delay={idx * 0.05} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[29px] sm:-left-[37px] top-3 h-2.5 w-2.5 rounded-full border-2 border-zinc-900 dark:border-zinc-100 bg-white dark:bg-zinc-950"
              />
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-[#F6F7F9] dark:bg-zinc-900/40 p-6 sm:p-7">
                <div>
                  <h3 className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
                    {edu.institution}
                  </p>
                </div>
                <span className="text-xs sm:text-sm font-medium text-zinc-500 dark:text-zinc-400 tabular-nums whitespace-nowrap shrink-0">
                  {edu.year}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
