import Link from 'next/link';
import type { ProductShipperSummaryView } from '@/lib/bff/catalogue/types';

type ShipperInfoSectionProps = {
  shipper: ProductShipperSummaryView;
};

/**
 * PDP shipper card — soft seafoam metrics, easy to trust.
 */
export function ShipperInfoSection({ shipper }: ShipperInfoSectionProps) {
  const hasRating = shipper.ratingCount > 0 && shipper.ratingAverage > 0;
  const metrics = [
    shipper.onTimeDeliveryPercent > 0
      ? { label: 'On-time delivery', value: `${shipper.onTimeDeliveryPercent}%` }
      : null,
    shipper.orderFulfillmentPercent > 0
      ? { label: 'Order fulfilment', value: `${shipper.orderFulfillmentPercent}%` }
      : null,
  ].filter((item): item is { label: string; value: string } => item !== null);

  return (
    <section
      aria-labelledby="pdp-shipper-title"
      className="flex h-full flex-col rounded-xl bg-white/90 p-5 shadow-sm ring-1 ring-teal-100/70 backdrop-blur-sm"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-teal-700/70">
            Shipper information
          </p>
          <h2 id="pdp-shipper-title" className="mt-1 text-base font-bold text-slate-900">
            {shipper.href ? (
              <Link href={shipper.href} className="hover:text-teal-800 hover:underline">
                {shipper.name}
              </Link>
            ) : (
              shipper.name
            )}
          </h2>
          {shipper.locationLabel ? (
            <p className="mt-1 text-xs text-slate-500">Ships from {shipper.locationLabel}</p>
          ) : shipper.tagline ? (
            <p className="mt-1 text-xs text-slate-500">{shipper.tagline}</p>
          ) : null}
        </div>
        {hasRating ? (
          <span className="shrink-0 rounded-full bg-amber-50/90 px-2.5 py-1 text-[11px] font-bold text-amber-800 ring-1 ring-amber-200/70">
            ★ {shipper.ratingAverage.toFixed(1)}{' '}
            <span className="font-semibold text-amber-700/90">
              ({shipper.ratingCount.toLocaleString('en-IN')})
            </span>
          </span>
        ) : (
          <span className="shrink-0 rounded-full bg-teal-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-teal-800 ring-1 ring-teal-200/80">
            Eythal verified
          </span>
        )}
      </div>

      {metrics.length > 0 ? (
        <dl className="mt-4 grid grid-cols-2 gap-2.5">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl bg-gradient-to-br from-teal-50/80 to-sky-50/60 px-3 py-2.5 ring-1 ring-teal-100/70"
            >
              <dt className="text-[11px] font-semibold text-teal-800/70">{metric.label}</dt>
              <dd className="mt-0.5 text-sm font-bold text-slate-900">{metric.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}

      <div className="mt-4 space-y-2 text-xs leading-5 text-slate-600">
        {shipper.shippingPolicy ? (
          <p>
            <span className="font-bold text-slate-700">Shipping: </span>
            {shipper.shippingPolicy}
          </p>
        ) : null}
        {shipper.returnsPolicy ? (
          <p>
            <span className="font-bold text-slate-700">Returns: </span>
            {shipper.returnsPolicy}
          </p>
        ) : null}
      </div>

      {shipper.href ? (
        <Link
          href={shipper.href}
          className="mt-auto pt-3 text-xs font-bold text-teal-700 hover:underline"
        >
          Visit the {shipper.name} storefront
        </Link>
      ) : null}
    </section>
  );
}
