'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { fetchReturn } from '@/lib/bff/returns/browser-client';
import type { ReturnView } from '@/lib/bff/returns/types';
import { BffError } from '@/lib/bff/errors';
import { fetchSession } from '@/lib/bff/session/browser-client';
import { formatOrderDate } from '@/lib/bff/orders/types';

export function ReturnDetailPageContent({ returnId }: { returnId: string }) {
  const router = useRouter();
  const [item, setItem] = useState<ReturnView | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    void (async () => {
      const session = await fetchSession();
      if (!session.authenticated) {
        router.replace(`/login?returnUrl=${encodeURIComponent(`/account/returns/${returnId}`)}`);
        return;
      }
      try {
        setItem(await fetchReturn(returnId));
      } catch (err) {
        setError(err instanceof BffError ? err.message : 'Return could not be loaded.');
      }
    })();
  }, [returnId, router]);

  if (error) {
    return (
      <section className="rounded-2xl bg-white p-8 text-center ring-1 ring-slate-200">
        <p className="font-semibold text-slate-900">{error}</p>
        <Link href="/account/returns" className="mt-4 inline-flex text-sm font-bold text-[var(--brand-link)]">
          Back to returns
        </Link>
      </section>
    );
  }

  if (!item) {
    return <div className="min-h-[20rem] animate-pulse rounded-3xl bg-slate-100" aria-label="Loading return" />;
  }

  return (
    <section className="mx-auto max-w-4xl space-y-6">
      <Link href="/account/returns" className="text-sm font-semibold text-[var(--brand-link)] hover:underline">
        ← Back to returns
      </Link>
      <div className="rounded-2xl bg-white p-6 ring-1 ring-slate-200">
        <p className="text-sm font-semibold text-slate-500">Return {item.id}</p>
        <h1 className="mt-1 text-2xl font-bold text-slate-950">{item.statusLabel}</h1>
        <p className="mt-2 text-sm text-slate-600">
          Reason: {item.reasonCode.replace(/_/g, ' ')}
          {item.reasonText ? ` — ${item.reasonText}` : ''}
        </p>
        <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-slate-500">Refund method</dt>
            <dd className="font-semibold text-slate-900">{item.refundMethod ?? '—'}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Refund status</dt>
            <dd className="font-semibold text-slate-900">{item.refundStatus ?? 'pending'}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Pickup window</dt>
            <dd className="font-semibold text-slate-900">
              {item.pickupWindowStart && item.pickupWindowEnd
                ? `${formatOrderDate(item.pickupWindowStart)} – ${formatOrderDate(item.pickupWindowEnd)}`
                : 'To be scheduled'}
            </dd>
          </div>
          <div>
            <dt className="text-slate-500">Linked order</dt>
            <dd>
              <Link href={`/account/orders/${item.orderId}`} className="font-semibold text-[var(--brand-link)] hover:underline">
                View order
              </Link>
            </dd>
          </div>
        </dl>
      </div>

      <section className="rounded-2xl bg-white ring-1 ring-slate-200">
        <div className="border-b border-slate-100 px-5 py-4">
          <h2 className="text-lg font-semibold text-slate-900">Return timeline</h2>
        </div>
        <ol className="space-y-0 px-5 py-4">
          {item.events.map((event, index) => (
            <li key={event.id} className="relative border-l-2 border-slate-200 py-3 pl-6 last:pb-0">
              {index < item.events.length - 1 ? (
                <span className="absolute -left-[5px] top-4 h-2 w-2 rounded-full bg-[var(--brand-blue)]" aria-hidden />
              ) : (
                <span className="absolute -left-[5px] top-4 h-2 w-2 rounded-full bg-emerald-500" aria-hidden />
              )}
              <p className="font-semibold text-slate-900">{event.message}</p>
              <p className="text-xs text-slate-500">{formatOrderDate(event.occurredAt)}</p>
            </li>
          ))}
        </ol>
      </section>
    </section>
  );
}
