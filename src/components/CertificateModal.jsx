import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Award, ExternalLink, X } from 'lucide-react';

export function CertificateModal({ certificate, onClose }) {
  const closeButtonRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!certificate) return undefined;

    const previousActive = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 10);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previousActive && typeof previousActive.focus === 'function') {
        previousActive.focus();
      }
    };
  }, [certificate, onClose]);

  const fileSource = certificate?.fileUrl || certificate?.image || '';
  const isPdf = fileSource.toLowerCase().endsWith('.pdf');

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/75 backdrop-blur-sm p-4 sm:p-6"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 px-5 py-4 sm:px-6">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                  <span>{certificate.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{certificate.issuer}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{certificate.year}</span>
                </div>
                <h3
                  id="certificate-modal-title"
                  className="mt-1 font-serif text-lg sm:text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50"
                >
                  {certificate.title}
                </h3>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close certificate preview"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-600 hover:text-zinc-950 dark:hover:text-zinc-50 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:focus-visible:outline-zinc-100"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-5 sm:p-6 bg-zinc-50 dark:bg-zinc-900/50">
              {fileSource ? (
                isPdf ? (
                  <div className="space-y-4">
                    <iframe
                      src={fileSource}
                      title={certificate.title}
                      className="h-[60vh] w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white"
                    />
                    <div className="flex justify-end">
                      <a
                        href={fileSource}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 dark:bg-zinc-100 px-4 py-2 text-sm font-medium text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
                      >
                        Open PDF in New Tab
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                ) : (
                  <div className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
                    <img
                      src={fileSource}
                      alt={`${certificate.title} — ${certificate.issuer}`}
                      referrerPolicy="no-referrer"
                      className="max-h-[68vh] w-full object-contain mx-auto"
                    />
                  </div>
                )
              ) : (
                <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-6 py-14 text-center">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100">
                    <Award className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="font-serif text-lg font-semibold text-zinc-950 dark:text-zinc-100">
                    {certificate.title}
                  </p>
                  <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">
                    Issued by {certificate.issuer} · {certificate.year}
                  </p>
                  <p className="mt-4 max-w-md text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                    TODO: Add the certificate image or PDF URL to the{' '}
                    <code className="rounded bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 text-zinc-800 dark:text-zinc-200">
                      image
                    </code>{' '}
                    or{' '}
                    <code className="rounded bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 text-zinc-800 dark:text-zinc-200">
                      fileUrl
                    </code>{' '}
                    field in{' '}
                    <code className="rounded bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 text-zinc-800 dark:text-zinc-200">
                      src/data/portfolio.js
                    </code>{' '}
                    to render the document here.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
