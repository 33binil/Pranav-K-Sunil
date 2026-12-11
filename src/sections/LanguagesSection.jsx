import { motion, useReducedMotion } from 'motion/react';
import { BulgeBox } from '../components/BulgeBox';
import { StaggerContainer, StaggerItem } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';

const DEFAULT_LANGUAGES = [
  { name: 'English', proficiency: 90 },
  { name: 'Malayalam', proficiency: 100 },
  { name: 'Tamil', proficiency: 60 },
  { name: 'Hindi', proficiency: 70 },
  { name: 'Kannada', proficiency: 40 },
];

export function LanguagesSection({ languages = DEFAULT_LANGUAGES }) {
  const prefersReducedMotion = useReducedMotion();

  const items = languages.map((item) =>
    typeof item === 'string' ? { name: item, proficiency: 100 } : item
  );

  return (
    <section
      id="languages"
      aria-labelledby="languages-heading"
      className="border-t border-zinc-200/80 dark:border-zinc-800/80 py-16 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1840px] px-4 sm:px-6 lg:px-10 xl:px-12">
        <SectionHeader
          index="08"
          headingId="languages-heading"
          title="Languages"
          subtitle="Multilingual communication across regional and national communities."
        />

        <StaggerContainer
          as="ul"
          stagger={0.06}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4"
        >
          {items.map(({ name, proficiency }, idx) => {
            const clamped = Math.max(0, Math.min(100, Number(proficiency) || 0));

            return (
              <StaggerItem as="li" key={name}>
                <BulgeBox
                  scale={1.036}
                  tilt={3}
                  className="h-full rounded-xl border border-zinc-200/90 dark:border-zinc-800 bg-[#F6F7F9] dark:bg-zinc-900/50 px-4 py-4 sm:px-5 sm:py-4 hover:border-zinc-400 dark:hover:border-zinc-600"
                >
                  <div className="relative z-10 flex items-baseline justify-between gap-2">
                    <span className="text-sm sm:text-base font-medium text-zinc-900 dark:text-zinc-100 truncate">
                      {name}
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-zinc-500 dark:text-zinc-400 tabular-nums shrink-0">
                      {clamped}%
                    </span>
                  </div>

                  <div
                    role="progressbar"
                    aria-label={`${name} proficiency`}
                    aria-valuenow={clamped}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className="relative z-10 mt-3 h-1.5 w-full overflow-hidden rounded-full bg-zinc-200/90 dark:bg-zinc-800"
                  >
                    <motion.div
                      initial={
                        prefersReducedMotion
                          ? { scaleX: clamped / 100 }
                          : { scaleX: 0 }
                      }
                      whileInView={{ scaleX: clamped / 100 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{
                        duration: 0.7,
                        delay: prefersReducedMotion ? 0 : idx * 0.06,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      style={{ originX: 0 }}
                      className="h-full w-full rounded-full bg-zinc-800 dark:bg-zinc-200"
                    />
                  </div>
                </BulgeBox>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
