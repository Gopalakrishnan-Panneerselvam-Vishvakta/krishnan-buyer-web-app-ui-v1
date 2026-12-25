/**
 * Buyer BFF public API contract metadata.
 * Schemas: buyer-web-app-bff-v1/openapi/bff-v1.yaml
 */
export const BFF_API_VERSION = 'v1';
export const BFF_API_PREFIX = `/bff/${BFF_API_VERSION}` as const;
export const BFF_SESSION_COOKIE = 'buyer_session';
export const BFF_CORRELATION_HEADER = 'X-Correlation-Id';
