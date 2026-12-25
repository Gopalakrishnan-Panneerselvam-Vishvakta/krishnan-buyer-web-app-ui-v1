'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ReturnsEmptyState } from '@/features/returns/components/ReturnsEmptyState';
import { fetchReturns } from '@/lib/bff/returns/browser-client';
import type { ReturnView } from '@/lib/bff/returns/types';
import { BffError } from '@/lib/bff/errors';
import { fetchSession } from '@/lib/bff/session/browser-client';
import { formatOrderDate } from '@/lib/bff/orders/types';

export function ReturnsPageContent({ embedded = false }: { embedded?: boolean }) {
  const router = useRouter();
  const [returns, setReturns] = useState<ReturnView[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    void (async () => {
      const session = await fetchSession();
      if (!session.authenticated) {
        router.replace('/login?returnUrl=%2Faccount%2Freturns');
        return;
      }
      try {
        const response = await fetchReturns();
        setReturns(response.items);
      } catch (err) {
        setError(err instanceof BffError ? err.message : 'Returns could not be loaded.');
      } finally {
        setLoading(false);
      }
    })();
  }, [router]);

  if (loading) {
    return <div className="min-h-[20rem] animate-pulse rounded-3xl bg-slate-100" aria-label="Loading returns" />;
  }

  return (
    <section className={embedded ? undefined : 'mx-auto max-w-5xl'}>
      {embedded ? null : (
        <div className="mb-6">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Your returns</h1>
          <p className="mt-2 text-sm text-slate-600">Track pickup, inspection, and refund progress in one place.</p>
        </div>
      )}
      {error ? <p role="alert" className="mb-4 text-sm font-semibold text-rose-600">{error}</p> : null}
      {returns.length > 0 ? (
        <ul className="space-y-4">
          {returns.map((item) => (
            <li key={item.id}>
              <Link
                href={`/account/returns/${item.id}`}
                className="block rounded-2xl bg-white p-6 ring-1 ring-slate-200 transition hover:ring-[var(--brand-blue)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-500">Return {item.id}</p>
                    <h2 className="text-lg font-bold text-slate-900">{item.statusLabel}</h2>
                    <p className="mt-1 text-sm text-slate-600">
                      Order {item.orderId} · Requested {formatOrderDate(item.createdAt)}
                    </p>
                  </div>
                  <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-800">
                    {item.refundStatus ?? 'pending'}
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <ReturnsEmptyState embedded={embedded} />
      )}
    </section>
  );
}
