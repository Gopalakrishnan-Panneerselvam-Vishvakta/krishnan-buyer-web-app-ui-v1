'use client';

import Link from 'next/link';
import { CART_HREF } from '@/features/account/config/accountViews';
import { useCart } from './CartProvider';

export function CartHeaderAction() {
  const { cart } = useCart();
  return (
    <Link
      href={CART_HREF}
      aria-label={`Cart, ${cart.itemCount} items`}
      className="group relative flex flex-col items-center justify-center rounded-md px-2 py-1 text-white transition hover:bg-white/15"
    >
      <span className="relative">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M3.5 5h1.6l1.1 1.8M7 15.5h10.2l2.3-8.2H6.2"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7 15.5 6.2 6.8 4.2 4.2"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="9" cy="19.2" r="1.35" fill="currentColor" />
          <circle cx="16.5" cy="19.2" r="1.35" fill="currentColor" />
        </svg>
        {cart.itemCount > 0 ? (
          <span className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--brand-accent)] px-1 text-[10px] font-bold leading-none text-white">
            {cart.itemCount > 99 ? '99+' : cart.itemCount}
          </span>
        ) : null}
      </span>
      <span className="mt-0.5 hidden text-[10px] font-medium text-white/95 md:block">Cart</span>
    </Link>
  );
}
