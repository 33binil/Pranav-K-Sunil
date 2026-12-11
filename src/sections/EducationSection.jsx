import { motion, useReducedMotion } from 'motion/react';
import { BulgeBox } from '../components/BulgeBox';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';

export function EducationSection({ education }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-t border-zinc-200/80 dark:border-zinc-800/80 py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1840px] px-4 sm:px-6 lg:px-10 xl:px-12">
        <SectionHeader
          index="06"
          headingId="education-heading"
          title="Education"
          subtitle="Academic foundation in business administration and commerce."
        />

        <div className="relative pl-6 sm:pl-8 space-y-6 sm:space-y-8">
          <motion.div
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            style={{ originY: 0 }}
            className="absolute left-0 top-0 bottom-0 w-px bg-zinc-200 dark:bg-zinc-800"
          />

          {education.map((edu, idx) => (
            <Reveal
              key={`${edu.degree}-${edu.institution}`}
              delay={Math.min(idx * 0.06, 0.24)}
              className="relative"
            >
              <motion.span
                aria-hidden="true"
                initial={prefersReducedMotion ? false : { scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{
                  duration: 0.35,
                  delay: prefersReducedMotion ? 0 : 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="absolute -left-[29px] sm:-left-[37px] top-3 h-2.5 w-2.5 rounded-full border-2 border-zinc-900 dark:border-zinc-100 bg-white dark:bg-zinc-950"
              />
              <BulgeBox
                as="article"
                scale={1.018}
                tilt={1.6}
                className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-[#F6F7F9] dark:bg-zinc-900/40 p-6 sm:p-7 hover:border-zinc-400 dark:hover:border-zinc-600"
              >
                <div className="relative z-10">
                  <h3 className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
                    {edu.institution}
                  </p>
                </div>
                <span className="relative z-10 text-xs sm:text-sm font-medium text-zinc-500 dark:text-zinc-400 tabular-nums whitespace-nowrap shrink-0">
                  {edu.year}
                </span>
              </BulgeBox>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
