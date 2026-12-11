import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';

export function LanguagesSection({ languages }) {
  return (
    <section
      id="languages"
      className="border-t border-zinc-200/80 dark:border-zinc-800/80 py-16 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1840px] px-4 sm:px-6 lg:px-10 xl:px-12">
        <SectionHeader
          index="08"
          title="Languages"
          subtitle="Multilingual communication across regional and national communities."
        />

        <Reveal>
          <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
            {languages.map((language) => (
              <li
                key={language}
                className="rounded-xl border border-zinc-200/90 dark:border-zinc-800 bg-[#F6F7F9] dark:bg-zinc-900/50 px-5 py-3.5 text-center text-sm sm:text-base font-medium text-zinc-800 dark:text-zinc-200"
              >
                {language}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
