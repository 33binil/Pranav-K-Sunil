import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

export function LoadingScreen({ name, subtitle, location, preloadSrc, onComplete }) {
  const prefersReducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(prefersReducedMotion ? 100 : 0);

  useEffect(() => {
    if (prefersReducedMotion) {
      const quickTimer = window.setTimeout(() => {
        onComplete();
      }, 150);
      return () => window.clearTimeout(quickTimer);
    }

    let cancelled = false;
    let rafId = null;
    const minDuration = 1150;
    const startTime = performance.now();
    let assetsReady = false;

    const preloadImage = preloadSrc
      ? new Promise((resolve) => {
          const img = new window.Image();
          img.onload = resolve;
          img.onerror = resolve;
          img.src = preloadSrc;
        })
      : Promise.resolve();

    const fontsReady =
      typeof document !== 'undefined' && document.fonts?.ready
        ? document.fonts.ready.catch(() => undefined)
        : Promise.resolve();

    Promise.all([preloadImage, fontsReady]).then(() => {
      assetsReady = true;
    });

    const safetyTimeout = window.setTimeout(() => {
      assetsReady = true;
    }, 2400);

    const tick = (now) => {
      if (cancelled) return;
      const elapsed = now - startTime;
      const timeProgress = Math.min(elapsed / minDuration, 1);
      // Ease out cubic for smooth natural deceleration near 100%
      const eased = 1 - Math.pow(1 - timeProgress, 3);
      const capped = assetsReady ? eased : Math.min(eased, 0.92);
      const nextPercent = Math.round(capped * 100);

      setProgress(nextPercent);

      if (timeProgress >= 1 && assetsReady) {
        window.setTimeout(() => {
          if (!cancelled) onComplete();
        }, 180);
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      window.clearTimeout(safetyTimeout);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [onComplete, prefersReducedMotion, preloadSrc]);

  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-label={`Loading ${name} portfolio`}
      initial={{ opacity: 1, y: 0 }}
      exit={
        prefersReducedMotion
          ? { opacity: 0 }
          : {
              y: '-100%',
              transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
            }
      }
      className="fixed inset-0 z-50 flex flex-col justify-between bg-white text-zinc-950 dark:bg-zinc-950 dark:text-zinc-100 px-6 py-8 sm:px-10 sm:py-10"
    >
      <div
        aria-hidden="true"
        className="bg-grain pointer-events-none fixed inset-0 z-0 opacity-[0.025] dark:opacity-[0.035]"
      />

      {/* Top row: subtle location and skip action */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1840px] items-center justify-between gap-4">
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-xs sm:text-sm font-medium text-zinc-500 dark:text-zinc-400 truncate"
        >
          {location}
        </motion.p>

        <motion.button
          type="button"
          onClick={onComplete}
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35, delay: 0.15 }}
          whileHover={prefersReducedMotion ? undefined : { y: -1 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
          className="inline-flex min-h-[40px] items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 bg-[#F6F7F9] dark:bg-zinc-900 px-4 py-2 text-xs sm:text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-600 hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:focus-visible:outline-zinc-100"
        >
          Skip
        </motion.button>
      </div>

      {/* Center focal lockup & progress indicator */}
      <div className="relative z-10 mx-auto flex w-full max-w-xl flex-col items-center text-center">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-[#F6F7F9] dark:bg-zinc-900 shadow-2xs"
        >
          <span className="font-serif text-xl font-semibold text-zinc-950 dark:text-zinc-50">
            P
          </span>
        </motion.div>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-zinc-950 dark:text-zinc-50"
        >
          {name}
        </motion.p>

        {subtitle && (
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-2 text-xs sm:text-sm font-medium text-zinc-500 dark:text-zinc-400"
          >
            {subtitle}
          </motion.p>
        )}

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 w-full max-w-xs sm:max-w-sm"
        >
          <div className="mb-2 flex items-center justify-between text-xs font-medium text-zinc-500 dark:text-zinc-400">
            <span>Loading portfolio</span>
            <span className="tabular-nums text-zinc-900 dark:text-zinc-100">{progress}%</span>
          </div>

          <div
            role="progressbar"
            aria-label="Page loading progress"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
            className="h-[2px] w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800"
          >
            <div
              style={{ transform: `scaleX(${progress / 100})`, transformOrigin: 'left center' }}
              className="h-full w-full bg-zinc-950 dark:bg-zinc-100 transition-transform duration-75 ease-out"
            />
          </div>
        </motion.div>
      </div>

      {/* Bottom editorial footer line */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1840px] items-center justify-center">
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.25 }}
          className="text-xs text-zinc-400 dark:text-zinc-500"
        >
          Entrepreneurship · Education · Youth Empowerment
        </motion.p>
      </div>
    </motion.div>
  );
}
