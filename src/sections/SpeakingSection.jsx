import { ArrowUpRight } from 'lucide-react';
import { BulgeBox } from '../components/BulgeBox';
import { StaggerContainer, StaggerItem } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';

export function SpeakingSection({ sessions }) {
  return (
    <section
      id="speaking"
      aria-labelledby="speaking-heading"
      className="border-t border-zinc-200/80 dark:border-zinc-800/80 py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1840px] px-4 sm:px-6 lg:px-10 xl:px-12">
        <SectionHeader
          index="03"
          headingId="speaking-heading"
          title="Leadership & Speaking"
          subtitle="Youth empowerment and educational awareness sessions shaping civic ethics, digital safety and career clarity."
        />

        <StaggerContainer
          stagger={0.08}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6"
        >
          {sessions.map((session, idx) => (
            <StaggerItem key={session.title}>
              <BulgeBox
                as="article"
                scale={1.032}
                tilt={2.8}
                className="group h-full rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-[#F6F7F9] dark:bg-zinc-900/40 p-6 sm:p-7 hover:border-zinc-400 dark:hover:border-zinc-600 flex flex-col justify-between"
              >
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-medium tracking-wider text-zinc-400 dark:text-zinc-500 tabular-nums">
                      0{idx + 1}.
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-zinc-400 dark:text-zinc-600 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-950 dark:group-hover:text-zinc-100"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-5 font-serif text-xl sm:text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                    {session.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {session.description}
                  </p>
                </div>
              </BulgeBox>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
