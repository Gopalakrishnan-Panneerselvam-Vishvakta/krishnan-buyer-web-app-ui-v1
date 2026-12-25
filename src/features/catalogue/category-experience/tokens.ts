/** Shared Tailwind class helpers for category experience layouts. */
export const ceTokens = {
  section: 'space-y-[var(--ce-section-gap)]',
  sectionHeading: 'text-xl font-bold tracking-tight text-slate-900 sm:text-2xl',
  sectionSubtitle: 'mt-1 text-sm text-slate-500',
  card:
    'overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-black/5 transition hover:shadow-md hover:ring-[var(--brand-blue)]/25',
  cardMedia: 'relative aspect-[var(--ce-card-ratio)] bg-slate-100',
  chip:
    'inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white py-1.5 pl-1.5 pr-3.5 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-[var(--brand-blue)] hover:text-[var(--brand-blue)]',
  eyebrow: 'text-[length:var(--ce-eyebrow-size)] font-semibold uppercase tracking-widest text-[var(--brand-blue)]',
  pageTitle: 'text-[length:var(--ce-heading-size)] font-bold tracking-tight text-slate-900',
  introText: 'mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base',
} as const;
