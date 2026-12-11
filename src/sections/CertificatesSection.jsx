import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BulgeBox } from '../components/BulgeBox';
import { CertificateModal } from '../components/CertificateModal';
import { MediaFrame } from '../components/MediaFrame';
import { StaggerContainer, StaggerItem } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';

export function CertificatesSection({ certificates = [] }) {
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  if (!certificates.length) return null;

  return (
    <section
      id="certificates"
      aria-labelledby="certificates-heading"
      className="border-t border-zinc-200/80 dark:border-zinc-800/80 py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1840px] px-4 sm:px-6 lg:px-10 xl:px-12">
        <SectionHeader
          index="07"
          headingId="certificates-heading"
          title="Certificates"
          subtitle="Verified credentials across community service, youth leadership and educational facilitation."
        />

        <StaggerContainer
          stagger={0.08}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 sm:gap-6"
        >
          {certificates.map((cert) => (
            <StaggerItem key={cert.title} className="h-full">
              <BulgeBox
                as="article"
                scale={1.028}
                tilt={2.5}
                className="group h-full rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-[#F6F7F9] dark:bg-zinc-900/40 p-5 sm:p-6 hover:border-zinc-400 dark:hover:border-zinc-600 flex flex-col justify-between"
              >
                <div className="relative z-10 flex flex-1 flex-col">
                  <MediaFrame
                    src={cert.image}
                    alt={`${cert.title} certificate issued by ${cert.issuer}`}
                    title={cert.title}
                    subtitle={`${cert.issuer} · ${cert.year}`}
                    variant="certificate"
                  />

                  <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-500 dark:text-zinc-400">
                    <span className="font-semibold text-zinc-900 dark:text-zinc-200">
                      {cert.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{cert.year}</span>
                  </div>

                  <h3 className="mt-2 font-serif text-lg sm:text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                    {cert.title}
                  </h3>

                  <p className="mt-1 text-xs sm:text-sm font-medium text-zinc-600 dark:text-zinc-400">
                    {cert.issuer}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 flex-1">
                    {cert.description}
                  </p>

                  <div className="mt-5 pt-4 border-t border-zinc-200/80 dark:border-zinc-800/80">
                    <button
                      type="button"
                      onClick={() => setSelectedCertificate(cert)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-zinc-950 dark:text-zinc-100 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:focus-visible:outline-zinc-100 rounded-sm whitespace-nowrap"
                    >
                      View Credential
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </BulgeBox>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      <CertificateModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </section>
  );
}
