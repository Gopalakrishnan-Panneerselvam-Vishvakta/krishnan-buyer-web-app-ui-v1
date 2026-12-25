import { CORRELATION_HEADER, createCorrelationId } from '../correlation';
import { BffError, mapBffError } from '../errors';
import type {
  ForgotPasswordRequest,
  LoginRequest,
  LoginResponse,
  PasswordAuthResponse,
  PasswordLoginRequest,
  PasswordRegisterRequest,
  ResetPasswordRequest,
} from './types';

const BFF_PREFIX = '/bff/v1';

interface BrowserBffRequest {
  method?: string;
  body?: unknown;
  headers?: HeadersInit;
}

async function browserBffFetch<T>(path: string, options: BrowserBffRequest = {}): Promise<T> {
  const { body, method, headers } = options;
  const correlationId = createCorrelationId();

  const response = await fetch(`${BFF_PREFIX}${path}`, {
    method,
    credentials: 'include',
    headers: {
      Accept: 'application/json',
      ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      [CORRELATION_HEADER]: correlationId,
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  if (response.status === 204 || response.status === 202) {
    return undefined as T;
  }

  if (!response.ok) {
    let envelope: { error?: { code?: string; message?: string } } | null = null;
    try {
      envelope = await response.json();
    } catch {
      envelope = null;
    }
    throw mapBffError(response.status, envelope?.error?.code, envelope?.error?.message);
  }

  return (await response.json()) as T;
}

function withReturnUrl(path: string, returnUrl?: string) {
  if (!returnUrl || returnUrl === '/') {
    return path;
  }
  const params = new URLSearchParams({ returnUrl });
  return `${path}?${params.toString()}`;
}

export async function initiateLogin(returnUrl = '/'): Promise<LoginResponse> {
  const payload: LoginRequest = { returnUrl };
  return browserBffFetch<LoginResponse>('/auth/login', {
    method: 'POST',
    body: payload,
  });
}

export async function registerWithPassword(
  payload: PasswordRegisterRequest,
  returnUrl = '/',
): Promise<PasswordAuthResponse> {
  return browserBffFetch<PasswordAuthResponse>(withReturnUrl('/auth/register', returnUrl), {
    method: 'POST',
    body: payload,
  });
}

export async function loginWithPassword(
  payload: PasswordLoginRequest,
  returnUrl = '/',
): Promise<PasswordAuthResponse> {
  return browserBffFetch<PasswordAuthResponse>(withReturnUrl('/auth/password', returnUrl), {
    method: 'POST',
    body: payload,
  });
}

export async function requestPasswordReset(email: string): Promise<void> {
  const payload: ForgotPasswordRequest = { email };
  await browserBffFetch<void>('/auth/password/forgot', {
    method: 'POST',
    body: payload,
  });
}

export async function resetPassword(token: string, newPassword: string): Promise<void> {
  const payload: ResetPasswordRequest = { token, newPassword };
  await browserBffFetch<void>('/auth/password/reset', {
    method: 'POST',
    body: payload,
  });
}

export async function logout(): Promise<void> {
  await browserBffFetch<void>('/auth/logout', { method: 'POST' });
}

export { BffError };
