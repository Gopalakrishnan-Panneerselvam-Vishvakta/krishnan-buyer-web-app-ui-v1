import Link from 'next/link';

type DependencyErrorStateProps = {
  title?: string;
  detail?: string;
  retryHref?: string;
  retryLabel?: string;
};

/**
 * Friendly, on-brand fallback for a failed BFF dependency call — distinct
 * from a legitimate "zero results" state, which renders its own empty copy.
 */
export function DependencyErrorState({
  title = "We couldn't load this right now",
  detail = 'Something on our end hiccuped. Please try again in a moment.',
  retryHref,
  retryLabel = 'Try again',
}: DependencyErrorStateProps) {
  return (
    <section
      role="alert"
      className="rounded-3xl bg-gradient-to-br from-rose-50 via-white to-amber-50 p-8 text-center ring-1 ring-rose-100 sm:p-10"
    >
      <p className="text-3xl" aria-hidden>
        🌤️
      </p>
      <h2 className="mt-3 text-lg font-bold text-slate-900">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">{detail}</p>
      {retryHref ? (
        <Link
          href={retryHref}
          className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-[var(--brand-blue)] px-5 text-sm font-bold text-white shadow-sm transition hover:bg-[var(--brand-blue-dark)]"
        >
          {retryLabel}
        </Link>
      ) : null}
    </section>
  );
}
