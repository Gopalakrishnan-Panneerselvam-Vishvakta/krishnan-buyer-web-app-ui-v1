'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createReturn } from '@/lib/bff/returns/browser-client';
import { RETURN_REASONS } from '@/lib/bff/returns/types';
import { BffError } from '@/lib/bff/errors';
import type { OrderItemView } from '@/lib/bff/orders/types';

export function OrderReturnDialog({
  orderId,
  item,
  label = 'Return this item',
  triggerClassName = 'text-sm font-semibold text-[var(--brand-link)] hover:underline',
}: {
  orderId: string;
  item: OrderItemView;
  label?: string;
  triggerClassName?: string;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [reasonCode, setReasonCode] = useState<string>(RETURN_REASONS[0].code);
  const [reasonText, setReasonText] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!item.returnEligible) return null;

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const response = await createReturn({
        orderId,
        orderItemId: item.id,
        reasonCode,
        reasonText: reasonText.trim() || undefined,
        quantity,
      });
      router.push(`/account/returns/${response.item.id}`);
      router.refresh();
    } catch (err) {
      setError(err instanceof BffError ? err.message : 'Return could not be created.');
      setSubmitting(false);
    }
  }

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={triggerClassName}>
        {label}
      </button>
      {open ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <form
            onSubmit={(event) => void onSubmit(event)}
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
          >
            <h2 className="text-lg font-bold text-slate-950">Start a return</h2>
            <p className="mt-1 text-sm text-slate-600">{item.productTitle}</p>
            <label className="mt-4 block text-sm font-semibold text-slate-700">
              Reason
              <select
                value={reasonCode}
                onChange={(event) => setReasonCode(event.target.value)}
                className="mt-1 min-h-10 w-full rounded-lg border border-slate-200 px-3"
              >
                {RETURN_REASONS.map((reason) => (
                  <option key={reason.code} value={reason.code}>
                    {reason.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="mt-3 block text-sm font-semibold text-slate-700">
              Quantity
              <input
                type="number"
                min={1}
                max={item.quantity}
                value={quantity}
                onChange={(event) => setQuantity(Number(event.target.value))}
                className="mt-1 min-h-10 w-24 rounded-lg border border-slate-200 px-3"
              />
            </label>
            <label className="mt-3 block text-sm font-semibold text-slate-700">
              Additional details
              <textarea
                value={reasonText}
                onChange={(event) => setReasonText(event.target.value)}
                className="mt-1 min-h-20 w-full rounded-lg border border-slate-200 px-3 py-2"
              />
            </label>
            {error ? (
              <p role="alert" className="mt-3 text-sm font-semibold text-rose-600">
                {error}
              </p>
            ) : null}
            <div className="mt-5 flex gap-3">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex-1 rounded-lg border border-slate-200 py-2 text-sm font-bold text-slate-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="flex-1 rounded-lg bg-[var(--brand-blue)] py-2 text-sm font-bold text-white disabled:opacity-60"
              >
                {submitting ? 'Submitting…' : 'Submit return'}
              </button>
            </div>
          </form>
        </div>
      ) : null}
    </>
  );
}
