'use client';

import Link from 'next/link';
import { WISHLIST_HREF } from '@/features/account/config/accountViews';
import { useWishlist } from './WishlistProvider';

export function WishlistHeaderAction() {
  const { count } = useWishlist();
  return (
    <Link
      href={WISHLIST_HREF}
      aria-label={`Wishlist, ${count} items`}
      className="group relative flex flex-col items-center justify-center rounded-md px-2 py-1 text-white transition hover:bg-white/15"
    >
      <span className="relative">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M12 20.5s-7.2-4.35-9.3-8.4C1.2 9.2 2.1 6.2 4.7 5c2.1-1 4.3-.3 5.5 1.2L12 8l1.8-1.8C15 4.7 17.2 4 19.3 5c2.6 1.2 3.5 4.2 2 7.1-2.1 4.05-9.3 8.4-9.3 8.4z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
            className="transition group-hover:fill-white/20"
          />
        </svg>
        {count > 0 ? (
          <span className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--brand-accent)] px-1 text-[10px] font-bold leading-none text-white">
            {count > 99 ? '99+' : count}
          </span>
        ) : null}
      </span>
      <span className="mt-0.5 hidden text-[10px] font-medium text-white/95 md:block">
        Wishlist
      </span>
    </Link>
  );
}
