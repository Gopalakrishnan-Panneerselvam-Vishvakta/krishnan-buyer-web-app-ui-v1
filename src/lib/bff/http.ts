import 'server-only';

import { cookies, headers } from 'next/headers';
import { getApiBaseUrl } from '@/config/env';
import { BffError, mapBffError } from './errors';
import { CORRELATION_HEADER, createCorrelationId } from './correlation';

const DEFAULT_TIMEOUT_MS = 10_000;

interface BffFetchOptions extends Omit<RequestInit, 'body'> {
  body?: unknown;
  timeoutMs?: number;
}

interface ApiErrorEnvelope {
  error?: {
    code?: string;
    message?: string;
    correlationId?: string;
  };
}

async function buildCookieHeader(): Promise<string> {
  const cookieStore = await cookies();
  return cookieStore
    .getAll()
    .map((cookie) => `${cookie.name}=${cookie.value}`)
    .join('; ');
}

export async function bffFetch<T>(path: string, options: BffFetchOptions = {}): Promise<T> {
  const { body, timeoutMs = DEFAULT_TIMEOUT_MS, ...init } = options;
  const headerStore = await headers();
  const correlationId = headerStore.get(CORRELATION_HEADER) ?? createCorrelationId();
  const cookieHeader = await buildCookieHeader();

  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const url = `${getApiBaseUrl()}${normalizedPath}`;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      ...init,
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
        ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
        [CORRELATION_HEADER]: correlationId,
        ...(cookieHeader ? { Cookie: cookieHeader } : {}),
        ...init.headers,
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
      cache: 'no-store',
    });

    if (response.status === 204) {
      return undefined as T;
    }

    if (!response.ok) {
      let envelope: ApiErrorEnvelope | null = null;
      try {
        envelope = (await response.json()) as ApiErrorEnvelope;
      } catch {
        envelope = null;
      }
      throw mapBffError(
        response.status,
        envelope?.error?.code,
        envelope?.error?.message,
      );
    }

    return (await response.json()) as T;
  } catch (error) {
    if (error instanceof BffError) {
      throw error;
    }
    if (error instanceof Error && error.name === 'AbortError') {
      throw new BffError(504, 'DEPENDENCY_UNAVAILABLE', 'The request timed out. Please try again.');
    }
    throw new BffError(503, 'DEPENDENCY_UNAVAILABLE', 'The service is temporarily unavailable.');
  } finally {
    clearTimeout(timeout);
  }
}
