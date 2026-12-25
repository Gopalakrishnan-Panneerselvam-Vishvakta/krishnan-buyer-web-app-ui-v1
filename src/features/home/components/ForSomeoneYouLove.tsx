'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { MediaImage } from '@/components/media/MediaImage';

export type GiftGuideProduct = {
  id: string;
  title: string;
  brand: string;
  href: string;
  priceLabel: string;
  imageSrc: string;
};

export type GiftGuideTheme = {
  id: string;
  label: string;
  description: string;
  href: string;
  imageSrc: string;
  products: GiftGuideProduct[];
  groupLabels?: string[];
};

export type GiftGuideSectionData = {
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  themes: GiftGuideTheme[];
};

type ForSomeoneYouLoveProps = {
  guide: GiftGuideSectionData;
};

const DEFAULT_GROUP_LABELS = ['Soft picks', 'Warm finds', 'Quiet comfort', 'Wrap-ready'];
const PRODUCTS_PER_GROUP = 4;
const GROUP_COUNT = 4;

function chunkProducts(products: GiftGuideProduct[], groupLabels: string[]) {
  return Array.from({ length: GROUP_COUNT }, (_, index) => {
    const start = index * PRODUCTS_PER_GROUP;
    return {
      label: groupLabels[index] ?? DEFAULT_GROUP_LABELS[index] ?? `Picks ${index + 1}`,
      products: products.slice(start, start + PRODUCTS_PER_GROUP),
    };
  }).filter((group) => group.products.length > 0);
}

export function ForSomeoneYouLove({ guide }: ForSomeoneYouLoveProps) {
  const themes = guide.themes;
  const [activeId, setActiveId] = useState(themes[0]?.id ?? '');
  const activeTheme = themes.find((theme) => theme.id === activeId) ?? themes[0];

  const groups = useMemo(() => {
    if (!activeTheme) return [];
    const labels =
      activeTheme.groupLabels && activeTheme.groupLabels.length > 0
        ? activeTheme.groupLabels
        : DEFAULT_GROUP_LABELS;
    return chunkProducts(activeTheme.products, labels);
  }, [activeTheme]);

  if (!themes.length || !activeTheme) {
    return null;
  }

  return (
    <section
      aria-labelledby="gift-guide-heading"
      className="relative overflow-hidden bg-gradient-to-br from-rose-50 via-white to-amber-50"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <span className="absolute -left-10 top-8 h-40 w-40 rounded-full bg-rose-200/40 blur-3xl" />
        <span className="absolute right-0 top-20 h-48 w-48 rounded-full bg-amber-200/35 blur-3xl" />
        <span className="absolute bottom-0 left-1/3 h-32 w-32 rounded-full bg-teal-200/25 blur-3xl" />
      </div>

      <div className="relative z-10 px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-accent)]">
              {guide.eyebrow}
            </p>
            <h2
              id="gift-guide-heading"
              className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
            >
              {guide.title}
            </h2>
            <p className="mt-1.5 text-sm leading-6 text-slate-600">{guide.subtitle}</p>
          </div>
          <Link
            href={guide.ctaHref}
            className="inline-flex items-center rounded-full bg-[var(--brand-blue)] px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-[var(--brand-blue-dark)]"
          >
            {guide.ctaLabel} →
          </Link>
        </div>

        <div
          role="tablist"
          aria-label="Gift themes"
          className="mb-5 flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {themes.map((theme) => {
            const selected = theme.id === activeTheme.id;
            return (
              <button
                key={theme.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(theme.id)}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${
                  selected
                    ? 'bg-[var(--brand-blue)] text-white shadow-sm'
                    : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50'
                }`}
              >
                {theme.label}
              </button>
            );
          })}
        </div>

        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-slate-900">{activeTheme.label}</h3>
            <p className="mt-0.5 text-sm text-slate-600">{activeTheme.description}</p>
          </div>
          <Link
            href={activeTheme.href}
            className="text-sm font-bold text-[var(--brand-link)] transition hover:text-[var(--brand-blue)]"
          >
            Browse this mood →
          </Link>
        </div>

        {/* 4 split panels × 4 compact products = 16 in the same footprint */}
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {groups.map((group) => (
            <article
              key={`${activeTheme.id}-${group.label}`}
              className="rounded-xl bg-white p-3 shadow-sm ring-1 ring-black/5"
            >
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">
                  {group.label}
                </h4>
                <span className="text-[10px] font-semibold text-slate-400">
                  {group.products.length} picks
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {group.products.map((product, index) => (
                  <Link
                    key={`${activeTheme.id}-${group.label}-${product.id}-${index}`}
                    href={product.href}
                    className="group flex min-w-0 flex-col overflow-hidden rounded-lg bg-slate-50/80 ring-1 ring-slate-100 transition hover:bg-white hover:ring-[var(--brand-accent)]/40"
                  >
                    <div className="relative aspect-[5/4] bg-gradient-to-br from-slate-50 to-rose-50/30">
                      <MediaImage
                        src={product.imageSrc}
                        alt={product.title}
                        fill
                        className="object-contain p-1.5 transition duration-300 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col gap-0.5 p-2">
                      <p className="line-clamp-2 text-[11px] font-semibold leading-snug text-slate-900">
                        {product.title}
                      </p>
                      <p className="mt-auto text-[11px] font-bold text-[var(--brand-blue)]">
                        {product.priceLabel}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
