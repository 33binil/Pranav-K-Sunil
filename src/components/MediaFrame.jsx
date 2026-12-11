import { useState } from 'react';
import { Award, Briefcase } from 'lucide-react';

export function MediaFrame({
  src,
  alt,
  title,
  subtitle,
  variant = 'venture',
  aspectClass = 'aspect-[16/10]',
}) {
  const [hasError, setHasError] = useState(false);
  const showImage = Boolean(src) && !hasError;

  if (showImage) {
    return (
      <div
        className={`relative w-full ${aspectClass} overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800`}
      >
        <img
          src={src}
          alt={alt}
          width={800}
          height={500}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  const Icon = variant === 'certificate' ? Award : Briefcase;

  return (
    <div
      className={`relative w-full ${aspectClass} overflow-hidden rounded-xl bg-gradient-to-br from-[#F4F5F7] to-[#E6E8EC] dark:from-zinc-900 dark:to-zinc-800/80 border border-zinc-200/80 dark:border-zinc-800 flex flex-col justify-between p-5 sm:p-6 select-none`}
      role="img"
      aria-label={alt || title}
    >
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-40 dark:opacity-20"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={`grid-${variant}`}
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 28 0 L 0 0 0 28"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.6"
              className="text-zinc-300 dark:text-zinc-700"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${variant})`} />
      </svg>

      <div className="relative flex items-center justify-between gap-3">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200/90 dark:border-zinc-700 bg-white/90 dark:bg-zinc-950/80 text-zinc-900 dark:text-zinc-100 shadow-2xs">
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
        <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400 tabular-nums">
          {variant === 'certificate' ? 'Credential' : 'Active Initiative'}
        </span>
      </div>

      <div className="relative mt-auto pt-4">
        <p className="font-serif text-base sm:text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 line-clamp-2">
          {title}
        </p>
        {subtitle && (
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400 truncate">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
