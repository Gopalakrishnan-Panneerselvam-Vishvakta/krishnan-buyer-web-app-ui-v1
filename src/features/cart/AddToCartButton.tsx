'use client';

import { useCart } from './CartProvider';

type AddToCartButtonProps = {
  productId: string;
  productTitle: string;
  quantity?: number;
  className?: string;
  compact?: boolean;
  iconOnly?: boolean;
  label?: string;
};

export function AddToCartButton({
  productId,
  productTitle,
  quantity = 1,
  className = '',
  compact = false,
  iconOnly = false,
  label,
}: AddToCartButtonProps) {
  const { add, isUpdating } = useCart();
  const updating = isUpdating(productId);

  return (
    <button
      type="button"
      disabled={updating}
      aria-label={`Add ${productTitle} to cart`}
      onClick={() => void add(productId, quantity)}
      className={
        className ||
        `inline-flex items-center justify-center rounded-full bg-[var(--brand-accent)] px-3 py-2 text-[11px] font-bold text-white transition hover:bg-[var(--brand-accent-dark)] disabled:cursor-wait disabled:opacity-60 ${
          compact ? 'min-h-9' : 'min-h-10'
        }`
      }
    >
      {iconOnly ? <CartIcon /> : updating ? 'Adding…' : (label ?? 'Add to cart')}
    </button>
  );
}

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4" aria-hidden>
      <circle cx="9" cy="20" r="1" />
      <circle cx="17" cy="20" r="1" />
      <path d="M2 3h2l1.6 9.6a1 1 0 0 0 1 .8h9.8a1 1 0 0 0 1-.8L19 8H6" />
    </svg>
  );
}
