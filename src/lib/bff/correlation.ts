import { BFF_CORRELATION_HEADER } from './contract';

export const CORRELATION_HEADER = BFF_CORRELATION_HEADER;

export function createCorrelationId(): string {
  return crypto.randomUUID();
}
