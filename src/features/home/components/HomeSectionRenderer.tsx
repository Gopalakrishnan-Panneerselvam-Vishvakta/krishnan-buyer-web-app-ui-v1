import Link from 'next/link';
import type { ReactNode } from 'react';
import { MediaImage } from '@/components/media/MediaImage';
import { ScrollCarousel } from '@/components/commerce/ScrollCarousel';
import type { HomeMemberContext } from '@/features/home/types';
import type { ResolvedHomeProductCard, ResolvedHomeSection, ResolvedHomeSectionItem } from './resolved-types';

type SectionShellProps = {
  section: ResolvedHomeSection;
  children: ReactNode;
  tone?: 'muted' | 'white';
};

function SectionShell({ section, children, tone = 'muted' }: SectionShellProps) {
  return (
    <section
      aria-labelledby={`home-section-${section.id}`}
      className={tone === 'muted' ? 'bg-[var(--surface-muted)]' : 'bg-white'}
    >
      <div className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id={`home-section-${section.id}`} className="text-xl font-bold text-slate-900 sm:text-2xl">
              {section.title}
            </h2>
            {section.subtitle ? <p className="mt-1 text-sm text-slate-600">{section.subtitle}</p> : null}
          </div>
          {section.ctaHref && section.ctaLabel ? (
            <Link href={section.ctaHref} className="text-sm font-semibold text-[var(--brand-link)] hover:underline">
              {section.ctaLabel}
            </Link>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  );
}

function MiniProductChips({ products }: { products: ResolvedHomeProductCard[] }) {
  if (products.length === 0) return null;
  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {products.slice(0, 4).map((product) => (
        <Link
          key={product.id}
          href={product.href}
          className="flex items-center gap-2 rounded-full bg-white/90 px-2 py-1 pr-3 text-xs font-semibold text-slate-700 shadow-sm ring-1 ring-slate-200 transition hover:ring-[var(--brand-blue)]"
        >
          <span className="relative h-6 w-6 shrink-0 overflow-hidden rounded-full bg-slate-100">
            <MediaImage src={product.imageSrc} alt="" fill className="object-contain p-0.5" />
          </span>
          <span className="max-w-[8rem] truncate">{product.title}</span>
        </Link>
      ))}
    </div>
  );
}

/** shop_cards — grid of pastel merchandising cards, one per item. */
export function ShopCardsSection({ section }: { section: ResolvedHomeSection }) {
  return (
    <SectionShell section={section}>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {section.items.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            className="group flex flex-col overflow-hidden rounded-sm bg-white shadow-sm ring-1 ring-black/5 transition hover:shadow-md"
          >
            <div className="relative aspect-[4/3] bg-[var(--surface-muted)]">
              {item.imageSrc ? (
                <MediaImage
                  src={item.imageSrc}
                  alt=""
                  fill
                  className="object-cover transition duration-300 group-hover:scale-105"
                />
              ) : null}
              {item.badge ? (
                <span className="absolute left-2 top-2 rounded bg-[var(--brand-accent)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                  {item.badge}
                </span>
              ) : null}
            </div>
            <div className="p-4">
              <h3 className="text-sm font-bold text-slate-900 group-hover:text-[var(--brand-blue)]">
                {item.title}
              </h3>
              {item.subtitle ? <p className="mt-1 text-xs text-slate-600">{item.subtitle}</p> : null}
            </div>
          </Link>
        ))}
      </div>
    </SectionShell>
  );
}

/** department_strip — horizontal scroll of circular icon tiles. */
export function DepartmentStripSection({ section }: { section: ResolvedHomeSection }) {
  return (
    <SectionShell section={section}>
      <div className="rounded-sm bg-white p-4 shadow-sm ring-1 ring-black/5 sm:p-5">
        <ScrollCarousel ariaLabel={section.title}>
          {section.items.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              role="listitem"
              className="group flex w-[108px] shrink-0 flex-col items-center gap-2.5 text-center sm:w-[118px]"
            >
              <span className="relative h-[92px] w-[92px] overflow-hidden rounded-[1.75rem] bg-white shadow-[0_8px_20px_rgba(15,23,42,0.08)] ring-2 ring-slate-100 transition duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_14px_28px_rgba(10,90,168,0.18)] group-hover:ring-[var(--brand-accent)] sm:h-[100px] sm:w-[100px]">
                {item.imageSrc ? (
                  <MediaImage src={item.imageSrc} alt="" fill className="object-cover transition duration-300 group-hover:scale-110" />
                ) : null}
              </span>
              <span className="line-clamp-2 min-h-[2.4rem] text-xs font-bold leading-snug text-slate-800 group-hover:text-[var(--brand-blue)]">
                {item.title}
              </span>
            </Link>
          ))}
        </ScrollCarousel>
      </div>
    </SectionShell>
  );
}

/** trending — ranked horizontal carousel. */
export function TrendingSection({ section }: { section: ResolvedHomeSection }) {
  return (
    <SectionShell section={section}>
      <ScrollCarousel ariaLabel={section.title} className="rounded-sm bg-white p-4 shadow-sm ring-1 ring-black/5">
        {section.items.map((item, index) => (
          <Link
            key={item.id}
            href={item.href}
            role="listitem"
            className="group relative w-[168px] shrink-0 sm:w-[188px]"
          >
            <span className="absolute left-2 top-2 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-[var(--brand-blue)] text-xs font-bold text-white shadow-sm">
              #{index + 1}
            </span>
            {item.badge ? (
              <span className="absolute right-2 top-2 z-10 rounded bg-[var(--brand-accent)] px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                {item.badge}
              </span>
            ) : null}
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-gradient-to-b from-slate-100 to-slate-200 ring-1 ring-black/5">
              {item.imageSrc ? (
                <MediaImage src={item.imageSrc} alt="" fill className="object-contain p-3 pb-16 transition duration-300 group-hover:scale-105" />
              ) : null}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-transparent px-3 pb-3 pt-12">
                <h3 className="line-clamp-2 text-sm font-bold leading-snug text-white group-hover:underline">
                  {item.title}
                </h3>
                {item.subtitle ? <p className="mt-1 line-clamp-1 text-xs text-white/80">{item.subtitle}</p> : null}
              </div>
            </div>
          </Link>
        ))}
      </ScrollCarousel>
    </SectionShell>
  );
}

/** shop_by_room — grid of image tiles with label overlay. */
export function ShopByRoomSection({ section }: { section: ResolvedHomeSection }) {
  return (
    <SectionShell section={section} tone="white">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {section.items.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            className="group overflow-hidden rounded-sm bg-[var(--surface-muted)] ring-1 ring-black/5 transition hover:shadow-md"
          >
            <span className="relative block aspect-[4/3] overflow-hidden">
              {item.imageSrc ? (
                <MediaImage src={item.imageSrc} alt="" fill className="object-cover transition duration-300 group-hover:scale-105" />
              ) : null}
            </span>
            <span className="block bg-white px-2 py-2.5 text-center text-sm font-semibold text-slate-900 group-hover:text-[var(--brand-blue)]">
              {item.title}
            </span>
          </Link>
        ))}
      </div>
    </SectionShell>
  );
}

/** category_spotlight — large two-column banner tiles. */
export function CategorySpotlightSection({ section }: { section: ResolvedHomeSection }) {
  return (
    <SectionShell section={section} tone="white">
      <div className="grid gap-4 lg:grid-cols-2">
        {section.items.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            className="group relative min-h-[220px] overflow-hidden rounded-sm shadow-sm ring-1 ring-black/5 sm:min-h-[260px]"
          >
            {item.imageSrc ? (
              <MediaImage src={item.imageSrc} alt="" fill className="object-cover transition duration-500 group-hover:scale-[1.03]" />
            ) : null}
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/75 to-transparent" />
            <div className="relative z-10 flex h-full max-w-md flex-col justify-end p-6 sm:p-8">
              {item.badge ? (
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-accent)]">
                  {item.badge}
                </p>
              ) : null}
              <h3 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">{item.title}</h3>
              {item.subtitle ? <p className="mt-2 text-sm leading-6 text-white/85">{item.subtitle}</p> : null}
              <span className="mt-4 inline-flex w-fit rounded-full bg-white px-4 py-2 text-sm font-bold text-slate-900 transition group-hover:bg-slate-100">
                Shop now
              </span>
            </div>
          </Link>
        ))}
      </div>
    </SectionShell>
  );
}

/** shop_by_occasion — lifestyle journey cards with gradient overlay. */
export function ShopByOccasionSection({ section }: { section: ResolvedHomeSection }) {
  return (
    <SectionShell section={section}>
      <div className="grid gap-4 sm:grid-cols-2">
        {section.items.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            className="group relative min-h-[230px] overflow-hidden rounded-2xl shadow-[0_12px_30px_rgba(15,23,42,0.12)] ring-2 ring-white/80 transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,23,42,0.18)] sm:min-h-[250px]"
          >
            {item.imageSrc ? (
              <MediaImage src={item.imageSrc} alt="" fill className="object-cover transition duration-500 group-hover:scale-[1.05]" />
            ) : null}
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
            <div className="relative z-10 flex h-full max-w-md flex-col justify-between p-5 sm:p-6">
              {item.badge ? (
                <span className="inline-flex w-fit rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-slate-800 shadow-sm">
                  {item.badge}
                </span>
              ) : (
                <span />
              )}
              <div>
                <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">{item.title}</h3>
                {item.subtitle ? <p className="mt-2 text-sm leading-6 text-white/90">{item.subtitle}</p> : null}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </SectionShell>
  );
}

/** help_links — friendly support shortcut cards. */
export function HelpLinksSection({ section }: { section: ResolvedHomeSection }) {
  return (
    <SectionShell section={section}>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {section.items.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            className="group flex items-start gap-3.5 rounded-sm bg-white p-4 shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md hover:ring-[var(--brand-blue)]/25"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--brand-blue)]/10 text-sm font-bold text-[var(--brand-blue)] transition group-hover:bg-[var(--brand-blue)] group-hover:text-white">
              ?
            </span>
            <span className="min-w-0">
              <span className="block font-bold text-slate-900 group-hover:text-[var(--brand-blue)]">{item.title}</span>
              {item.subtitle ? <span className="mt-0.5 block text-sm leading-5 text-slate-600">{item.subtitle}</span> : null}
            </span>
          </Link>
        ))}
      </div>
    </SectionShell>
  );
}

/** savings_band — promotional band; falls back to member-aware copy when items are absent. */
export function SavingsBandSection({
  section,
  member,
}: {
  section: ResolvedHomeSection;
  member: HomeMemberContext | null;
}) {
  return (
    <section aria-labelledby={`home-section-${section.id}`} className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-rose-50 via-amber-50 to-teal-50" aria-hidden />
      <div className="relative z-10 py-8 sm:py-10">
        <div className="overflow-hidden rounded-2xl bg-white/80 shadow-[0_16px_40px_rgba(15,23,42,0.08)] ring-1 ring-rose-100/80 backdrop-blur-sm">
          <div className="grid gap-0 p-6 sm:p-8 lg:grid-cols-[1.2fr_1fr] lg:p-9">
            <div className="space-y-3">
              <h2 id={`home-section-${section.id}`} className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                {section.title}
              </h2>
              {section.subtitle ? <p className="max-w-md text-sm leading-6 text-slate-600">{section.subtitle}</p> : null}
              {section.ctaHref && section.ctaLabel ? (
                <Link
                  href={member ? '/account' : section.ctaHref}
                  className="inline-flex items-center justify-center rounded-full bg-[var(--brand-accent)] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[var(--brand-accent-dark)]"
                >
                  {member ? 'Open your account' : section.ctaLabel}
                </Link>
              ) : null}
            </div>
            <div className="grid grid-cols-2 gap-3 pt-4 lg:pt-0">
              {section.items.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <p className="text-sm font-bold text-slate-900">{item.title}</p>
                  {item.subtitle ? <p className="mt-1 text-xs leading-5 text-slate-600">{item.subtitle}</p> : null}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** story_band — emotional brand story with promise cards. */
export function StoryBandSection({ section }: { section: ResolvedHomeSection }) {
  return (
    <section aria-labelledby={`home-section-${section.id}`} className="relative overflow-hidden bg-white">
      <div className="relative z-10 py-10 sm:py-12">
        <div className="mx-auto max-w-4xl text-center">
          <h2 id={`home-section-${section.id}`} className="text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {section.title}
          </h2>
          {section.subtitle ? (
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">{section.subtitle}</p>
          ) : null}
        </div>

        {section.items.length > 0 ? (
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {section.items.map((item) => (
              <div key={item.id} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-100 transition hover:-translate-y-0.5 hover:shadow-md">
                <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                {item.subtitle ? <p className="mt-2 text-sm leading-6 text-slate-600">{item.subtitle}</p> : null}
              </div>
            ))}
          </div>
        ) : null}

        {section.ctaHref && section.ctaLabel ? (
          <div className="mt-8 flex justify-center">
            <Link
              href={section.ctaHref}
              className="inline-flex items-center justify-center rounded-full bg-[var(--brand-blue)] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[var(--brand-blue-dark)]"
            >
              {section.ctaLabel}
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}

// MiniProductChips is available for kinds that want to surface nested products
// (e.g. trending/shop_cards items authored with `productIds`) without a full rail.
export { MiniProductChips };
export type { ResolvedHomeSection, ResolvedHomeSectionItem };
