export type BffErrorCode =
  | 'UNAUTHENTICATED'
  | 'UNAUTHORIZED'
  | 'NOT_FOUND'
  | 'VALIDATION_FAILED'
  | 'RATE_LIMITED'
  | 'DEPENDENCY_UNAVAILABLE'
  | 'UNEXPECTED_ERROR'
  | string;

export class BffError extends Error {
  readonly status: number;
  readonly code: BffErrorCode;
  readonly correlationId?: string;

  constructor(status: number, code: BffErrorCode, message: string, correlationId?: string) {
    super(message);
    this.name = 'BffError';
    this.status = status;
    this.code = code;
    this.correlationId = correlationId;
  }
}

export function mapBffError(status: number, code?: string, message?: string): BffError {
  const safeMessage = message ?? 'Something went wrong. Please try again.';
  if (status === 401) return new BffError(status, 'UNAUTHENTICATED', safeMessage);
  if (status === 403) return new BffError(status, 'UNAUTHORIZED', safeMessage);
  if (status === 404) return new BffError(status, 'NOT_FOUND', safeMessage);
  if (status === 429) return new BffError(status, 'RATE_LIMITED', safeMessage);
  if (status >= 500) return new BffError(status, 'DEPENDENCY_UNAVAILABLE', safeMessage);
  return new BffError(status, code ?? 'UNEXPECTED_ERROR', safeMessage);
}
