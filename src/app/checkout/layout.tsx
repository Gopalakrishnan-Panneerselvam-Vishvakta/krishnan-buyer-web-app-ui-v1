import type { ReactNode } from 'react';

/** Checkout is authenticated and session-bound — never statically prerender. */
export const dynamic = 'force-dynamic';

export default function CheckoutLayout({ children }: { children: ReactNode }) {
  return children;
}
