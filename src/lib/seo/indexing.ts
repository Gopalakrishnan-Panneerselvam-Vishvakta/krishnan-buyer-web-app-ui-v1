import { getEnv } from '@/config/env';

/** Only cloud-prod should be indexed by search engines. */
export function isIndexableSite(): boolean {
  return getEnv().isProduction;
}
