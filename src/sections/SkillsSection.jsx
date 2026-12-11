import { motion, useReducedMotion } from 'motion/react';
import { BulgeBox } from '../components/BulgeBox';
import { StaggerContainer, StaggerItem } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';

const SKILL_GROUPS = [
  { key: 'entrepreneurship', label: 'Entrepreneurship & Business' },
  { key: 'leadership', label: 'Leadership & Administration' },
  { key: 'communication', label: 'Communication & Public Engagement' },
  { key: 'digital', label: 'Digital & Analytical' },
];

export function SkillsSection({ skills }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-t border-zinc-200/80 dark:border-zinc-800/80 py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1840px] px-4 sm:px-6 lg:px-10 xl:px-12">
        <SectionHeader
          index="05"
          headingId="skills-heading"
          title="Skills"
          subtitle="Core competencies across strategy, operations, public engagement and digital execution."
        />

        <StaggerContainer
          stagger={0.08}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 sm:gap-6"
        >
          {SKILL_GROUPS.map((group) => (
            <StaggerItem key={group.key} className="h-full">
              <BulgeBox
                as="article"
                scale={1.028}
                tilt={2.5}
                className="h-full rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-[#F6F7F9] dark:bg-zinc-900/40 p-6 sm:p-7 hover:border-zinc-400 dark:hover:border-zinc-600"
              >
                <h3 className="relative z-10 font-serif text-lg sm:text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                  {group.label}
                </h3>
                <StaggerContainer as="ul" stagger={0.04} className="relative z-10 mt-4 flex flex-wrap gap-2">
                  {(skills[group.key] || []).map((skill) => (
                    <StaggerItem as="li" key={skill} y={8}>
                      <motion.span
                        whileHover={prefersReducedMotion ? undefined : { scale: 1.06, y: -2 }}
                        transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                        className="inline-block rounded-lg border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-950/70 px-3 py-1.5 text-xs sm:text-sm font-medium text-zinc-700 dark:text-zinc-300 transition-colors hover:border-zinc-400 dark:hover:border-zinc-600 hover:text-zinc-950 dark:hover:text-zinc-100"
                      >
                        {skill}
                      </motion.span>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </BulgeBox>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
