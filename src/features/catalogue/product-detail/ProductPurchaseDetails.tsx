import Link from 'next/link';
import type {
  ProductOtherSellerView,
  ProductPaymentSecurityView,
  ProductReplacementPolicyView,
  ProductServiceSupportView,
} from '@/lib/bff/catalogue/types';

/** Sellers to show in the comparison card (excludes the current fulfilling seller). */
export function visibleOtherSellers(
  sellers: ProductOtherSellerView[],
  currentSellerLabel = '',
): ProductOtherSellerView[] {
  const current = currentSellerLabel.trim().toLowerCase();
  return sellers.filter((seller) => {
    const name = seller.sellerName.trim().toLowerCase();
    if (!name) return false;
    if (!current) return true;
    return (
      name !== current &&
      !current.includes(name) &&
      !name.includes(current.replace(/^sold by\s+/i, ''))
    );
  });
}

export function PaymentSecurityCard({
  security,
}: {
  security: ProductPaymentSecurityView;
}) {
  return (
    <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200/70">
      <h2 className="flex items-center gap-2 text-sm font-bold text-slate-950">
        <LockIcon />
        {security.title}
      </h2>
      <p className="mt-2 text-xs leading-5 text-slate-600">{security.description}</p>
    </section>
  );
}

export function OtherSellersCard({
  sellers,
  productTitle = '',
  currentSellerLabel = '',
}: {
  sellers: ProductOtherSellerView[];
  /** Same product title — clarifies these offers are for this exact item. */
  productTitle?: string;
  /** Exclude the currently selected fulfilling seller when listed again. */
  currentSellerLabel?: string;
}) {
  const uniqueSellers = visibleOtherSellers(sellers, currentSellerLabel);

  if (uniqueSellers.length === 0) return null;

  return (
    <section
      aria-labelledby="pdp-other-sellers-title"
      className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200/70 sm:p-5"
    >
      <h2 id="pdp-other-sellers-title" className="text-sm font-bold text-slate-950">
        Other sellers on Eythal
      </h2>
      {productTitle ? (
        <p className="mt-1.5 text-[11px] leading-4 text-slate-500">
          Same product · {productTitle}
        </p>
      ) : (
        <p className="mt-1.5 text-[11px] leading-4 text-slate-500">
          Same product from other verified sellers
        </p>
      )}
      <ul className="mt-3 divide-y divide-slate-100">
        {uniqueSellers.map((seller) => (
          <li key={`${seller.sellerName}-${seller.priceLabel}`} className="py-3 first:pt-0 last:pb-0">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-900">{seller.sellerName}</p>
                {seller.deliveryLabel ? (
                  <p className="mt-0.5 text-[11px] leading-4 text-slate-500">{seller.deliveryLabel}</p>
                ) : null}
              </div>
              <div className="shrink-0 text-right">
                <p className="text-sm font-bold text-slate-950">{seller.priceLabel}</p>
                {seller.href ? (
                  <Link
                    href={seller.href}
                    className="mt-0.5 inline-block text-[11px] font-bold text-[var(--brand-link)] hover:underline"
                  >
                    View offer
                  </Link>
                ) : (
                  <p className="mt-0.5 text-[11px] font-semibold text-slate-400">Same item</p>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ServiceSupportSection({
  service,
}: {
  service: ProductServiceSupportView;
}) {
  return (
    <section
      id="pdp-service-support"
      aria-labelledby="pdp-service-title"
      className="scroll-mt-28 rounded-2xl bg-white p-5 ring-1 ring-slate-200/80 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-sky-600">
            Services available
          </p>
          <h2 id="pdp-service-title" className="mt-1 text-xl font-bold text-slate-950">
            {service.title}
          </h2>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-bold ring-1 ${
            service.installationAvailable
              ? 'bg-emerald-50 text-emerald-700 ring-emerald-200'
              : 'bg-slate-50 text-slate-600 ring-slate-200'
          }`}
        >
          {service.installationAvailable ? 'Installation available' : 'Support available'}
        </span>
      </div>
      <p className="mt-3 text-sm leading-6 text-slate-600">{service.summary}</p>
      {service.items.length > 0 ? (
        <ul className="mt-4 grid gap-2 text-sm text-slate-700 md:grid-cols-2">
          {service.items.map((item) => (
            <li key={item} className="flex gap-2 rounded-lg bg-sky-50/60 p-3">
              <span className="font-bold text-sky-600" aria-hidden>✓</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}

export function ReplacementPolicySection({
  policy,
}: {
  policy: ProductReplacementPolicyView;
}) {
  return (
    <section
      aria-labelledby="pdp-replacement-title"
      className="rounded-2xl bg-white p-5 ring-1 ring-slate-200/80 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="pdp-replacement-title" className="text-xl font-bold text-slate-950">
          {policy.title}
        </h2>
        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-200">
          {policy.periodLabel}
        </span>
      </div>

      {policy.rows.length > 0 ? (
        <div className="mt-4 overflow-hidden rounded-xl ring-1 ring-slate-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3 font-bold">Replacement reason</th>
                <th className="px-4 py-3 font-bold">Period</th>
                <th className="hidden px-4 py-3 font-bold md:table-cell">Policy</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {policy.rows.map((row) => (
                <tr key={row.reason}>
                  <td className="px-4 py-3 font-semibold text-slate-900">{row.reason}</td>
                  <td className="px-4 py-3 text-slate-600">{row.periodLabel}</td>
                  <td className="hidden px-4 py-3 text-slate-600 md:table-cell">{row.policy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      <div className="mt-4 grid gap-3 text-sm leading-6 text-slate-600 md:grid-cols-2">
        {policy.verification ? (
          <p className="rounded-xl bg-amber-50/70 p-4">
            <span className="block font-bold text-slate-900">Replacement verification</span>
            {policy.verification}
          </p>
        ) : null}
        {policy.instructions ? (
          <p className="rounded-xl bg-slate-50 p-4">
            <span className="block font-bold text-slate-900">Before pickup or inspection</span>
            {policy.instructions}
          </p>
        ) : null}
      </div>
    </section>
  );
}

export function PackageContentsSection({
  items,
  reportIssueHref,
}: {
  items: string[];
  reportIssueHref: string;
}) {
  if (items.length === 0 && !reportIssueHref) return null;
  return (
    <section
      aria-labelledby="pdp-package-title"
      className="rounded-2xl bg-white p-5 ring-1 ring-slate-200/80 sm:p-6"
    >
      <h2 id="pdp-package-title" className="text-xl font-bold text-slate-950">
        What&apos;s in the box
      </h2>
      {items.length > 0 ? (
        <ul className="mt-3 grid gap-2 text-sm text-slate-700 sm:grid-cols-2">
          {items.map((item) => (
            <li key={item} className="flex gap-2">
              <span className="text-[var(--brand-blue)]" aria-hidden>•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : null}
      {reportIssueHref ? (
        <Link
          href={reportIssueHref}
          className="mt-4 inline-block text-sm font-bold text-[var(--brand-link)] hover:underline"
        >
          Report an issue with this product
        </Link>
      ) : null}
    </section>
  );
}

function LockIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      className="h-4 w-4 text-emerald-600"
      aria-hidden
    >
      <rect x="4" y="9" width="12" height="8" rx="2" />
      <path d="M7 9V6.5a3 3 0 0 1 6 0V9" />
    </svg>
  );
}
