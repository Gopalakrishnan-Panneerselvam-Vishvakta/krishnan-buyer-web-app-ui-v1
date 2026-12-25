'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useCart } from '@/features/cart/CartProvider';

type OrderTrackBuyAgainButtonProps = {
  productId: string;
  productTitle: string;
  quantity?: number;
};

export function OrderTrackBuyAgainButton({
  productId,
  productTitle,
  quantity = 1,
}: OrderTrackBuyAgainButtonProps) {
  const { add, isUpdating, refresh } = useCart();
  const updating = isUpdating(productId);
  const [added, setAdded] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  useEffect(() => {
    if (!added) return;
    const timer = window.setTimeout(() => setAdded(false), 2400);
    return () => window.clearTimeout(timer);
  }, [added]);

  async function onBuyAgain() {
    setLocalError(null);
    const success = await add(productId, quantity);
    if (success) {
      setAdded(true);
      return;
    }
    setLocalError('Could not add this item to your cart. Please try again.');
    await refresh();
  }

  return (
    <div className="account-order-track__buy-again">
      <button
        type="button"
        disabled={updating}
        aria-busy={updating}
        className={`account-order-track__buy-btn${added ? ' account-order-track__buy-btn--success' : ''}`}
        onClick={() => void onBuyAgain()}
      >
        {updating ? 'Adding…' : added ? 'Added to cart' : 'Buy it again'}
      </button>
      {added ? (
        <p className="account-order-track__buy-success" role="status">
          {productTitle} is in your cart.{' '}
          <Link href="/cart" className="account-order-track__buy-success-link">
            View cart
          </Link>
        </p>
      ) : (
        <p className="account-order-track__buy-note">Add this item to your cart again</p>
      )}
      {localError ? (
        <p className="account-order-track__buy-error" role="alert">
          {localError}
        </p>
      ) : null}
    </div>
  );
}
