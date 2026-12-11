import { motion, useReducedMotion } from 'motion/react';
import { BulgeBox } from '../components/BulgeBox';
import { Reveal, StaggerContainer, StaggerItem } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';

export function ExperienceSection({ experience }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t border-zinc-200/80 dark:border-zinc-800/80 py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1840px] px-4 sm:px-6 lg:px-10 xl:px-12">
        <SectionHeader
          index="02"
          headingId="experience-heading"
          title="Experience"
          subtitle="Executive leadership, commercial strategy and student community stewardship."
        />

        <div className="relative pl-6 sm:pl-8 space-y-6 sm:space-y-8">
          <motion.div
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            style={{ originY: 0 }}
            className="absolute left-0 top-0 bottom-0 w-px bg-zinc-200 dark:bg-zinc-800"
          />

          {experience.map((item, idx) => (
            <Reveal
              key={`${item.role}-${item.company}`}
              delay={Math.min(idx * 0.06, 0.28)}
              className="relative"
            >
              <motion.span
                aria-hidden="true"
                initial={prefersReducedMotion ? false : { scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.35, delay: prefersReducedMotion ? 0 : 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="absolute -left-[29px] sm:-left-[37px] top-3 h-2.5 w-2.5 rounded-full border-2 border-zinc-900 dark:border-zinc-100 bg-white dark:bg-zinc-950"
              />

              <BulgeBox
                as="article"
                scale={1.018}
                tilt={1.6}
                className="rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-[#F6F7F9] dark:bg-zinc-900/40 p-6 sm:p-8 hover:border-zinc-400 dark:hover:border-zinc-600 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10"
              >
                <div className="relative z-10 lg:col-span-5">
                  <span className="text-xs sm:text-sm font-medium text-zinc-500 dark:text-zinc-400 tabular-nums">
                    {item.period}
                  </span>
                  <h3 className="mt-1.5 font-serif text-xl sm:text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-sm sm:text-base font-medium text-zinc-600 dark:text-zinc-400">
                    {item.company}
                  </p>
                </div>

                <StaggerContainer
                  as="ul"
                  stagger={0.05}
                  className="relative z-10 lg:col-span-7 space-y-2.5 text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-300"
                >
                  {item.points.map((point) => (
                    <StaggerItem as="li" key={point} y={8} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-600"
                      />
                      <span>{point}</span>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </BulgeBox>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
