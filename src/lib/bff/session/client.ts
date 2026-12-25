import 'server-only';

import { bffFetch } from '../http';
import type { SessionResponse } from './types';

export async function getSession(): Promise<SessionResponse> {
  return bffFetch<SessionResponse>('/bff/v1/session');
}
