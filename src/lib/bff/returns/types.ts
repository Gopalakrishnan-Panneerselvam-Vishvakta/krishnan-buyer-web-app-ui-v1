import { resolveMediaUrl } from '@/lib/assets';

export type ReturnEventView = {
  id: string;
  status: string;
  message: string;
  occurredAt: string;
};

export type ReturnView = {
  id: string;
  orderId: string;
  orderItemId: string;
  status: string;
  statusLabel: string;
  reasonCode: string;
  reasonText: string | null;
  quantity: number;
  refundMethod: string | null;
  refundStatus: string | null;
  pickupAddressId: string | null;
  pickupWindowStart: string | null;
  pickupWindowEnd: string | null;
  createdAt: string;
  updatedAt: string;
  productTitle: string | null;
  productImageUrl: string | null;
  events: ReturnEventView[];
};

export function normalizeReturnView(item: ReturnView): ReturnView {
  return {
    ...item,
    productImageUrl: item.productImageUrl ? resolveMediaUrl(item.productImageUrl) : null,
  };
}

export type ReturnsListResponse = {
  items: ReturnView[];
  total: number;
};

export type ReturnMutationResponse = {
  item: ReturnView;
};

export type CreateReturnRequest = {
  orderId: string;
  orderItemId: string;
  reasonCode: string;
  reasonText?: string;
  quantity: number;
  pickupAddressId?: string;
};

export const RETURN_REASONS = [
  { code: 'defective', label: 'Item arrived damaged or defective' },
  { code: 'wrong_item', label: 'Wrong item received' },
  { code: 'not_as_described', label: 'Not as described' },
  { code: 'size_fit', label: 'Size or fit issue' },
  { code: 'changed_mind', label: 'Changed my mind' },
  { code: 'other', label: 'Other' },
] as const;

export function formatReturnDate(iso: string | null): string {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatReturnShortId(returnId: string): string {
  const suffix = returnId.split('_').pop() ?? returnId;
  return suffix.slice(-8).toUpperCase();
}

export function reasonLabel(code: string): string {
  return RETURN_REASONS.find((reason) => reason.code === code)?.label ?? code;
}

const CLOSED_RETURN_STATUSES = new Set(['cancelled', 'refunded', 'closed', 'completed']);

export function isOpenReturn(item: ReturnView): boolean {
  return !CLOSED_RETURN_STATUSES.has(item.status);
}

export function getOpenReturns(items: ReturnView[], limit = 3): ReturnView[] {
  return items.filter(isOpenReturn).slice(0, limit);
}

export function countOpenReturns(items: ReturnView[]): number {
  return items.filter(isOpenReturn).length;
}
