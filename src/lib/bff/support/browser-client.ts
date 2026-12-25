import { CORRELATION_HEADER, createCorrelationId } from '../correlation';
import { getCsrfToken } from '../csrf';
import { mapBffError } from '../errors';
import type { ContactRequest, ContactTicketResponse } from './types';

export async function submitContactTicket(
  body: ContactRequest,
): Promise<ContactTicketResponse> {
  const csrfToken = getCsrfToken();
  const response = await fetch('/bff/v1/contact', {
    method: 'POST',
    credentials: 'include',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      [CORRELATION_HEADER]: createCorrelationId(),
      ...(csrfToken ? { 'X-CSRF-Token': csrfToken } : {}),
    },
    body: JSON.stringify(body),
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
  return (await response.json()) as ContactTicketResponse;
}
