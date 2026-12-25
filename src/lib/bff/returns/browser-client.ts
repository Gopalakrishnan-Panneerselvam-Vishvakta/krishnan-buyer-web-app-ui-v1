import { CORRELATION_HEADER, createCorrelationId } from '../correlation';
import { getCsrfToken } from '../csrf';
import { mapBffError } from '../errors';
import type { CreateReturnRequest, ReturnMutationResponse, ReturnsListResponse, ReturnView } from './types';

async function request<T>(
  path: string,
  options: { method?: string; body?: unknown } = {},
): Promise<T> {
  const csrfToken = getCsrfToken();
  const response = await fetch(`/bff/v1/returns${path}`, {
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

  if (response.status === 204) return undefined as T;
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

export function fetchReturns(): Promise<ReturnsListResponse> {
  return request('');
}

export function fetchReturn(returnId: string): Promise<ReturnView> {
  return request(`/${encodeURIComponent(returnId)}`);
}

export function createReturn(body: CreateReturnRequest): Promise<ReturnMutationResponse> {
  return request('', { method: 'POST', body });
}
