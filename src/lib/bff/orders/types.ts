import { resolveMediaUrl } from '@/lib/assets';

export type OrderItemView = {
  id: string;
  productId: string;
  productSlug?: string | null;
  productTitle: string;
  productImageUrl: string | null;
  quantity: number;
  unitPrice: number;
  returnEligible?: boolean;
};

export type ShipmentEventView = {
  id: string;
  status: string;
  statusLabel: string;
  message: string;
  locationLabel: string | null;
  occurredAt: string;
};

export type OrderView = {
  id: string;
  status: string;
  statusLabel: string;
  placedAt: string;
  estimatedDeliveryAt: string | null;
  deliveredAt: string | null;
  totalAmount: number;
  currency: string;
  totalLabel: string;
  shipmentTimeline?: ShipmentEventView[];
  items: OrderItemView[];
};

export type OrdersListResponse = {
  items: OrderView[];
};

const ACTIVE_STATUSES = new Set([
  'confirmed',
  'processing',
  'packed',
  'shipped',
  'out_for_delivery',
]);

/** Early-pipeline orders still awaiting fulfilment / dispatch. */
const PENDING_STATUSES = new Set(['pending', 'confirmed', 'processing']);

/** Orders that have left the warehouse and are on the way. */
const IN_TRANSIT_STATUSES = new Set(['shipped', 'out_for_delivery']);

/** Cancellation requested and waiting for confirmation / processing. */
const AWAITING_CANCELLATION_STATUSES = new Set([
  'awaiting_cancellation',
  'cancellation_requested',
  'cancel_requested',
]);

export function isActiveOrder(order: OrderView): boolean {
  return ACTIVE_STATUSES.has(order.status);
}

export function isPendingOrder(order: OrderView): boolean {
  return PENDING_STATUSES.has(order.status);
}

export function isInTransitOrder(order: OrderView): boolean {
  return IN_TRANSIT_STATUSES.has(order.status);
}

export function isAwaitingCancellationOrder(order: OrderView): boolean {
  if (AWAITING_CANCELLATION_STATUSES.has(order.status)) return true;
  const label = order.statusLabel?.toLowerCase() ?? '';
  return label.includes('awaiting cancellation') || label.includes('cancellation requested');
}

export function isCancelledOrder(order: OrderView): boolean {
  return order.status === 'cancelled';
}

export function getCancelledOrders(orders: OrderView[]): OrderView[] {
  return orders.filter(isCancelledOrder);
}

export function countCancelledOrders(orders: OrderView[]): number {
  return orders.filter(isCancelledOrder).length;
}

export function getActiveOrder(orders: OrderView[]): OrderView | null {
  return orders.find(isActiveOrder) ?? null;
}

export function getRecentOrders(orders: OrderView[], limit = 3): OrderView[] {
  return orders.slice(0, limit);
}

export function formatOrderDate(iso: string | null): string {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

/** Long date without time — "14 July 2026" */
export function formatOrderDateLong(iso: string | null): string {
  if (!iso) return '';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

/** Amazon-style: "14 July at 5:20 pm" */
export function formatOrderDateTime(iso: string | null): string {
  if (!iso) return '';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';

  const day = date.getDate();
  const month = date.toLocaleDateString('en-GB', { month: 'long' });
  let hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const meridiem = hours >= 12 ? 'pm' : 'am';
  hours = hours % 12 || 12;
  return `${day} ${month} at ${hours}:${minutes} ${meridiem}`;
}

/** Amazon-style duration: "6 hrs 18 mins" / "4 days" */
export function formatDeliveryDuration(fromIso: string, toIso: string): string | null {
  const from = new Date(fromIso);
  const to = new Date(toIso);
  if (Number.isNaN(from.getTime()) || Number.isNaN(to.getTime())) return null;

  const totalMinutes = Math.max(0, Math.round((to.getTime() - from.getTime()) / 60_000));
  if (totalMinutes < 60) {
    return `${totalMinutes} min${totalMinutes === 1 ? '' : 's'}`;
  }

  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours < 48) {
    if (minutes === 0) return `${hours} hr${hours === 1 ? '' : 's'}`;
    return `${hours} hrs ${minutes} mins`;
  }

  const days = Math.max(1, Math.round(totalMinutes / (60 * 24)));
  return `${days} day${days === 1 ? '' : 's'}`;
}

export function primaryItemTitle(order: OrderView): string {
  const first = order.items[0];
  if (!first) return 'Order';
  if (order.items.length === 1) return first.productTitle;
  return `${first.productTitle} +${order.items.length - 1} more`;
}

export function normalizeOrderItemView(item: OrderItemView): OrderItemView {
  return {
    ...item,
    productImageUrl: item.productImageUrl ? resolveMediaUrl(item.productImageUrl) : null,
  };
}

export function normalizeOrderView(order: OrderView): OrderView {
  return {
    ...order,
    items: order.items.map(normalizeOrderItemView),
  };
}

export function primaryItemImage(order: OrderView): string | null {
  const url = order.items[0]?.productImageUrl ?? null;
  return url ? resolveMediaUrl(url) : null;
}

export function formatOrderShortId(orderId: string): string {
  const suffix = orderId.split('_').pop() ?? orderId;
  return suffix.slice(-8).toUpperCase();
}

export function formatLinePrice(amount: number, currency: string): string {
  if (currency === 'INR') {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);
  }
  return `${amount} ${currency}`;
}

export function getDeliveryMessage(order: OrderView): string {
  if (isAwaitingCancellationOrder(order)) {
    return 'Awaiting cancellation';
  }
  if (order.status === 'cancelled') {
    return `Cancelled · Placed on ${formatOrderDate(order.placedAt)}`;
  }
  if (order.status === 'delivered') {
    const when = order.deliveredAt ?? order.estimatedDeliveryAt ?? order.placedAt;
    return `Delivered on ${formatOrderDateTime(when)}`;
  }
  if (order.estimatedDeliveryAt) {
    return `Arriving by ${formatOrderDate(order.estimatedDeliveryAt)}`;
  }
  return `Placed on ${formatOrderDate(order.placedAt)}`;
}

/**
 * Subline under the delivery headline — e.g.
 * "Delivered in 6 hrs 18 mins. Package was handed to resident."
 */
export function getDeliveryStatusDetail(order: OrderView): string | null {
  if (order.status !== 'delivered') return null;

  const deliveredAt = order.deliveredAt ?? order.estimatedDeliveryAt;
  const duration =
    deliveredAt != null ? formatDeliveryDuration(order.placedAt, deliveredAt) : null;

  const timelineMessage = [...(order.shipmentTimeline ?? [])]
    .reverse()
    .find((event) => event.status === 'delivered' || /handed|delivered|left at|door/i.test(event.message))
    ?.message;

  const outcome =
    timelineMessage && !/^delivered$/i.test(timelineMessage.trim())
      ? timelineMessage.replace(/\.$/, '')
      : 'Package was handed to resident';

  if (duration) return `Delivered in ${duration}. ${outcome}.`;
  return `${outcome}.`;
}

export type OrderMoneySummary = {
  itemsSubtotalLabel: string;
  shippingLabel: string;
  feeLabel: string | null;
  totalLabel: string;
  grandTotalLabel: string;
};

/** Builds the Amazon-style order summary rows from line items + order total. */
export function getOrderMoneySummary(order: OrderView): OrderMoneySummary {
  const itemsSubtotal = order.items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0,
  );
  const total = order.totalAmount;
  const shipping = 0;
  const fee = Math.max(0, Math.round((total - itemsSubtotal - shipping) * 100) / 100);

  return {
    itemsSubtotalLabel: formatLinePrice(itemsSubtotal, order.currency),
    shippingLabel: formatLinePrice(shipping, order.currency),
    feeLabel: fee > 0 ? formatLinePrice(fee, order.currency) : null,
    totalLabel: order.totalLabel,
    grandTotalLabel: order.totalLabel,
  };
}

export function isReturnEligible(order: OrderView): boolean {
  return order.items.some((item) => item.returnEligible) || order.status === 'delivered';
}

export function countActiveOrders(orders: OrderView[]): number {
  return orders.filter(isActiveOrder).length;
}

export type BuyAgainItem = {
  productId: string;
  productTitle: string;
  productImageUrl: string | null;
  priceLabel: string;
  lastOrderedLabel: string;
  productHref: string;
};

/** PDP when slug is known; otherwise checkout continue interstitial with quick add. */
export function orderItemProductHref(item: Pick<OrderItemView, 'productId' | 'productSlug'>): string {
  if (item.productSlug) {
    return `/products/${item.productSlug}`;
  }
  return `/checkout/continue?add=${encodeURIComponent(item.productId)}`;
}

export function orderItemBuyAgainHref(item: Pick<OrderItemView, 'productId' | 'productSlug'>): string {
  return orderItemProductHref(item);
}

/** Unique delivered line items for a “Buy again” rail. */
export function getBuyAgainItems(orders: OrderView[], limit = 8): BuyAgainItem[] {
  const seen = new Set<string>();
  const items: BuyAgainItem[] = [];
  for (const order of orders) {
    if (order.status !== 'delivered') continue;
    for (const item of order.items) {
      if (seen.has(item.productId)) continue;
      seen.add(item.productId);
      const orderedAt = order.deliveredAt ?? order.placedAt;
      items.push({
        productId: item.productId,
        productTitle: item.productTitle,
        productImageUrl: item.productImageUrl ? resolveMediaUrl(item.productImageUrl) : null,
        priceLabel: formatLinePrice(item.unitPrice, order.currency),
        lastOrderedLabel: formatOrderDate(orderedAt),
        productHref: orderItemBuyAgainHref(item),
      });
      if (items.length >= limit) return items;
    }
  }
  return items;
}

const SHIPMENT_STEPS = [
  { status: 'confirmed', label: 'Confirmed' },
  { status: 'processing', label: 'Processing' },
  { status: 'packed', label: 'Packed' },
  { status: 'shipped', label: 'Shipped' },
  { status: 'out_for_delivery', label: 'Out for delivery' },
  { status: 'delivered', label: 'Delivered' },
] as const;

export type ShipmentStepView = {
  key: string;
  label: string;
  state: 'done' | 'current' | 'upcoming';
};

/** Compact stepper for hub cards — prefers live timeline labels when present. */
export function getShipmentSteps(order: OrderView): ShipmentStepView[] {
  const timeline = order.shipmentTimeline ?? [];
  if (timeline.length > 0) {
    return timeline.map((event, index) => ({
      key: event.id,
      label: event.statusLabel || event.message,
      state: index === timeline.length - 1 ? 'current' : 'done',
    }));
  }

  const currentIndex = SHIPMENT_STEPS.findIndex((step) => step.status === order.status);
  const activeIndex = currentIndex >= 0 ? currentIndex : 0;
  return SHIPMENT_STEPS.map((step, index) => ({
    key: step.status,
    label: step.label,
    state: index < activeIndex ? 'done' : index === activeIndex ? 'current' : 'upcoming',
  }));
}
