'use client';

import { MediaImage } from '@/components/media/MediaImage';
import Link from 'next/link';
import {
  formatLinePrice,
  formatOrderDate,
  formatOrderDateLong,
  formatOrderShortId,
  getDeliveryMessage,
  getDeliveryStatusDetail,
  getOrderMoneySummary,
  isActiveOrder,
  isCancelledOrder,
  isReturnEligible,
  orderItemBuyAgainHref,
  orderItemProductHref,
  type OrderView,
} from '@/lib/bff/orders/types';
import type { AddressView } from '@/lib/bff/customer/types';
import { OrderReturnDialog } from '@/features/returns/OrderReturnDialog';
import { OrderInvoiceMenu } from '@/features/orders/components/OrderInvoiceMenu';
import {
  customerServiceContactHref,
  sellerContactHref,
} from '@/features/support/contactHrefs';

type OrderDetailViewProps = {
  order: OrderView;
  shippingAddress?: AddressView | null;
};

export function OrderDetailView({ order, shippingAddress = null }: OrderDetailViewProps) {
  const timeline = order.shipmentTimeline ?? [];
  const canReturn = isReturnEligible(order);
  const delivered = order.status === 'delivered';
  const cancelled = isCancelledOrder(order);
  const active = isActiveOrder(order);
  const deliveryDetail = getDeliveryStatusDetail(order);
  const money = getOrderMoneySummary(order);
  const firstItem = order.items[0];
  const returnItem = order.items.find((item) => item.returnEligible) ?? firstItem;
  const productLabel = firstItem?.productTitle ?? 'this product';
  const buyAgainHref = firstItem ? orderItemBuyAgainHref(firstItem) : null;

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
    <div className="account-order-detail">
      <nav className="account-order-detail__crumbs" aria-label="Breadcrumb">
        <Link href="/account">Your Account</Link>
        <span aria-hidden="true">›</span>
        <Link href="/account?view=orders">Your Orders</Link>
        <span aria-hidden="true">›</span>
        <span>Order Details</span>
      </nav>

      <div className="account-order-detail__title-row">
        <h1 className="account-order-detail__title">Order Details</h1>
      </div>

      <div className="account-order-detail__meta-row">
        <p className="account-order-detail__meta">
          <span>Order placed {formatOrderDateLong(order.placedAt)}</span>
          <span className="account-order-detail__meta-sep" aria-hidden="true">
            |
          </span>
          <span>Order number {formatOrderShortId(order.id)}</span>
        </p>
        <OrderInvoiceMenu order={order} />
      </div>

      <section className="account-order-detail__summary" aria-label="Order summary">
        <div className="account-order-detail__summary-col">
          <h2>Ship to</h2>
          {shippingAddress ? (
            <address className="account-order-detail__address">
              <strong>{shippingAddress.fullName}</strong>
              <span>{shippingAddress.line1}</span>
              {shippingAddress.line2 ? <span>{shippingAddress.line2}</span> : null}
              <span>
                {shippingAddress.city}, {shippingAddress.state} {shippingAddress.postalCode}
              </span>
              <span>{shippingAddress.countryCode === 'IN' ? 'India' : shippingAddress.countryCode}</span>
            </address>
          ) : (
            <p className="account-order-detail__muted">Shipping address unavailable for this order.</p>
          )}
        </div>

        <div className="account-order-detail__summary-col">
          <h2>Payment method</h2>
          <p>Paid online</p>
        </div>

        <div className="account-order-detail__summary-col account-order-detail__summary-col--money">
          <h2>Order Summary</h2>
          <dl className="account-order-detail__money">
            <div>
              <dt>Item(s) Subtotal:</dt>
              <dd>{money.itemsSubtotalLabel}</dd>
            </div>
            <div>
              <dt>Shipping:</dt>
              <dd>{money.shippingLabel}</dd>
            </div>
            {money.feeLabel ? (
              <div>
                <dt>Other charges:</dt>
                <dd>{money.feeLabel}</dd>
              </div>
            ) : null}
            <div>
              <dt>Total:</dt>
              <dd>{money.totalLabel}</dd>
            </div>
            <div className="account-order-detail__money-grand">
              <dt>Grand Total:</dt>
              <dd>{money.grandTotalLabel}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="account-order-detail__shipment" aria-label="Shipment">
        <div className="account-order-detail__status">
          <h2 className="account-order-detail__status-title">{getDeliveryMessage(order)}</h2>
          {delivered && deliveryDetail ? (
            <p className="account-order-detail__status-detail">{deliveryDetail}</p>
          ) : !delivered && !cancelled ? (
            <p className="account-order-detail__status-detail">
              {order.statusLabel}
              {order.estimatedDeliveryAt
                ? ` · Estimated ${formatOrderDate(order.estimatedDeliveryAt)}`
                : ''}
            </p>
          ) : null}
        </div>

        <div className="account-order-detail__shipment-body">
          <ul className="account-order-detail__items">
            {order.items.map((item) => (
              <li key={item.id} className="account-order-detail__item">
                <div className="account-order-detail__thumb">
                  {item.productImageUrl ? (
                    <MediaImage
                      src={item.productImageUrl}
                      alt=""
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <span>No image</span>
                  )}
                </div>
                <div className="account-order-detail__item-copy">
                  <Link
                    href={orderItemProductHref(item)}
                    className="account-order-detail__item-title"
                  >
                    {item.productTitle}
                  </Link>
                  <p className="account-order-detail__item-meta">Qty {item.quantity}</p>
                  <p className="account-order-detail__item-price">
                    {formatLinePrice(item.unitPrice * item.quantity, order.currency)}
                  </p>
                  <Link
                    href={orderItemProductHref(item)}
                    className="account-order-detail__item-chip"
                  >
                    View your item
                  </Link>
                </div>
              </li>
            ))}
          </ul>

          <div className="account-order-card__actions account-order-detail__actions">
              {!cancelled ? (
              <Link
                href={`/account/orders/${order.id}/track`}
                className="account-order-card__action account-order-card__action--primary"
              >
                {active || delivered ? 'Track package' : 'View shipment updates'}
              </Link>
            ) : null}

            {canReturn && returnItem ? (
              <OrderReturnDialog
                orderId={order.id}
                item={{
                  ...returnItem,
                  returnEligible: returnItem.returnEligible === true || canReturn,
                }}
                label="Return or replace items"
                triggerClassName="account-order-card__action"
              />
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
      </section>

      {timeline.length > 0 ? (
        <section id="shipment-updates" className="account-order-detail__timeline">
          <h2>Shipment updates</h2>
          <ol>
            {timeline.map((event, index) => (
              <li key={event.id}>
                <div className="account-order-detail__timeline-dot" data-current={index === timeline.length - 1} />
                <div>
                  <p className="account-order-detail__timeline-label">
                    {event.statusLabel || event.message}
                  </p>
                  <p className="account-order-detail__timeline-message">{event.message}</p>
                  <p className="account-order-detail__timeline-when">
                    {formatOrderDate(event.occurredAt)}
                    {event.locationLabel ? ` · ${event.locationLabel}` : ''}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      ) : (
        <div id="shipment-updates" className="sr-only" />
      )}
    </div>
  );
}
