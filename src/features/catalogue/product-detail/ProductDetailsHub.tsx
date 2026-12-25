'use client';

import { useMemo, useState } from 'react';
import type {
  ProductDetailSectionView,
  ProductFeatureView,
  ProductSpecGroupView,
  ProductSpecRowView,
} from '@/lib/bff/catalogue/types';

type ProductDetailsHubProps = {
  sections: ProductDetailSectionView[];
  features: ProductFeatureView[];
  specGroups: ProductSpecGroupView[];
  description: string;
};

type HubTab = {
  id: string;
  label: string;
  kind: 'overview' | 'features' | 'section';
  section?: ProductDetailSectionView;
  rows?: ProductSpecRowView[];
};

function normalizeLabel(label: string): string {
  return label.trim().toLowerCase().replace(/\s+/g, ' ');
}

/**
 * Product-details surface styled like home editorial bands:
 * soft wash, pill tabs, white merchandising cards — not cartoon chrome.
 */
export function ProductDetailsHub({
  sections,
  features,
  specGroups,
  description,
}: ProductDetailsHubProps) {
  const tabs = useMemo(() => {
    const covered = new Set<string>();
    for (const section of sections) {
      for (const row of section.rows) {
        covered.add(normalizeLabel(row.label));
      }
    }

    const overviewRows = specGroups
      .flatMap((group) => group.rows)
      .filter((row) => !covered.has(normalizeLabel(row.label)));

    const next: HubTab[] = [];
    if (overviewRows.length > 0 || description) {
      next.push({
        id: 'overview',
        label: 'Overview',
        kind: 'overview',
        rows: overviewRows,
      });
    }
    if (features.length > 0) {
      next.push({ id: 'features', label: 'Features', kind: 'features' });
    }
    for (const section of sections) {
      next.push({
        id: section.id,
        label: shortenTabLabel(section.title),
        kind: 'section',
        section,
      });
    }
    return next;
  }, [sections, features, specGroups, description]);

  const [activeId, setActiveId] = useState(tabs[0]?.id ?? '');
  const active = tabs.find((tab) => tab.id === activeId) ?? tabs[0];

  if (tabs.length === 0) return null;

  return (
    <section
      id="pdp-extended-details"
      aria-labelledby="pdp-extended-details-title"
      className="scroll-mt-28"
    >
      <div className="relative overflow-hidden rounded-sm bg-gradient-to-br from-sky-50 via-white to-teal-50/80 shadow-sm ring-1 ring-black/5">
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <span className="absolute -left-10 top-6 h-36 w-36 rounded-full bg-sky-200/35 blur-3xl" />
          <span className="absolute right-0 top-16 h-44 w-44 rounded-full bg-teal-200/30 blur-3xl" />
          <span className="absolute bottom-0 left-1/3 h-28 w-28 rounded-full bg-[var(--brand-accent)]/15 blur-3xl" />
        </div>

        <div className="relative z-10 px-4 py-6 sm:px-5 sm:py-7 lg:px-6">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-r-full bg-[var(--brand-blue)] py-1 pl-3.5 pr-3 text-[11px] font-bold uppercase tracking-[0.18em] text-white shadow-sm">
                  Know the piece
                </span>
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--brand-accent)]">
                  Specs · features · care
                </span>
              </div>
              <h2
                id="pdp-extended-details-title"
                className="mt-2.5 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl"
              >
                Product details
              </h2>
              <p className="mt-1.5 text-sm leading-6 text-slate-600">
                Measurements, materials, and the little things that make living with it easier — in
                one calm place.
              </p>
            </div>
            <p className="text-xs font-semibold text-slate-500">
              <span className="font-bold text-[var(--brand-blue)]">{tabs.length} sections</span> to
              explore
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Product detail sections"
            className="mb-4 flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {tabs.map((tab) => {
              const selected = tab.id === active?.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`pdp-tab-${tab.id}`}
                  aria-selected={selected}
                  aria-controls={`pdp-panel-${tab.id}`}
                  onClick={() => setActiveId(tab.id)}
                  className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-blue)] ${
                    selected
                      ? 'bg-[var(--brand-blue)] text-white shadow-sm'
                      : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {active ? (
            <div
              role="tabpanel"
              id={`pdp-panel-${active.id}`}
              aria-labelledby={`pdp-tab-${active.id}`}
              className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-black/5 sm:p-5"
            >
              {active.kind === 'overview' ? (
                <OverviewPanel rows={active.rows ?? []} description={description} />
              ) : null}
              {active.kind === 'features' ? <FeaturesPanel features={features} /> : null}
              {active.kind === 'section' && active.section ? (
                <SectionPanel section={active.section} />
              ) : null}
            </div>
          ) : null}
        </div>
      </div>

      <span id="pdp-info-title" className="sr-only">
        Product information
      </span>
    </section>
  );
}

function OverviewPanel({
  rows,
  description,
}: {
  rows: ProductSpecRowView[];
  description: string;
}) {
  return (
    <div className="space-y-5">
      {description ? (
        <div className="relative overflow-hidden rounded-sm bg-gradient-to-r from-slate-50 via-white to-sky-50/80 px-4 py-3.5 ring-1 ring-slate-100">
          <div
            className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-[var(--brand-blue)]/8 via-transparent to-transparent"
            aria-hidden
          />
          <p className="relative text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--brand-accent)]">
            In short
          </p>
          <p className="relative mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-700">
            {description}
          </p>
        </div>
      ) : null}
      {rows.length > 0 ? (
        <div>
          <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
            Key facts
          </p>
          <SpecTable rows={rows} />
        </div>
      ) : null}
      {!description && rows.length === 0 ? (
        <p className="text-sm text-slate-500">No additional overview details for this product.</p>
      ) : null}
    </div>
  );
}

function FeaturesPanel({ features }: { features: ProductFeatureView[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {features.map((feature, index) => (
        <li
          key={feature.id}
          className="group rounded-xl bg-[var(--surface-muted)]/80 p-4 ring-1 ring-black/5 transition duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_14px_26px_rgba(15,23,42,0.08)]"
        >
          <div className="flex gap-3">
            <span
              aria-hidden
              className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[1rem] text-sm font-bold text-white shadow-sm ${
                FEATURE_BADGE[index % FEATURE_BADGE.length]
              }`}
            >
              {String(index + 1).padStart(2, '0')}
            </span>
            <div>
              <h3 className="text-sm font-bold text-slate-900 group-hover:text-[var(--brand-blue)]">
                {feature.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{feature.body}</p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

function SectionPanel({ section }: { section: ProductDetailSectionView }) {
  return (
    <div id={`pdp-detail-${section.id}`} className="space-y-4">
      <div>
        <h3 className="text-lg font-bold text-slate-900">{section.title}</h3>
        {section.body ? (
          <p className="mt-1 text-sm leading-relaxed text-slate-600">{section.body}</p>
        ) : null}
      </div>
      {section.rows.length > 0 ? <SpecTable rows={section.rows} /> : null}
      {section.items.length > 0 ? (
        <ul className="grid gap-2 sm:grid-cols-2">
          {section.items.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 rounded-xl bg-[var(--surface-muted)]/70 px-3.5 py-2.5 text-sm text-slate-700 ring-1 ring-black/5"
            >
              <span
                aria-hidden
                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand-accent)]"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function SpecTable({ rows }: { rows: ProductSpecRowView[] }) {
  return (
    <dl className="overflow-hidden rounded-xl bg-white ring-1 ring-black/5">
      {rows.map((row, index) => (
        <div
          key={`${row.label}-${index}`}
          className={`grid grid-cols-[minmax(7rem,1.15fr)_minmax(0,2fr)] gap-4 px-4 py-3 text-sm sm:px-5 ${
            index % 2 === 0 ? 'bg-[var(--surface-muted)]/60' : 'bg-white'
          } ${index > 0 ? 'border-t border-slate-100' : ''}`}
        >
          <dt className="font-semibold text-slate-500">{row.label}</dt>
          <dd className="font-semibold text-slate-900">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}

const FEATURE_BADGE = [
  'bg-[var(--brand-blue)]',
  'bg-[var(--brand-accent)]',
  'bg-slate-800',
  'bg-sky-600',
] as const;

function shortenTabLabel(title: string): string {
  const map: Record<string, string> = {
    Measurements: 'Measurements',
    'Item details and Styles': 'Styles',
    'Features and Specs': 'Specs',
    'Materials and care': 'Materials',
    'User guide': 'Guide',
  };
  return map[title] ?? title;
}
