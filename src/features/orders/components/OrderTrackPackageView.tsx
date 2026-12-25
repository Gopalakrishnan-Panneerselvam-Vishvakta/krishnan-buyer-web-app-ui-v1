'use client';

import { MediaImage } from '@/components/media/MediaImage';
import Link from 'next/link';
import { useState } from 'react';
import {
  formatOrderDateLong,
  formatOrderShortId,
  getDeliveryMessage,
  getDeliveryStatusDetail,
  isActiveOrder,
  isCancelledOrder,
  isReturnEligible,
  orderItemProductHref,
  type OrderItemView,
  type OrderView,
} from '@/lib/bff/orders/types';
import { OrderReturnDialog } from '@/features/returns/OrderReturnDialog';
import { OrderTrackBuyAgainButton } from '@/features/orders/components/OrderTrackBuyAgainButton';
import { OrderTrackRecommendationsRail } from '@/features/orders/components/OrderTrackRecommendationsRail';
import type { OrderTrackRecommendationsCopy } from '@/features/orders/orderTrackRecommendationsCopy';
import type { PlpProductCardView } from '@/lib/bff/catalogue/types';
import {
  customerServiceContactHref,
  sellerContactHref,
} from '@/features/support/contactHrefs';

type OrderTrackPackageViewProps = {
  order: OrderView;
  item?: OrderItemView | null;
  recommendations?: {
    copy: OrderTrackRecommendationsCopy;
    products: PlpProductCardView[];
  } | null;
};

export function OrderTrackPackageView({
  order,
  item = null,
  recommendations = null,
}: OrderTrackPackageViewProps) {
  const [showUpdates, setShowUpdates] = useState(true);
  const primary = item ?? order.items[0] ?? null;
  const timeline = order.shipmentTimeline ?? [];
  const delivered = order.status === 'delivered';
  const cancelled = isCancelledOrder(order);
  const active = isActiveOrder(order);
  const canReturn = isReturnEligible(order);
  const deliveryDetail = getDeliveryStatusDetail(order);
  const title = primary?.productTitle ?? `Order ${formatOrderShortId(order.id)}`;
  const productHref = primary
    ? orderItemProductHref(primary)
    : `/account/orders/${order.id}`;
  const crumbTitle = title.length > 64 ? `${title.slice(0, 61)}…` : title;

  const reviewHref = customerServiceContactHref({
    orderId: order.id,
    intent: 'general',
    subject: `Product review: ${title}`,
  });
  const sellerFeedbackHref = sellerContactHref({
    orderId: order.id,
    intent: 'seller_feedback',
    subject: `Seller feedback for order ${formatOrderShortId(order.id)}`,
  });

  return (
    <div className="account-order-track">
      <nav className="account-order-detail__crumbs" aria-label="Breadcrumb">
        <Link href="/account">Your Account</Link>
        <span aria-hidden="true">›</span>
        <Link href="/account?view=orders">Your Orders</Link>
        <span aria-hidden="true">›</span>
        <span title={title}>{crumbTitle}</span>
      </nav>

      <div className="account-order-track__layout">
        <div className="account-order-track__main">
          <section className="account-order-track__card account-order-track__product">
            <div className="account-order-track__thumb">
              {primary?.productImageUrl ? (
                <MediaImage
                  src={primary.productImageUrl}
                  alt=""
                  fill
                  className="object-cover"
                />
              ) : (
                <span>No image</span>
              )}
            </div>
            <div className="account-order-track__product-copy">
              <h1 className="account-order-track__product-title">{title}</h1>
              <Link href={productHref} className="account-order-track__link">
                View product details
              </Link>
            </div>
          </section>

          <section className="account-order-track__card account-order-track__status-card">
            <div className="account-order-track__status-row">
              <div className="account-order-track__status-left">
                <span
                  className={`account-order-track__status-icon ${
                    delivered
                      ? 'account-order-track__status-icon--done'
                      : cancelled
                        ? 'account-order-track__status-icon--cancel'
                        : 'account-order-track__status-icon--active'
                  }`}
                  aria-hidden="true"
                >
                  {delivered ? '✓' : cancelled ? '×' : '•'}
                </span>
                <div>
                  <h2 className="account-order-track__status-title">{getDeliveryMessage(order)}</h2>
                  {delivered && deliveryDetail ? (
                    <p className="account-order-track__status-detail">{deliveryDetail}</p>
                  ) : !delivered && !cancelled ? (
                    <p className="account-order-track__status-detail">
                      {order.statusLabel}
                      {order.estimatedDeliveryAt
                        ? ` · Estimated ${formatOrderDateLong(order.estimatedDeliveryAt)}`
                        : ''}
                    </p>
                  ) : null}
                </div>
              </div>

              {!cancelled ? (
                <button
                  type="button"
                  className="account-order-track__track-btn"
                  onClick={() => setShowUpdates((value) => !value)}
                  aria-expanded={showUpdates}
                >
                  {active || delivered ? 'Track package' : 'View updates'}
                </button>
              ) : null}
            </div>

            {(showUpdates || timeline.length === 0) && timeline.length > 0 ? (
              <ol id="shipment-updates" className="account-order-track__timeline">
                {timeline.map((event, index) => (
                  <li key={event.id}>
                    <span
                      className="account-order-track__timeline-dot"
                      data-current={index === timeline.length - 1}
                    />
                    <div>
                      <p className="account-order-track__timeline-label">
                        {event.statusLabel || event.message}
                      </p>
                      <p className="account-order-track__timeline-message">{event.message}</p>
                      <p className="account-order-track__timeline-when">
                        {formatOrderDateLong(event.occurredAt)}
                        {event.locationLabel ? ` · ${event.locationLabel}` : ''}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            ) : null}

            {showUpdates && timeline.length === 0 ? (
              <p id="shipment-updates" className="account-order-track__empty-updates">
                Tracking updates will appear here once the package is scanned by the courier.
              </p>
            ) : null}
          </section>

          {canReturn && primary ? (
            <section className="account-order-track__card">
              <h2 className="account-order-track__card-title">Need help with your item?</h2>
              <OrderReturnDialog
                orderId={order.id}
                item={{
                  ...primary,
                  returnEligible: primary.returnEligible === true || canReturn,
                }}
                label="Return or replace items"
                triggerClassName="account-order-track__link"
              />
            </section>
          ) : null}

          {delivered ? (
            <section className="account-order-track__card">
              <h2 className="account-order-track__card-title">How&apos;s your item?</h2>
              <div className="account-order-track__link-stack">
                <Link href={reviewHref} className="account-order-track__link">
                  Write a product review
                </Link>
                <Link href={sellerFeedbackHref} className="account-order-track__link">
                  Leave seller feedback
                </Link>
              </div>
            </section>
          ) : null}
        </div>

        <aside className="account-order-track__aside">
          {primary ? (
            <OrderTrackBuyAgainButton
              productId={primary.productId}
              productTitle={primary.productTitle}
              quantity={primary.quantity}
            />
          ) : null}

          <section className="account-order-track__card account-order-track__order-info">
            <h2 className="account-order-track__card-title">Order info</h2>
            <Link href={`/account/orders/${order.id}`} className="account-order-track__link">
              View order details
            </Link>
            <p className="account-order-track__ordered-on">
              Ordered on {formatOrderDateLong(order.placedAt)}
            </p>
          </section>
        </aside>
      </div>

      {recommendations ? (
        <OrderTrackRecommendationsRail copy={recommendations.copy} products={recommendations.products} />
      ) : null}
    </div>
  );
}
