'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  accountOrdersHref,
  type OrdersSegment,
} from '@/features/account/config/accountViews';
import { OrderHistoryList } from '@/features/orders/components/OrderHistoryList';
import { ReturnsPageContent } from '@/features/returns/ReturnsPageContent';
import {
  isActiveOrder,
  isAwaitingCancellationOrder,
  isInTransitOrder,
  isPendingOrder,
  type OrderView,
} from '@/lib/bff/orders/types';

type DateFilter = '90' | '30' | '365' | 'all';

const STATUS_OPTIONS: Array<{ value: OrdersSegment; label: string }> = [
  { value: 'all', label: 'All orders' },
  { value: 'pending', label: 'Pending' },
  { value: 'open', label: 'Not yet shipped' },
  { value: 'in-transit', label: 'In Transit' },
  { value: 'delivered', label: 'Delivered' },
  { value: 'awaiting-cancellation', label: 'Awaiting cancellation' },
  { value: 'cancelled', label: 'Cancelled' },
  { value: 'returns', label: 'Returns' },
];

const DATE_OPTIONS: Array<{ value: DateFilter; label: string }> = [
  { value: '30', label: 'Past 30 days' },
  { value: '90', label: 'Past 3 months' },
  { value: '365', label: 'Past year' },
  { value: 'all', label: 'All time' },
];

function isOrderListSegment(
  segment: OrdersSegment,
): segment is
  | 'all'
  | 'pending'
  | 'open'
  | 'in-transit'
  | 'delivered'
  | 'awaiting-cancellation'
  | 'cancelled' {
  return segment !== 'returns';
}

/**
 * Orders hub — one primary white panel aligned with the account sidebar
 * (same top-line pattern as Home “In progress”), with Status + Timeline
 * filters retained in the panel toolbar.
 */
export function AccountOrdersPanel({
  orders,
  initialSegment = 'all',
}: {
  orders: OrderView[];
  initialSegment?: OrdersSegment;
}) {
  const router = useRouter();
  const [segment, setSegment] = useState<OrdersSegment>(initialSegment);
  const [dateFilter, setDateFilter] = useState<DateFilter>('90');

  useEffect(() => {
    setSegment(initialSegment);
  }, [initialSegment]);

  function onSegmentChange(next: OrdersSegment) {
    setSegment(next);
    router.replace(accountOrdersHref(next), { scroll: false });
  }

  const filtered = useMemo(() => {
    const now = Date.now();

    return orders.filter((order) => {
      if (segment === 'pending' && !isPendingOrder(order)) return false;
      if (segment === 'open' && !isActiveOrder(order)) return false;
      if (segment === 'in-transit' && !isInTransitOrder(order)) return false;
      if (segment === 'delivered' && order.status !== 'delivered') return false;
      if (segment === 'awaiting-cancellation' && !isAwaitingCancellationOrder(order)) return false;
      if (segment === 'cancelled' && order.status !== 'cancelled') return false;
      if (segment === 'all' && order.status === 'cancelled') return false;

      if (dateFilter !== 'all') {
        const days = Number(dateFilter);
        const placed = new Date(order.placedAt).getTime();
        if (Number.isFinite(placed) && now - placed > days * 24 * 60 * 60 * 1000) {
          return false;
        }
      }

      return true;
    });
  }, [orders, dateFilter, segment]);

  const showOrderList = isOrderListSegment(segment);
  const timelineLabel =
    DATE_OPTIONS.find((option) => option.value === dateFilter)?.label.toLowerCase() ??
    'past 3 months';

  return (
    <div className="account-orders account-orders--aligned">
      <section className="account-hub-panel" aria-labelledby="account-orders-heading">
        <div className="account-hub-panel__header space-y-3">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h1
                id="account-orders-heading"
                className="account-hub-panel__title"
              >
                Your orders
              </h1>
              {showOrderList ? (
                <p className="account-hub-panel__lede">
                  <strong className="font-semibold text-slate-700">{filtered.length}</strong>{' '}
                  {filtered.length === 1 ? 'order' : 'orders'} placed in {timelineLabel}
                </p>
              ) : (
                <p className="account-hub-panel__lede">
                  Manage open and past returns from delivered orders.
                </p>
              )}
            </div>
          </div>

          <div className="account-orders-filters account-orders-filters--in-panel">
            <label className="account-filter-pill">
              <span className="account-filter-pill__label">Status</span>
              <select
                value={segment}
                onChange={(event) => onSegmentChange(event.target.value as OrdersSegment)}
                className="account-filter-pill__select"
              >
                {STATUS_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>

            {showOrderList ? (
              <label className="account-filter-pill">
                <span className="account-filter-pill__label">Timeline</span>
                <select
                  value={dateFilter}
                  onChange={(event) => setDateFilter(event.target.value as DateFilter)}
                  className="account-filter-pill__select"
                >
                  {DATE_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
            ) : null}
          </div>
        </div>

        <div className="account-hub-panel__body account-orders__body">
          {showOrderList ? (
            filtered.length === 0 ? (
              <div className="px-5 py-12 text-center sm:px-6">
                <p className="text-lg font-semibold text-slate-900">
                  {segment === 'pending'
                    ? 'No pending orders'
                    : segment === 'open'
                      ? 'No unshipped orders'
                      : segment === 'in-transit'
                        ? 'No orders in transit'
                        : segment === 'delivered'
                          ? 'No delivered orders'
                          : segment === 'awaiting-cancellation'
                            ? 'No orders awaiting cancellation'
                            : segment === 'cancelled'
                              ? 'No cancelled orders'
                              : 'No matching orders'}
                </p>
                <p className="mt-2 text-sm text-slate-500">
                  Try a different status or widen the timeline.
                </p>
                <button
                  type="button"
                  className="mt-4 text-sm font-semibold text-[var(--brand-link)] hover:underline"
                  onClick={() => {
                    onSegmentChange('all');
                    setDateFilter('all');
                  }}
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="account-orders__list-shell">
                <OrderHistoryList orders={filtered} />
              </div>
            )
          ) : null}

          {segment === 'returns' ? (
            <div className="p-4 sm:p-5">
              <ReturnsPageContent embedded />
            </div>
          ) : null}
        </div>
      </section>
    </div>
  );
}
