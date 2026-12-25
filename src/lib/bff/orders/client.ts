import 'server-only';

import { bffFetch } from '../http';
import { BFF_API_PREFIX } from '../contract';
import { normalizeOrderView, type OrdersListResponse, type OrderView } from './types';

export async function getOrders(): Promise<OrdersListResponse> {
  const response = await bffFetch<OrdersListResponse>(`${BFF_API_PREFIX}/orders`);
  return { items: response.items.map(normalizeOrderView) };
}

export async function getOrder(orderId: string): Promise<OrderView> {
  const order = await bffFetch<OrderView>(
    `${BFF_API_PREFIX}/orders/${encodeURIComponent(orderId)}`,
  );
  return normalizeOrderView(order);
}
