import type { SessionResponse } from './types';

export async function fetchSession(): Promise<SessionResponse> {
  const response = await fetch('/bff/v1/session', {
    credentials: 'include',
    headers: { Accept: 'application/json' },
  });
  if (!response.ok) {
    return { authenticated: false, customer: null, session: null, csrfToken: null };
  }
  return (await response.json()) as SessionResponse;
}
