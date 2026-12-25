import { CORRELATION_HEADER, createCorrelationId } from '../correlation';
import { getCsrfToken } from '../csrf';
import { mapBffError } from '../errors';
import type { CartResponse } from './types';

async function request(
  path: string,
  options: { method?: string; body?: unknown } = {},
): Promise<CartResponse> {
  const csrfToken = getCsrfToken();
  const response = await fetch(`/bff/v1/cart${path}`, {
    method: options.method,
    credentials: 'include',
    headers: {
      Accept: 'application/json',
      ...(options.body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      [CORRELATION_HEADER]: createCorrelationId(),
      ...(csrfToken ? { 'X-CSRF-Token': csrfToken } : {}),
    },
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
  });
  if (!response.ok) {
    let error: { error?: { code?: string; message?: string }; cart?: CartResponse } | null = null;
    try {
      error = await response.json();
    } catch {
      error = null;
    }
    if (response.status === 409 && error?.cart) {
      throw Object.assign(mapBffError(response.status, error?.error?.code, error?.error?.message), {
        cart: error.cart,
      });
    }
    throw mapBffError(response.status, error?.error?.code, error?.error?.message);
  }
  return (await response.json()) as CartResponse;
}

export function fetchCart(): Promise<CartResponse> {
  return request('');
}

export function setCartItemQuantity(
  productId: string,
  quantity: number,
  expectedVersion?: number,
): Promise<CartResponse> {
  return request(`/items/${encodeURIComponent(productId)}`, {
    method: 'PUT',
    body: { quantity, expectedVersion },
  });
}

export function removeCartItem(productId: string): Promise<CartResponse> {
  return request(`/items/${encodeURIComponent(productId)}`, { method: 'DELETE' });
}

export function clearCart(): Promise<CartResponse> {
  return request('', { method: 'DELETE' });
}
