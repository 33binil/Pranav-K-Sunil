import { useMemo, useState } from 'react';
import { Eye } from 'lucide-react';
import { CertificateModal } from '../components/CertificateModal';
import { MediaFrame } from '../components/MediaFrame';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';

export function CertificatesSection({ certificates }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeCertificate, setActiveCertificate] = useState(null);

  const showFilters = certificates.length > 6;

  const categories = useMemo(() => {
    const unique = Array.from(new Set(certificates.map((c) => c.category).filter(Boolean)));
    return ['All', ...unique];
  }, [certificates]);

  const filteredCertificates = useMemo(() => {
    if (!showFilters || selectedCategory === 'All') return certificates;
    return certificates.filter((c) => c.category === selectedCategory);
  }, [certificates, selectedCategory, showFilters]);

  return (
    <section
      id="certificates"
      className="border-t border-zinc-200/80 dark:border-zinc-800/80 py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1840px] px-4 sm:px-6 lg:px-10 xl:px-12">
        <SectionHeader
          index="07"
          title="Certificates"
          subtitle="Credentials and recognitions across entrepreneurship, leadership, technology and mentorship."
        />

        {showFilters && (
          <Reveal className="mb-8">
            <div
              role="group"
              aria-label="Filter certificates by category"
              className="flex flex-wrap items-center gap-2"
            >
              {categories.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={isActive}
                    className={`min-h-[40px] rounded-xl px-4 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:focus-visible:outline-zinc-100 ${
                      isActive
                        ? 'bg-zinc-950 dark:bg-zinc-100 text-white dark:text-zinc-950 shadow-sm'
                        : 'border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 text-zinc-600 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-600 hover:text-zinc-950 dark:hover:text-zinc-100'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </Reveal>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredCertificates.map((cert, idx) => (
            <Reveal key={`${cert.title}-${cert.year}-${idx}`} delay={Math.min(idx * 0.04, 0.2)}>
              <article className="group h-full rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-400 dark:hover:border-zinc-600 flex flex-col">
                <MediaFrame
                  src={cert.image}
                  alt={`${cert.title} certificate thumbnail`}
                  title={cert.title}
                  subtitle={`${cert.issuer} · ${cert.year}`}
                  variant="certificate"
                  aspectClass="aspect-[4/3]"
                />

                <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-500 dark:text-zinc-400">
                  <span className="font-semibold text-zinc-900 dark:text-zinc-200">
                    {cert.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">{cert.issuer}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{cert.year}</span>
                </div>

                <h3 className="mt-2 font-serif text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 flex-1">
                  {cert.title}
                </h3>

                <div className="mt-5 pt-4 border-t border-zinc-200/80 dark:border-zinc-800/80">
                  <button
                    type="button"
                    onClick={() => setActiveCertificate(cert)}
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-xl border border-zinc-200/90 dark:border-zinc-800 bg-[#F6F7F9] dark:bg-zinc-950/60 px-4 py-2 text-sm font-medium text-zinc-900 dark:text-zinc-200 hover:bg-zinc-950 hover:text-white dark:hover:bg-zinc-100 dark:hover:text-zinc-950 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:focus-visible:outline-zinc-100"
                  >
                    <Eye className="h-4 w-4" aria-hidden="true" />
                    View Certificate
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <CertificateModal
        certificate={activeCertificate}
        onClose={() => setActiveCertificate(null)}
      />
    </section>
  );
}
