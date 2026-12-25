import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MediaImage } from '@/components/media/MediaImage';
import { getSharedWishlist } from '@/lib/bff/customer/client';
import { itemHref, normalizeWishlistItem } from '@/features/wishlist/wishlist-helpers';

type PageProps = {
  params: Promise<{ token: string }>;
};

export const metadata: Metadata = {
  title: 'Shared list',
  robots: { index: false, follow: false },
};

export default async function SharedListPage({ params }: PageProps) {
  const { token } = await params;
  if (!token) notFound();

  let shared;
  try {
    shared = await getSharedWishlist(token);
  } catch {
    notFound();
  }

  const items = shared.items.map(normalizeWishlistItem);

  return (
    <main className="mx-auto w-full max-w-[1100px] px-[var(--page-gutter)] py-8 sm:px-[var(--page-gutter-md)]">
      <header className="space-y-2 border-b border-stone-200 pb-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-stone-500">
          Private shared list
        </p>
        <h1 className="font-serif text-4xl font-semibold tracking-tight text-slate-950">
          {shared.listName}
        </h1>
        <p className="text-sm text-stone-600">
          Read-only view · {items.length} item{items.length === 1 ? '' : 's'}
        </p>
      </header>

      {items.length === 0 ? (
        <p className="mt-10 text-sm text-stone-500">This list is empty.</p>
      ) : (
        <ul className="mt-6 divide-y divide-stone-100 rounded-2xl bg-white ring-1 ring-stone-200/80">
          {items.map((item) => (
            <li key={item.id} className="grid gap-4 p-5 sm:grid-cols-[6.5rem_minmax(0,1fr)_auto] sm:items-center">
              <Link
                href={itemHref(item)}
                className="relative aspect-square overflow-hidden rounded-xl bg-stone-50"
              >
                {item.imageUrl ? (
                  <MediaImage
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    className="object-contain p-2"
                  />
                ) : null}
              </Link>
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wide text-stone-400">
                  {item.brand}
                </p>
                <Link
                  href={itemHref(item)}
                  className="mt-1 line-clamp-2 font-bold text-[var(--brand-link)] hover:underline"
                >
                  {item.title}
                </Link>
                <p className="mt-2 text-lg font-bold text-slate-950">{item.priceLabel}</p>
                <p
                  className={`mt-1 text-xs font-bold ${item.inStock ? 'text-emerald-700' : 'text-rose-600'}`}
                >
                  {item.inStock ? 'In stock' : 'Currently unavailable'}
                </p>
              </div>
              <Link
                href={itemHref(item)}
                className="inline-flex min-h-10 items-center justify-center rounded-full bg-[var(--brand-blue)] px-4 text-sm font-bold text-white"
              >
                View
              </Link>
            </li>
          ))}
        </ul>
      )}

      <p className="mt-8 text-center text-sm text-stone-500">
        <Link href="/" className="font-semibold text-[var(--brand-link)] hover:underline">
          Continue shopping on Eythal
        </Link>
      </p>
    </main>
  );
}
