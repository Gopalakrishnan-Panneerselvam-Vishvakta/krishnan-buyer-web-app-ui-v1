'use client';

import { useEffect, type ReactNode } from 'react';
import type { AccountHubView } from '@/features/account/config/accountViews';

/**
 * Keeps the account hub viewport pinned to the top when switching sections so
 * the sticky left nav does not jump from a leftover scroll position.
 */
export function AccountHubScrollReset({
  view,
  children,
}: {
  view: AccountHubView;
  children: ReactNode;
}) {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [view]);

  return children;
}
