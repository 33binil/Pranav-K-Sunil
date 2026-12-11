import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';

export function AboutSection({ profile }) {
  return (
    <section
      id="about"
      className="border-t border-zinc-200/80 dark:border-zinc-800/80 py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1840px] px-4 sm:px-6 lg:px-10 xl:px-12">
        <SectionHeader
          index="01"
          title="About"
          subtitle="Entrepreneurship, education and youth leadership grounded in practical execution."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 items-stretch">
          <Reveal className="lg:col-span-7 flex">
            <div className="w-full rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-[#F6F7F9] dark:bg-zinc-900/40 p-7 sm:p-10 flex flex-col justify-between">
              <p className="text-lg sm:text-xl leading-[1.75] text-zinc-700 dark:text-zinc-200">
                {profile.bio}
              </p>
              <div className="mt-8 pt-6 border-t border-zinc-200/80 dark:border-zinc-800/80 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
                <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                  {profile.name}
                </span>
                <span aria-hidden="true">·</span>
                <span>{profile.title}</span>
                <span aria-hidden="true">·</span>
                <span>{profile.location}</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5 flex">
            <div className="w-full grid grid-cols-2 overflow-hidden rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 divide-x divide-y divide-zinc-200/80 dark:divide-zinc-800">
              {profile.stats.map((stat) => (
                <div key={stat.label} className="p-6 sm:p-8 flex flex-col justify-center">
                  <p className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 tabular-nums">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    {stat.label}
                  </p>
                  {stat.note && (
                    <p className="mt-1 text-[11px] text-zinc-400 dark:text-zinc-500">
                      {stat.note}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
