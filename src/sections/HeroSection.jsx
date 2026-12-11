import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Briefcase, Building2, Compass, Globe, GraduationCap, Users } from 'lucide-react';

const AFFILIATION_ICONS = [Compass, Briefcase, GraduationCap, Globe, Users, Building2];

export function HeroSection({ profile }) {
  const prefersReducedMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  const heroStats = profile.stats.slice(0, 3);

  return (
    <section
      id="top"
      className="pt-2 pb-10 sm:pt-3 sm:pb-12 lg:min-h-[calc(100svh-76px)] flex flex-col justify-between"
    >
      <div className="mx-auto w-full max-w-[1840px] px-4 sm:px-6 lg:px-10 xl:px-12 flex-1 flex flex-col justify-between">
        <div className="relative flex-1 overflow-hidden rounded-[26px] sm:rounded-[34px] border border-zinc-200/90 dark:border-zinc-800/90 bg-gradient-to-br lg:bg-gradient-to-bl from-[#F6F7F9] via-[#ECEEF1] to-[#D2D6DC] dark:from-zinc-900 dark:via-zinc-900/95 dark:to-zinc-800/80 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.12)] flex">
          {/* Subtle studio lighting highlight behind portrait */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 lg:right-auto lg:-left-20 top-1/2 -translate-y-1/2 h-[540px] w-[540px] xl:h-[680px] xl:w-[680px] rounded-full bg-white/55 dark:bg-white/[0.04] blur-3xl"
          />

          <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Text column: top on mobile, right side on desktop */}
            <div className="order-1 lg:order-2 lg:col-span-7 flex flex-col justify-between p-6 sm:p-10 lg:p-12 xl:p-16 2xl:p-20">
              <div className="my-auto py-2">
                <motion.p
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="mb-4 lg:mb-5 text-xs sm:text-sm lg:text-[clamp(0.8125rem,0.95vw,1.0625rem)] font-medium tracking-wide text-zinc-500 dark:text-zinc-400"
                >
                  {profile.location} · {profile.availability}
                </motion.p>

                <h1 className="font-serif text-[2.25rem] sm:text-5xl lg:text-[clamp(2.75rem,4.3vw,5.5rem)] font-semibold tracking-[-0.03em] leading-[1.04]">
                  <motion.span
                    className="block text-zinc-950 dark:text-zinc-50"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {profile.name}
                  </motion.span>
                  <motion.span
                    className="block text-zinc-400 dark:text-zinc-500 mt-1 sm:whitespace-nowrap"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.48, delay: prefersReducedMotion ? 0 : 0.1, ease: [0.16, 1, 0.3, 1] }}
                  >
                    Founder &amp; CEO
                  </motion.span>
                </h1>

                <motion.p
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: prefersReducedMotion ? 0 : 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-5 lg:mt-6 max-w-xl 2xl:max-w-2xl text-sm sm:text-base lg:text-[clamp(1rem,1.2vw,1.375rem)] leading-relaxed text-zinc-600 dark:text-zinc-300"
                >
                  {profile.tagline}
                </motion.p>

                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: prefersReducedMotion ? 0 : 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-7 sm:mt-8 lg:mt-10 flex flex-wrap items-center gap-3.5"
                >
                  <a
                    href="#about"
                    className="inline-flex min-h-[44px] xl:min-h-[50px] 2xl:min-h-[54px] items-center justify-center rounded-xl bg-zinc-950 dark:bg-zinc-100 px-5 sm:px-6 xl:px-7 2xl:px-8 py-2.5 xl:py-3 text-sm sm:text-base 2xl:text-lg font-medium text-white dark:text-zinc-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] shadow-lg shadow-zinc-950/15 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:focus-visible:outline-zinc-100"
                  >
                    About Me
                  </a>

                  <a
                    href="#contact"
                    className="inline-flex min-h-[44px] xl:min-h-[50px] 2xl:min-h-[54px] items-center justify-center rounded-xl border border-zinc-200/90 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-5 sm:px-6 xl:px-7 2xl:px-8 py-2.5 xl:py-3 text-sm sm:text-base 2xl:text-lg font-medium text-zinc-900 dark:text-zinc-100 shadow-2xs hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:focus-visible:outline-zinc-100"
                  >
                    Contact
                  </a>
                </motion.div>
              </div>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: prefersReducedMotion ? 0 : 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="mt-8 lg:mt-10 grid grid-cols-3 gap-4 sm:gap-8 xl:gap-10 max-w-lg 2xl:max-w-2xl pt-5 lg:pt-7 border-t border-zinc-300/60 dark:border-zinc-700/50"
              >
                {heroStats.map((stat) => (
                  <div key={stat.label}>
                    <p className="text-2xl sm:text-3xl lg:text-[clamp(1.75rem,2.5vw,3rem)] font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 tabular-nums">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs sm:text-sm lg:text-[clamp(0.75rem,0.9vw,1rem)] text-zinc-500 dark:text-zinc-400 leading-snug">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Portrait column: bottom on mobile, left side on desktop */}
            <div className="order-2 lg:order-1 relative lg:col-span-5 flex items-end justify-center lg:justify-start min-h-[400px] sm:min-h-[480px] lg:min-h-[580px] pt-4 lg:pt-8 lg:pl-6 xl:pl-10">
              {!imgError && profile.photo ? (
                <motion.img
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.55, delay: prefersReducedMotion ? 0 : 0.14, ease: [0.16, 1, 0.3, 1] }}
                  src={profile.photo}
                  alt={profile.photoAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="relative z-0 h-full max-h-[460px] sm:max-h-[540px] lg:max-h-[640px] xl:max-h-[780px] 2xl:max-h-[860px] w-auto max-w-full object-contain object-bottom select-none drop-shadow-[0_18px_36px_rgba(0,0,0,0.14)]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
                  <span className="font-serif text-4xl font-semibold text-zinc-400">PKS</span>
                  <p className="mt-2 text-xs text-zinc-500">Portrait unavailable</p>
                </div>
              )}

              {/* Frosted glass availability card */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: prefersReducedMotion ? 0 : 0.34, ease: [0.16, 1, 0.3, 1] }}
                className="absolute bottom-4 left-4 right-4 sm:bottom-7 sm:left-auto sm:right-7 lg:left-7 lg:right-auto xl:left-10 sm:w-[350px] xl:w-[400px] z-10 rounded-2xl border border-white/30 dark:border-white/15 bg-zinc-950/55 dark:bg-zinc-950/70 backdrop-blur-xl p-5 xl:p-6 text-white shadow-2xl"
              >
                <div className="flex items-end justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-[11px] xl:text-xs font-medium text-zinc-200/80 truncate">
                      {profile.location}
                    </p>
                    <p className="mt-0.5 text-base xl:text-lg font-semibold tracking-tight text-white">
                      {profile.availability}
                    </p>
                    <p className="mt-1.5 text-xs xl:text-sm leading-relaxed text-zinc-200/85">
                      {profile.availabilityNote}
                    </p>
                  </div>

                  <a
                    href="#contact"
                    aria-label="Open contact section"
                    className="inline-flex h-11 w-11 xl:h-12 xl:w-12 shrink-0 items-center justify-center rounded-xl bg-white text-zinc-950 shadow-sm hover:bg-zinc-100 hover:scale-105 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <ArrowUpRight className="h-4 w-4 xl:h-5 xl:w-5" aria-hidden="true" />
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Clean monochrome affiliations strip */}
        {profile.affiliations?.length > 0 && (
          <div className="mt-6 sm:mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6 items-center px-2">
            {profile.affiliations.map((org, idx) => {
              const Icon = AFFILIATION_ICONS[idx % AFFILIATION_ICONS.length];
              return (
                <div
                  key={org}
                  className="flex items-center justify-center sm:justify-start gap-2.5 text-zinc-700 dark:text-zinc-300 opacity-85 hover:opacity-100 transition-opacity"
                >
                  <Icon className="h-4 w-4 xl:h-5 xl:w-5 shrink-0 text-zinc-900 dark:text-zinc-100" aria-hidden="true" />
                  <span className="text-xs sm:text-sm xl:text-base font-semibold tracking-tight truncate">
                    {org}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
