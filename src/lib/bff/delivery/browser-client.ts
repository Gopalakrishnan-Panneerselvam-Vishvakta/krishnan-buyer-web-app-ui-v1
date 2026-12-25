import { CORRELATION_HEADER, createCorrelationId } from '../correlation';
import { mapBffError } from '../errors';
import type { DeliveryEstimateResponse } from './types';

/**
 * Browser-side delivery estimate lookup for the PDP "Deliver to" modal.
 * Calls the same-origin `/bff/v1` route (proxied to the BFF) — see ADR 0002.
 */
export async function fetchDeliveryEstimate(
  productId: string,
  pincode: string,
): Promise<DeliveryEstimateResponse> {
  const params = new URLSearchParams({ productId, pincode });
  const response = await fetch(`/bff/v1/delivery/estimate?${params.toString()}`, {
    credentials: 'include',
    headers: {
      Accept: 'application/json',
      [CORRELATION_HEADER]: createCorrelationId(),
    },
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
  return (await response.json()) as DeliveryEstimateResponse;
}
