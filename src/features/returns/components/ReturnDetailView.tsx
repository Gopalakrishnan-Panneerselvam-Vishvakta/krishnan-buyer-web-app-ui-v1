import { MediaImage } from '@/components/media/MediaImage';
import Link from 'next/link';
import {
  formatReturnDate,
  formatReturnShortId,
  reasonLabel,
  type ReturnView,
} from '@/lib/bff/returns/types';

type ReturnDetailViewProps = {
  returnItem: ReturnView;
};

export function ReturnDetailView({ returnItem }: ReturnDetailViewProps) {
  return (
    <div className="space-y-6">
      <Link
        href="/account/returns"
        className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--brand-link)] hover:text-[var(--brand-blue)]"
      >
        ← Back to returns
      </Link>

      <section className="rounded-2xl bg-white p-6 ring-1 ring-slate-200 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-slate-500">
              Return #{formatReturnShortId(returnItem.id)}
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
              {returnItem.statusLabel}
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              Requested {formatReturnDate(returnItem.createdAt)}
            </p>
          </div>
          <span className="inline-flex w-fit rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-900">
            {returnItem.statusLabel}
          </span>
        </div>
      </section>

      <section className="rounded-2xl bg-white ring-1 ring-slate-200">
        <div className="border-b border-slate-100 px-5 py-4">
          <h2 className="text-lg font-semibold text-slate-900">Item being returned</h2>
        </div>
        <div className="flex items-center gap-4 px-5 py-4">
          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-slate-50 ring-1 ring-slate-200">
            {returnItem.productImageUrl ? (
              <MediaImage
                src={returnItem.productImageUrl}
                alt=""
                fill
                className="object-cover"
              />
            ) : null}
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-semibold text-slate-900">
              {returnItem.productTitle ?? 'Return item'}
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Qty {returnItem.quantity} · {reasonLabel(returnItem.reasonCode)}
            </p>
            {returnItem.reasonText ? (
              <p className="mt-2 text-sm text-slate-600">{returnItem.reasonText}</p>
            ) : null}
          </div>
          <Link
            href={`/account/orders/${returnItem.orderId}`}
            className="shrink-0 text-sm font-semibold text-[var(--brand-link)] hover:text-[var(--brand-blue)]"
          >
            View order
          </Link>
        </div>
      </section>

      <section className="rounded-2xl bg-white p-5 ring-1 ring-slate-200 sm:p-6">
        <h2 className="text-lg font-semibold text-slate-900">Refund & pickup</h2>
        <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-slate-500">Refund method</dt>
            <dd className="mt-0.5 font-semibold text-slate-900">
              {returnItem.refundMethod === 'original_payment'
                ? 'Original payment method'
                : (returnItem.refundMethod ?? 'Pending')}
            </dd>
          </div>
          <div>
            <dt className="text-slate-500">Refund status</dt>
            <dd className="mt-0.5 font-semibold text-slate-900">
              {returnItem.refundStatus ?? 'Pending'}
            </dd>
          </div>
          <div>
            <dt className="text-slate-500">Pickup window</dt>
            <dd className="mt-0.5 font-semibold text-slate-900">
              {returnItem.pickupWindowStart
                ? `${formatReturnDate(returnItem.pickupWindowStart)} – ${formatReturnDate(returnItem.pickupWindowEnd)}`
                : 'To be scheduled'}
            </dd>
          </div>
        </dl>
      </section>

      <section className="rounded-2xl bg-white p-5 ring-1 ring-slate-200 sm:p-6">
        <h2 className="text-lg font-semibold text-slate-900">Return timeline</h2>
        {returnItem.events.length === 0 ? (
          <p className="mt-3 text-sm text-slate-500">No events yet.</p>
        ) : (
          <ol className="mt-4 space-y-4">
            {returnItem.events.map((event, index) => (
              <li key={event.id} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <span
                    className={`mt-1 h-2.5 w-2.5 rounded-full ${
                      index === returnItem.events.length - 1
                        ? 'bg-[var(--brand-blue)]'
                        : 'bg-slate-300'
                    }`}
                  />
                  {index < returnItem.events.length - 1 ? (
                    <span className="mt-1 w-px flex-1 bg-slate-200" />
                  ) : null}
                </div>
                <div className="pb-2">
                  <p className="text-sm font-semibold text-slate-900">{event.message}</p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {formatReturnDate(event.occurredAt)}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        )}
      </section>

      <section className="flex flex-wrap gap-3">
        <Link
          href="/help"
          className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-[var(--brand-blue)] hover:text-[var(--brand-blue)]"
        >
          Need help with this return?
        </Link>
      </section>
    </div>
  );
}
