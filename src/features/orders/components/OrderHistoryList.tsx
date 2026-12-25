import { MediaImage } from '@/components/media/MediaImage';
import Link from 'next/link';
import {
  formatOrderDate,
  formatOrderShortId,
  getDeliveryMessage,
  getDeliveryStatusDetail,
  isActiveOrder,
  isAwaitingCancellationOrder,
  isCancelledOrder,
  isReturnEligible,
  orderItemBuyAgainHref,
  orderItemProductHref,
  type OrderView,
} from '@/lib/bff/orders/types';
import {
  customerServiceContactHref,
  sellerContactHref,
} from '@/features/support/contactHrefs';

type OrderHistoryListProps = {
  orders: OrderView[];
};

export function OrderHistoryList({ orders }: OrderHistoryListProps) {
  if (orders.length === 0) {
    return <EmptyOrders />;
  }

  return (
    <div className="account-order-list">
      {orders.map((order) => (
        <OrderCard key={order.id} order={order} />
      ))}
    </div>
  );
}

function OrderCard({ order }: { order: OrderView }) {
  const detailHref = `/account/orders/${order.id}`;
  const trackHref = `/account/orders/${order.id}/track`;
  const active = isActiveOrder(order);
  const delivered = order.status === 'delivered';
  const cancelled = isCancelledOrder(order) || isAwaitingCancellationOrder(order);
  const canReturn = isReturnEligible(order) && delivered;
  const statusDetail = getStatusDetail(order);
  const firstItem = order.items[0];
  const buyAgainHref = firstItem ? orderItemBuyAgainHref(firstItem) : null;
  const productLabel = firstItem?.productTitle ?? 'this product';
  const primaryActionHref = cancelled ? detailHref : active || delivered ? trackHref : detailHref;
  const primaryActionLabel = cancelled
    ? 'View order details'
    : active || delivered
      ? 'Track package'
      : 'View order details';

  const askQuestionHref = sellerContactHref({
    orderId: order.id,
    intent: 'product_specs',
    subject: `Question about ${productLabel}`,
  });
  const sellerFeedbackHref = sellerContactHref({
    orderId: order.id,
    intent: 'seller_feedback',
    subject: `Seller feedback for order ${formatOrderShortId(order.id)}`,
  });
  const deliveryFeedbackHref = customerServiceContactHref({
    orderId: order.id,
    intent: 'track_delivery',
    subject: `Delivery feedback for order ${formatOrderShortId(order.id)}`,
  });
  const reviewHref = customerServiceContactHref({
    orderId: order.id,
    intent: 'general',
    subject: `Product review: ${productLabel}`,
  });
  const supportHref = customerServiceContactHref({
    orderId: order.id,
    intent: 'item_issue',
    subject: `Help with order ${formatOrderShortId(order.id)}`,
  });

  return (
    <article className="account-order-card">
      <header className="account-order-card__meta">
        <div className="account-order-card__meta-grid">
          <MetaCell label="Order placed" value={formatOrderDate(order.placedAt)} />
          <MetaCell label="Total" value={order.totalLabel} />
          <MetaCell label="Status" value={order.statusLabel} />
        </div>
        <div className="account-order-card__meta-order">
          <p className="account-order-card__order-id">
            Order #{formatOrderShortId(order.id)}
          </p>
          <Link href={detailHref} className="account-order-card__meta-link">
            View order details
          </Link>
        </div>
      </header>

      <div className="account-order-card__body">
        <div className="account-order-card__main">
          <div className="account-order-card__status">
            <h3 className="account-order-card__status-title">{getDeliveryMessage(order)}</h3>
            {statusDetail ? (
              <p className="account-order-card__status-detail">{statusDetail}</p>
            ) : null}
          </div>

          <ul className="account-order-card__items">
            {order.items.map((item) => (
              <li key={item.id} className="account-order-card__item">
                <div className="account-order-card__thumb">
                  {item.productImageUrl ? (
                    <MediaImage
                      src={item.productImageUrl}
                      alt=""
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <span className="account-order-card__thumb-empty">No image</span>
                  )}
                </div>
                <div className="account-order-card__item-copy">
                  <Link
                    href={orderItemProductHref(item)}
                    className="account-order-card__item-title"
                  >
                    {item.productTitle}
                  </Link>
                  <p className="account-order-card__item-qty">Qty {item.quantity}</p>
                  <Link href={detailHref} className="account-order-card__item-link">
                    View your item
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="account-order-card__actions">
          <Link href={primaryActionHref} className="account-order-card__action account-order-card__action--primary">
            {primaryActionLabel}
          </Link>

          {canReturn ? (
            <Link href={detailHref} className="account-order-card__action">
              Return or replace items
            </Link>
          ) : null}

          {!cancelled && buyAgainHref ? (
            <Link href={buyAgainHref} className="account-order-card__action">
              Buy it again
            </Link>
          ) : null}

          {!cancelled ? (
            <Link href={askQuestionHref} className="account-order-card__action">
              Ask the seller
            </Link>
          ) : null}

          {delivered ? (
            <Link href={sellerFeedbackHref} className="account-order-card__action">
              Leave seller feedback
            </Link>
          ) : null}

          {delivered ? (
            <Link href={deliveryFeedbackHref} className="account-order-card__action">
              Leave delivery feedback
            </Link>
          ) : null}

          {delivered ? (
            <Link href={reviewHref} className="account-order-card__action">
              Write a product review
            </Link>
          ) : null}

          {!cancelled ? (
            <Link href={supportHref} className="account-order-card__action">
              Get product support
            </Link>
          ) : null}
        </div>
      </div>
    </article>
  );
}

function MetaCell({ label, value }: { label: string; value: string }) {
  return (
    <div className="account-order-card__meta-cell">
      <span className="account-order-card__meta-label">{label}</span>
      <span className="account-order-card__meta-value">{value}</span>
    </div>
  );
}

function getStatusDetail(order: OrderView): string | null {
  if (order.status === 'delivered') {
    return getDeliveryStatusDetail(order);
  }
  const latest = order.shipmentTimeline?.[order.shipmentTimeline.length - 1];
  if (latest?.message) return latest.message;
  if (isAwaitingCancellationOrder(order)) {
    return 'Your cancellation request is being reviewed. We’ll update you once it’s confirmed.';
  }
  if (order.status === 'cancelled') {
    return 'This order was cancelled. You were not charged for cancelled items.';
  }
  if (isActiveOrder(order) && order.estimatedDeliveryAt) {
    return `Estimated delivery ${formatOrderDate(order.estimatedDeliveryAt)}.`;
  }
  return null;
}

function EmptyOrders() {
  return (
    <div className="rounded-2xl bg-white p-10 text-center ring-1 ring-slate-200">
      <p className="text-lg font-semibold text-slate-900">No orders yet</p>
      <p className="mt-2 text-sm text-slate-500">When you place an order, it will show up here.</p>
      <Link
        href="/deals"
        className="mt-5 inline-flex rounded-lg bg-[var(--brand-blue)] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[var(--brand-blue-dark)]"
      >
        Start shopping
      </Link>
    </div>
  );
}
