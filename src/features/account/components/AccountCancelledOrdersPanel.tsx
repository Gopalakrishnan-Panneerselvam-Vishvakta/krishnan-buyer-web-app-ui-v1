import { MediaImage } from '@/components/media/MediaImage';
import Link from 'next/link';
import { CancelledOrdersEmptyState } from '@/features/account/components/CancelledOrdersEmptyState';
import {
  formatOrderDate,
  formatOrderShortId,
  getCancelledOrders,
  getDeliveryMessage,
  orderItemBuyAgainHref,
  primaryItemImage,
  primaryItemTitle,
  type OrderView,
} from '@/lib/bff/orders/types';

export function AccountCancelledOrdersPanel({ orders }: { orders: OrderView[] }) {
  const cancelled = getCancelledOrders(orders);

  if (cancelled.length === 0) {
    return <CancelledOrdersEmptyState embedded />;
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-500">
        {cancelled.length} cancelled {cancelled.length === 1 ? 'order' : 'orders'}
      </p>
      <ul className="space-y-4">
        {cancelled.map((order) => (
          <li key={order.id}>
            <CancelledOrderCard order={order} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function CancelledOrderCard({ order }: { order: OrderView }) {
  const imageUrl = primaryItemImage(order);

  return (
    <article className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-slate-50 px-5 py-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Order #{formatOrderShortId(order.id)}
          </p>
          <p className="mt-0.5 text-sm text-slate-600">Placed {formatOrderDate(order.placedAt)}</p>
        </div>
        <span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-semibold text-rose-800">
          {order.statusLabel}
        </span>
      </div>

      <div className="flex flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center">
        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-slate-50 ring-1 ring-slate-200">
          {imageUrl ? (
            <MediaImage src={imageUrl} alt="" fill className="object-cover" />
          ) : (
            <span className="flex h-full items-center justify-center text-xs text-slate-400">
              No image
            </span>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <p className="font-semibold text-slate-900">{primaryItemTitle(order)}</p>
          <p className="mt-1 text-sm text-slate-500">{getDeliveryMessage(order)}</p>
          <p className="mt-1 text-sm font-semibold text-slate-700">{order.totalLabel}</p>
        </div>

        <div className="flex shrink-0 flex-wrap gap-2">
          <Link
            href={`/account/orders/${order.id}`}
            className="rounded-lg bg-[var(--brand-blue)] px-4 py-2 text-sm font-bold text-white transition hover:bg-[var(--brand-blue-dark)]"
          >
            View details
          </Link>
          <Link
            href={
              order.items[0]
                ? orderItemBuyAgainHref(order.items[0])
                : `/account/orders/${order.id}`
            }
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-[var(--brand-blue)] hover:text-[var(--brand-blue)]"
          >
            Buy again
          </Link>
        </div>
      </div>
    </article>
  );
}
