'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { RatingStars } from '@/features/catalogue/product-detail/RatingStars';
import { fetchProductPage } from '@/lib/bff/catalogue/browser-client';

type CartLineProductMetaProps = {
  slug: string;
  inStock: boolean;
};

type LineMeta = {
  mrpLabel: string;
  discountLabel: string;
  dealBadge: string;
  saveLabel: string;
  emiLabel: string;
  modelLabel: string;
  ratingAverage: number | null;
  ratingCount: number;
  etaLabel: string;
  stockLabel: string;
  soldByLabel: string;
  sellerHref: string;
  returnsLabel: string;
};

/**
 * Loads PDP fields for a cart line so shoppers see the same merchandising
 * detail (rating, MRP, deal, delivery, seller) as on the product page.
 */
export function CartLineProductMeta({ slug, inStock }: CartLineProductMetaProps) {
  const [meta, setMeta] = useState<LineMeta | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    void (async () => {
      try {
        const page = await fetchProductPage(slug, controller.signal);
        setMeta({
          mrpLabel: page.product.mrpLabel ?? '',
          discountLabel: page.product.discountLabel ?? '',
          dealBadge: page.product.dealBadge ?? '',
          saveLabel: page.product.saveLabel ?? '',
          emiLabel: page.product.emiLabel ?? '',
          modelLabel: page.product.modelLabel ?? '',
          ratingAverage: page.rating?.average ?? null,
          ratingCount: page.rating?.count ?? 0,
          etaLabel: page.delivery?.etaLabel ?? '',
          stockLabel: page.delivery?.stockLabel ?? '',
          soldByLabel: page.soldByLabel ?? '',
          sellerHref: page.sellerHref ?? '',
          returnsLabel: page.delivery?.returnsLabel || page.returnPolicyLabel || '',
        });
      } catch {
        if (!controller.signal.aborted) setMeta(null);
      }
    })();
    return () => controller.abort();
  }, [slug]);

  const hasRating =
    typeof meta?.ratingAverage === 'number' &&
    Number.isFinite(meta.ratingAverage) &&
    meta.ratingAverage > 0;

  return (
    <div className="mt-1.5 space-y-1">
      {meta?.modelLabel ? (
        <p className="text-xs text-slate-500">{meta.modelLabel}</p>
      ) : null}

      {hasRating && meta ? (
        <div className="flex flex-wrap items-center gap-1">
          <RatingStars value={meta.ratingAverage!} />
          {meta.ratingCount > 0 ? (
            <span className="text-xs font-semibold text-[var(--brand-link)]">
              {meta.ratingCount.toLocaleString('en-IN')}
            </span>
          ) : (
            <span className="text-xs font-semibold text-slate-700">
              {meta.ratingAverage!.toFixed(1)}
            </span>
          )}
        </div>
      ) : null}

      {meta && (meta.discountLabel || meta.dealBadge) ? (
        <div className="flex flex-wrap items-center gap-1.5">
          {meta.discountLabel ? (
            <span className="rounded-sm bg-rose-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
              {meta.discountLabel}
            </span>
          ) : null}
          {meta.dealBadge ? (
            <span className="text-[11px] font-bold text-rose-600">{meta.dealBadge}</span>
          ) : null}
        </div>
      ) : null}

      {meta?.mrpLabel ? (
        <p className="text-xs text-slate-500">
          M.R.P.: <s>{meta.mrpLabel}</s>
          {meta.saveLabel ? (
            <span className="ml-2 font-semibold text-emerald-700">{meta.saveLabel}</span>
          ) : null}
        </p>
      ) : null}

      {meta?.emiLabel ? (
        <p className="text-xs font-semibold text-slate-700">{meta.emiLabel}</p>
      ) : null}

      <p
        className={`text-xs font-bold ${
          inStock ? 'text-emerald-700' : 'text-rose-600'
        }`}
      >
        {meta?.stockLabel
          ? meta.stockLabel
          : inStock
            ? 'In stock'
            : 'Currently unavailable'}
      </p>

      {meta?.etaLabel ? (
        <p className="text-xs leading-snug text-slate-700">
          {emphasizeGetItBy(meta.etaLabel)}
        </p>
      ) : null}

      {meta?.soldByLabel ? (
        <p className="text-xs text-slate-600">
          Sold by{' '}
          {meta.sellerHref ? (
            <Link
              href={meta.sellerHref}
              className="font-semibold text-[var(--brand-link)] hover:underline"
            >
              {meta.soldByLabel.replace(/^sold by\s+/i, '')}
            </Link>
          ) : (
            <span className="font-semibold text-slate-800">
              {meta.soldByLabel.replace(/^sold by\s+/i, '')}
            </span>
          )}
        </p>
      ) : null}

      {meta?.returnsLabel ? (
        <p className="text-xs text-slate-500">{meta.returnsLabel}</p>
      ) : null}
    </div>
  );
}

function emphasizeGetItBy(label: string) {
  const match = label.match(/^(Get it by\s+)(.+)$/i);
  if (!match) return label;
  return (
    <>
      {match[1]}
      <span className="font-bold text-slate-900">{match[2]}</span>
    </>
  );
}
