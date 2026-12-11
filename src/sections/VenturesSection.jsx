import { ArrowUpRight } from 'lucide-react';
import { MediaFrame } from '../components/MediaFrame';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';

export function VenturesSection({ ventures }) {
  return (
    <section
      id="ventures"
      className="border-t border-zinc-200/80 dark:border-zinc-800/80 py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1840px] px-4 sm:px-6 lg:px-10 xl:px-12">
        <SectionHeader
          index="04"
          title="Ventures"
          subtitle="Entrepreneurial initiatives built around student guidance, mentorship and strategic growth."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {ventures.map((venture, idx) => (
            <Reveal key={venture.title} delay={idx * 0.06}>
              <article className="group h-full rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 p-6 sm:p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-400 dark:hover:border-zinc-600 flex flex-col">
                <MediaFrame
                  src={venture.image}
                  alt={`${venture.title} preview`}
                  title={venture.title}
                  subtitle={`${venture.role} · ${venture.category}`}
                  variant="venture"
                />

                <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-500 dark:text-zinc-400">
                  <span className="font-semibold text-zinc-900 dark:text-zinc-200">
                    {venture.category}
                  </span>
                  {venture.role && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{venture.role}</span>
                    </>
                  )}
                  {venture.tags?.length > 0 && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{venture.tags.join(' / ')}</span>
                    </>
                  )}
                </div>

                <h3 className="mt-2 font-serif text-xl sm:text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                  {venture.title}
                </h3>

                <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-300 flex-1">
                  {venture.description}
                </p>

                <div className="mt-6 pt-4 border-t border-zinc-200/80 dark:border-zinc-800/80 flex items-center justify-between gap-4">
                  {venture.liveUrl ? (
                    <a
                      href={venture.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-950 dark:text-zinc-100 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 rounded-sm"
                    >
                      Visit Venture
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="text-xs font-medium text-zinc-400 dark:text-zinc-500">
                      Website link · TODO in portfolio.js
                    </span>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
