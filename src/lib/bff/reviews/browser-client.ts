import { CORRELATION_HEADER, createCorrelationId } from '../correlation';
import { getCsrfToken } from '../csrf';
import { mapBffError } from '../errors';
import type { CreateReviewRequest, CreateReviewResponse, ProductReviewsResponse } from './types';

async function request<T>(
  path: string,
  options: { method?: string; body?: unknown } = {},
): Promise<T> {
  const csrfToken = getCsrfToken();
  const response = await fetch(`/bff/v1${path}`, {
    method: options.method ?? 'GET',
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

export function fetchProductReviews(productId: string): Promise<ProductReviewsResponse> {
  return request(`/products/${encodeURIComponent(productId)}/reviews`);
}

export function createReview(body: CreateReviewRequest): Promise<CreateReviewResponse> {
  return request('/reviews', { method: 'POST', body });
}
