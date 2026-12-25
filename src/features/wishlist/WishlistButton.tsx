'use client';

import { useWishlist } from './WishlistProvider';

export function WishlistButton({
  productId,
  productTitle,
  className = '',
}: {
  productId: string;
  productTitle: string;
  className?: string;
}) {
  const { isWishlisted, isUpdating, toggle } = useWishlist();
  const saved = isWishlisted(productId);
  const updating = isUpdating(productId);

  return (
    <button
      type="button"
      aria-label={`${saved ? 'Remove' : 'Add'} ${productTitle} ${saved ? 'from' : 'to'} wishlist`}
      aria-pressed={saved}
      disabled={updating}
      onClick={() => void toggle(productId)}
      className={`flex h-9 w-9 items-center justify-center rounded-full bg-white/95 shadow-sm ring-1 ring-slate-200 transition hover:scale-105 hover:text-[var(--brand-blue)] disabled:cursor-wait disabled:opacity-60 ${saved ? 'text-rose-600' : 'text-slate-600'} ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill={saved ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="2"
        className="h-4 w-4"
        aria-hidden
      >
        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
      </svg>
    </button>
  );
}
