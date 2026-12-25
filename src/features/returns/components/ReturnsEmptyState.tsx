import Link from 'next/link';
import { accountViewHref } from '@/features/account/config/accountViews';

export function ReturnsEmptyState({ embedded = false }: { embedded?: boolean }) {
  return (
    <div className="flex flex-col items-center rounded-2xl bg-white px-6 py-12 text-center ring-1 ring-slate-200 sm:px-10">
      <span className="account-returns-empty__icon" aria-hidden>
        <ReturnsEmptyIcon />
      </span>
      <p className="mt-5 text-lg font-semibold text-slate-900">No return requests yet</p>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-500">
        Eligible delivered items can be returned from order details. When you start a return, it
        will show up here.
      </p>
      <Link
        href={accountViewHref('orders')}
        scroll={embedded ? false : undefined}
        className="mt-6 inline-flex min-h-10 items-center justify-center rounded-lg bg-[var(--brand-blue)] px-5 text-sm font-bold text-white transition hover:bg-[var(--brand-blue-dark)]"
      >
        View your orders
      </Link>
      <Link
        href="/help?policy=returns-policy"
        className="mt-3 text-sm font-semibold text-slate-500 transition hover:text-[var(--brand-blue)] hover:underline"
      >
        Returns policy
      </Link>
    </div>
  );
}

function ReturnsEmptyIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden>
      <rect
        x="6"
        y="10"
        width="36"
        height="28"
        rx="6"
        stroke="currentColor"
        strokeWidth="1.75"
        className="text-sky-200"
        fill="rgba(10, 90, 168, 0.06)"
      />
      <path
        d="M18 24h12M18 29h8"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        className="text-sky-300"
      />
      <path
        d="M28 16.5a6.5 6.5 0 1 0-1.9 4.6L30 25l-2-8.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
        className="text-[var(--brand-blue)]"
        fill="rgba(10, 90, 168, 0.08)"
      />
      <path
        d="M22.5 19.5h.01"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        className="text-[var(--brand-blue)]"
      />
    </svg>
  );
}
