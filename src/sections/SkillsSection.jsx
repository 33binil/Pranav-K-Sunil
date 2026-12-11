import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';

const SKILL_GROUPS = [
  { key: 'entrepreneurship', label: 'Entrepreneurship & Business' },
  { key: 'leadership', label: 'Leadership & Administration' },
  { key: 'communication', label: 'Communication & Public Engagement' },
  { key: 'digital', label: 'Digital & Analytical' },
];

export function SkillsSection({ skills }) {
  return (
    <section
      id="skills"
      className="border-t border-zinc-200/80 dark:border-zinc-800/80 py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1840px] px-4 sm:px-6 lg:px-10 xl:px-12">
        <SectionHeader
          index="05"
          title="Skills & Capabilities"
          subtitle="Core competencies across strategy, operations, public engagement and digital execution."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 sm:gap-6">
          {SKILL_GROUPS.map((group, idx) => (
            <Reveal key={group.key} delay={idx * 0.05}>
              <div className="h-full rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-[#F6F7F9] dark:bg-zinc-900/40 p-6 sm:p-7">
                <h3 className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                  {group.label}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {(skills[group.key] || []).map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-950/70 px-3 py-1.5 text-xs sm:text-sm font-medium text-zinc-700 dark:text-zinc-300 transition-colors hover:border-zinc-400 dark:hover:border-zinc-600 hover:text-zinc-950 dark:hover:text-zinc-100"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
