'use client';

import { useState } from 'react';
import type { ProductOfferView } from '@/lib/bff/catalogue/types';

const VISIBLE_COUNT = 4;

type AvailableOffersProps = {
  offers: ProductOfferView[];
};

/**
 * Compact offers rail directly under the buy box — divided rows, T&C links,
 * and an expander for additional bank/EMI offers.
 */
export function AvailableOffers({ offers }: AvailableOffersProps) {
  const [expanded, setExpanded] = useState(false);

  if (offers.length === 0) return null;

  const visible = expanded ? offers : offers.slice(0, VISIBLE_COUNT);
  const hiddenCount = offers.length - VISIBLE_COUNT;

  return (
    <section
      aria-labelledby="pdp-offers-title"
      className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200/70"
    >
      <h2
        id="pdp-offers-title"
        className="flex items-center gap-2 border-b border-slate-100 pb-2 text-sm font-bold text-slate-900"
      >
        <TagIcon />
        Available offers
      </h2>
      <ul className="divide-y divide-slate-100">
        {visible.map((offer) => (
          <li key={offer.id} className="py-2.5">
            <div className="mb-1 flex items-center gap-2">
              <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-emerald-700">
                {offer.kind === 'other' ? 'Offer' : offer.kind}
              </span>
              {offer.offerCount > 0 ? (
                <span className="text-[10px] font-semibold text-slate-400">
                  {offer.offerCount} offer{offer.offerCount === 1 ? '' : 's'}
                </span>
              ) : null}
            </div>
            <p className="text-[11px] leading-relaxed text-slate-600">
              <span className="font-bold text-slate-900">{offer.title}</span>{' '}
              {offer.description}{' '}
              <button
                type="button"
                className="font-semibold text-[var(--brand-link)] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-blue)]"
              >
                T&amp;C
              </button>
            </p>
          </li>
        ))}
      </ul>
      {hiddenCount > 0 ? (
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="mt-2 text-[11px] font-bold text-[var(--brand-link)] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-blue)]"
        >
          {expanded
            ? 'View fewer offers'
            : `View ${hiddenCount} more offer${hiddenCount > 1 ? 's' : ''}`}
        </button>
      ) : null}
    </section>
  );
}

function TagIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-4 w-4 text-emerald-600" aria-hidden>
      <path d="M3 3h6l8 8-6 6-8-8V3z" />
      <circle cx="7" cy="7" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
