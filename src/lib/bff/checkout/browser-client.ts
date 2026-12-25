import { CORRELATION_HEADER, createCorrelationId } from '../correlation';
import { getCsrfToken } from '../csrf';
import { mapBffError } from '../errors';
import type {
  CheckoutContinueMerchandisingResponse,
  CheckoutDeliveryOptionsResponse,
  CheckoutDeliveryScheduleResponse,
  CheckoutResponse,
  DeliveryOptionsResponse,
  PaymentMethodsResponse,
  PlaceOrderResponse,
} from './types';

const CHECKOUT_PREFIX = '/bff/v1/checkout';

async function request<T>(
  path: string,
  options: { method?: string; body?: unknown; idempotencyKey?: string } = {},
): Promise<T> {
  const csrfToken = getCsrfToken();
  const response = await fetch(`${CHECKOUT_PREFIX}${path}`, {
    method: options.method ?? 'GET',
    credentials: 'include',
    headers: {
      Accept: 'application/json',
      ...(options.body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      [CORRELATION_HEADER]: createCorrelationId(),
      ...(csrfToken ? { 'X-CSRF-Token': csrfToken } : {}),
      ...(options.idempotencyKey ? { 'Idempotency-Key': options.idempotencyKey } : {}),
    },
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
  });

  if (!response.ok) {
    let error: { error?: { code?: string; message?: string } } | null = null;
    try {
      error = await response.json();
    } catch {
      error = null;
    }
    throw mapBffError(response.status, error?.error?.code, error?.error?.message);
  }
  return (await response.json()) as T;
}

export function startCheckoutSession(): Promise<CheckoutResponse> {
  return request('/sessions', { method: 'POST', body: {} });
}

export function fetchCheckoutSession(checkoutId: string): Promise<CheckoutResponse> {
  return request(`/sessions/${encodeURIComponent(checkoutId)}`);
}

export function setCheckoutShipping(
  checkoutId: string,
  addressId: string,
  deliveryOptionId: string,
  expectedVersion?: number,
): Promise<CheckoutResponse> {
  return request(`/sessions/${encodeURIComponent(checkoutId)}/shipping`, {
    method: 'PUT',
    body: { addressId, deliveryOptionId, expectedVersion },
  });
}

export function setCheckoutPayment(
  checkoutId: string,
  paymentMethodId: string,
  expectedVersion?: number,
): Promise<CheckoutResponse> {
  return request(`/sessions/${encodeURIComponent(checkoutId)}/payment`, {
    method: 'PUT',
    body: { paymentMethodId, expectedVersion },
  });
}

export function placeCheckoutOrder(
  checkoutId: string,
  expectedVersion?: number,
  idempotencyKey?: string,
): Promise<PlaceOrderResponse> {
  return request(`/sessions/${encodeURIComponent(checkoutId)}/place-order`, {
    method: 'POST',
    body: { expectedVersion },
    idempotencyKey,
  });
}

export function fetchCheckoutConfirmation(token: string): Promise<CheckoutResponse> {
  return request(`/confirmations/${encodeURIComponent(token)}`);
}

export function fetchDeliveryOptions(pincode: string): Promise<DeliveryOptionsResponse> {
  return request(`/delivery-options?pincode=${encodeURIComponent(pincode)}`);
}

export function fetchCheckoutDeliveryOptions(
  checkoutId: string,
): Promise<CheckoutDeliveryOptionsResponse> {
  return request(`/sessions/${encodeURIComponent(checkoutId)}/delivery-options`);
}

export function fetchPaymentMethods(totalMinor: number): Promise<PaymentMethodsResponse> {
  return request(`/payment-methods?totalMinor=${totalMinor}`);
}

export function fetchContinueMerchandising(): Promise<CheckoutContinueMerchandisingResponse> {
  return request('/continue-merchandising');
}

export function fetchCheckoutDeliverySchedule(
  checkoutId: string,
): Promise<CheckoutDeliveryScheduleResponse> {
  return request(`/sessions/${encodeURIComponent(checkoutId)}/delivery-schedule`);
}

export const CHECKOUT_STORAGE_KEY = 'buyer_checkout_id';

export function readStoredCheckoutId(): string | null {
  if (typeof window === 'undefined') return null;
  return window.sessionStorage.getItem(CHECKOUT_STORAGE_KEY);
}

export function storeCheckoutId(checkoutId: string): void {
  if (typeof window === 'undefined') return;
  window.sessionStorage.setItem(CHECKOUT_STORAGE_KEY, checkoutId);
}

export function clearStoredCheckoutId(): void {
  if (typeof window === 'undefined') return;
  window.sessionStorage.removeItem(CHECKOUT_STORAGE_KEY);
}
