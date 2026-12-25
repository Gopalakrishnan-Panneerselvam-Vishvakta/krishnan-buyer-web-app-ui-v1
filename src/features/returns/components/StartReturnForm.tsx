'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createReturn } from '@/lib/bff/returns/browser-client';
import { RETURN_REASONS } from '@/lib/bff/returns/types';
import { BffError } from '@/lib/bff/errors';
import type { OrderItemView } from '@/lib/bff/orders/types';

type StartReturnFormProps = {
  orderId: string;
  item: OrderItemView;
  onCancel: () => void;
};

export function StartReturnForm({ orderId, item, onCancel }: StartReturnFormProps) {
  const router = useRouter();
  const [reasonCode, setReasonCode] = useState<string>(RETURN_REASONS[0].code);
  const [reasonText, setReasonText] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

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
      setError(
        err instanceof BffError
          ? err.message
          : 'We could not start this return. Please try again.',
      );
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="mt-4 space-y-4 rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200"
    >
      <div>
        <p className="text-sm font-semibold text-slate-900">Return {item.productTitle}</p>
        <p className="mt-1 text-xs text-slate-500">Qty available: {item.quantity}</p>
      </div>

      <label className="block text-sm">
        <span className="font-semibold text-slate-700">Reason</span>
        <select
          value={reasonCode}
          onChange={(event) => setReasonCode(event.target.value)}
          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
        >
          {RETURN_REASONS.map((reason) => (
            <option key={reason.code} value={reason.code}>
              {reason.label}
            </option>
          ))}
        </select>
      </label>

      <label className="block text-sm">
        <span className="font-semibold text-slate-700">Quantity</span>
        <input
          type="number"
          min={1}
          max={item.quantity}
          value={quantity}
          onChange={(event) => setQuantity(Number(event.target.value))}
          className="mt-1 w-24 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
        />
      </label>

      <label className="block text-sm">
        <span className="font-semibold text-slate-700">Additional details (optional)</span>
        <textarea
          value={reasonText}
          onChange={(event) => setReasonText(event.target.value)}
          rows={3}
          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
          placeholder="Tell us more about the issue"
        />
      </label>

      {error ? <p className="text-sm font-medium text-red-600">{error}</p> : null}

      <div className="flex flex-wrap gap-2">
        <button
          type="submit"
          disabled={submitting}
          className="rounded-lg bg-[var(--brand-blue)] px-4 py-2 text-sm font-bold text-white transition hover:bg-[var(--brand-blue-dark)] disabled:opacity-60"
        >
          {submitting ? 'Submitting…' : 'Submit return request'}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
