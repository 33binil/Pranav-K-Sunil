import { motion, useReducedMotion } from 'motion/react';

export function SectionHeader({ index, title, subtitle, headingId }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="mb-10 sm:mb-14">
      <div className="flex flex-col gap-2.5 pb-6">
        {index && (
          <motion.span
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs font-medium tracking-wider text-zinc-400 dark:text-zinc-500 tabular-nums"
          >
            {index}
          </motion.span>
        )}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <motion.h2
            id={headingId}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: prefersReducedMotion ? 0 : 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] xl:text-5xl 2xl:text-[3.5rem] font-semibold tracking-[-0.025em] text-zinc-950 dark:text-zinc-50 text-balance"
          >
            {title}
          </motion.h2>
          {subtitle && (
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: prefersReducedMotion ? 0 : 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm sm:text-base xl:text-lg text-zinc-500 dark:text-zinc-400 max-w-lg xl:max-w-xl leading-relaxed"
            >
              {subtitle}
            </motion.p>
          )}
        </div>
      </div>

      <motion.div
        aria-hidden="true"
        initial={prefersReducedMotion ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.65, delay: prefersReducedMotion ? 0 : 0.1, ease: [0.16, 1, 0.3, 1] }}
        style={{ originX: 0 }}
        className="h-px w-full bg-zinc-200 dark:bg-zinc-800/80"
      />
    </div>
  );
}
