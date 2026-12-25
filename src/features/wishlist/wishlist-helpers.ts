import { resolveMediaUrl } from '@/lib/assets';
import type { WishlistItemView, WishlistPriority } from '@/lib/bff/customer/types';

export const GUEST_MERGE_STORAGE_KEY = 'eythal.wishlist.pendingGuestMerge';

export function itemHref(item: Pick<WishlistItemView, 'href' | 'slug'>) {
  return item.href || `/products/${item.slug}`;
}

export function normalizeWishlistItem(item: WishlistItemView): WishlistItemView {
  return {
    ...item,
    imageUrl: resolveMediaUrl(item.imageUrl),
    ratingAverage: item.ratingAverage ?? null,
    ratingCount: item.ratingCount ?? 0,
    href: item.href || `/products/${item.slug}`,
    mrpLabel: item.mrpLabel ?? '',
    discountLabel: item.discountLabel ?? '',
    dealBadge: item.dealBadge ?? '',
    badge: item.badge ?? '',
    getItByLabel: item.getItByLabel ?? '',
    shippingLabel: item.shippingLabel ?? '',
    priority: item.priority ?? 'later',
    note: item.note ?? '',
    quantityDesired: item.quantityDesired ?? 1,
    watchPriceDrop: Boolean(item.watchPriceDrop),
    watchRestock: Boolean(item.watchRestock),
    listId: item.listId ?? '',
  };
}

/** Parse INR display labels like "₹12,499" into a number. */
export function parseInrLabel(label: string | null | undefined): number | null {
  if (!label) return null;
  const digits = label.replace(/[^\d]/g, '');
  if (!digits) return null;
  const value = Number(digits);
  return Number.isFinite(value) ? value : null;
}

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

/** Savings since saved — uses previousPriceLabel when price dropped. */
export function savingsSinceSaved(item: WishlistItemView): string | null {
  if (item.priceChange !== 'DECREASED' || !item.previousPriceLabel) return null;
  const previous = parseInrLabel(item.previousPriceLabel);
  const current = parseInrLabel(item.priceLabel);
  if (previous == null || current == null || previous <= current) return null;
  return formatInr(previous - current);
}

export function priorityLabel(priority: WishlistPriority): string {
  switch (priority) {
    case 'want_soon':
      return 'Want soon';
    case 'gift':
      return 'Gift';
    default:
      return 'Later';
  }
}
