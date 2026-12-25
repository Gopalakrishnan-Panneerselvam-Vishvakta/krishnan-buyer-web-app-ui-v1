import Link from 'next/link';
import { accountViewHref } from '@/features/account/config/accountViews';

export function CancelledOrdersEmptyState({ embedded = false }: { embedded?: boolean }) {
  return (
    <div className="flex flex-col items-center rounded-2xl bg-white px-6 py-12 text-center ring-1 ring-slate-200 sm:px-10">
      <span className="account-returns-empty__icon" aria-hidden>
        <CancelledEmptyIcon />
      </span>
      <p className="mt-5 text-lg font-semibold text-slate-900">No cancelled orders</p>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-500">
        When you cancel an order before it ships, it will appear here for your records.
      </p>
      <Link
        href={accountViewHref('orders')}
        scroll={embedded ? false : undefined}
        className="mt-6 inline-flex min-h-10 items-center justify-center rounded-lg bg-[var(--brand-blue)] px-5 text-sm font-bold text-white transition hover:bg-[var(--brand-blue-dark)]"
      >
        View your orders
      </Link>
      <Link
        href="/help"
        className="mt-3 text-sm font-semibold text-slate-500 transition hover:text-[var(--brand-blue)] hover:underline"
      >
        Help with cancellations
      </Link>
    </div>
  );
}

function CancelledEmptyIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden>
      <rect
        x="10"
        y="12"
        width="28"
        height="24"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.75"
        fill="rgba(10, 90, 168, 0.06)"
      />
      <path
        d="M18 24h12"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        opacity="0.45"
      />
      <circle cx="34" cy="16" r="7" fill="#fff" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M31.5 16h5M34 13.5v5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        transform="rotate(45 34 16)"
      />
    </svg>
  );
}
