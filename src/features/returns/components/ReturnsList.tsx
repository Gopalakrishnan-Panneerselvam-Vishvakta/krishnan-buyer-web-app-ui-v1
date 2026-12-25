import { MediaImage } from '@/components/media/MediaImage';
import Link from 'next/link';
import { ReturnsEmptyState } from '@/features/returns/components/ReturnsEmptyState';
import {
  formatReturnDate,
  formatReturnShortId,
  reasonLabel,
  type ReturnView,
} from '@/lib/bff/returns/types';

type ReturnsListProps = {
  returns: ReturnView[];
};

export function ReturnsList({ returns }: ReturnsListProps) {
  if (returns.length === 0) {
    return <ReturnsEmptyState />;
  }

  return (
    <div className="space-y-4">
      {returns.map((item) => (
        <article key={item.id} className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-slate-50 px-5 py-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Return #{formatReturnShortId(item.id)}
              </p>
              <p className="mt-0.5 text-sm text-slate-600">
                Requested {formatReturnDate(item.createdAt)}
              </p>
            </div>
            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-900">
              {item.statusLabel}
            </span>
          </div>
          <div className="flex flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center">
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-slate-50 ring-1 ring-slate-200">
              {item.productImageUrl ? (
                <MediaImage src={item.productImageUrl} alt="" fill className="object-cover" />
              ) : null}
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-slate-900">{item.productTitle ?? 'Return item'}</p>
              <p className="mt-1 text-sm text-slate-500">
                Qty {item.quantity} · {reasonLabel(item.reasonCode)}
              </p>
            </div>
            <Link
              href={`/account/returns/${item.id}`}
              className="rounded-lg bg-[var(--brand-blue)] px-4 py-2 text-sm font-bold text-white transition hover:bg-[var(--brand-blue-dark)]"
            >
              View return
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
