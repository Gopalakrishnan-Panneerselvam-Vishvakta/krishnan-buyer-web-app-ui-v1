'use client';

import { MediaImage } from '@/components/media/MediaImage';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { logout } from '@/lib/bff/auth/browser-client';
import { accountViewHref, CART_HREF, WISHLIST_HREF } from '@/features/account/config/accountViews';
import {
  formatOrderDate,
  primaryItemImage,
  primaryItemTitle,
  type OrderView,
} from '@/lib/bff/orders/types';

type AccountMenuProps = {
  displayName: string | null;
  activeOrder?: OrderView | null;
};

type MenuLink = {
  href: string;
  label: string;
};

const ACCOUNT_LINKS: MenuLink[] = [
  { href: accountViewHref('dashboard'), label: 'Home' },
  { href: accountViewHref('orders'), label: 'Orders' },
  { href: accountViewHref('profile'), label: 'Personal info' },
  { href: accountViewHref('addresses'), label: 'Addresses' },
  { href: accountViewHref('settings'), label: 'Notifications' },
  { href: accountViewHref('security'), label: 'Password & security' },
];

const SUPPORT_LINKS: MenuLink[] = [
  { href: WISHLIST_HREF, label: 'Wishlist' },
  { href: CART_HREF, label: 'Cart' },
  { href: accountViewHref('help'), label: 'Help' },
  { href: '/contact', label: 'Contact Eythal' },
];

/** Baymard: 300–500ms hover delay prevents flicker. */
const CLOSE_DELAY_MS = 380;

export function AccountMenu({ displayName, activeOrder = null }: AccountMenuProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const isAuthenticated = Boolean(displayName);
  const firstName = displayName ? (displayName.split(' ')[0] ?? displayName) : null;

  function cancelClose() {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }

  function scheduleClose() {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpen(false), CLOSE_DELAY_MS);
  }

  useEffect(() => cancelClose, []);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  async function handleSignOut() {
    setSigningOut(true);
    try {
      await logout();
      window.location.href = '/';
    } catch {
      setSigningOut(false);
    }
  }

  const triggerHref = isAuthenticated ? '/account' : '/login';

  return (
    <div
      ref={containerRef}
      className="relative hidden sm:block"
      onMouseEnter={() => {
        cancelClose();
        setOpen(true);
      }}
      onMouseLeave={scheduleClose}
    >
      <Link
        href={triggerHref}
        className="group flex items-center gap-2 rounded-md border border-transparent px-2.5 py-1.5 transition hover:border-white/35 hover:bg-white/15"
        aria-haspopup="true"
        aria-expanded={open}
        onFocus={() => setOpen(true)}
      >
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/20 text-white transition group-hover:bg-white/25">
          <UserIcon />
        </span>
        <span className="min-w-0 text-left leading-tight">
          {isAuthenticated ? (
            <>
              <span className="block text-[12px] font-medium text-white/90">Hello, {firstName}</span>
              <span className="flex items-center gap-1 text-[13px] font-bold text-white">
                Account &amp; orders
                <ChevronDownIcon />
              </span>
            </>
          ) : (
            <>
              <span className="block text-[12px] font-medium text-white/90">Welcome</span>
              <span className="flex items-center gap-1 text-[13px] font-bold text-white">
                Sign in<span className="font-semibold text-white/85"> / Register</span>
                <ChevronDownIcon />
              </span>
            </>
          )}
        </span>
      </Link>

      {open ? (
        <div className="account-flyout">
          <span className="account-flyout__caret" aria-hidden />
          <div className="account-flyout__panel">
            {isAuthenticated ? (
              <AuthenticatedPanel
                firstName={firstName}
                activeOrder={activeOrder}
                signingOut={signingOut}
                onSignOut={handleSignOut}
                onNavigate={() => setOpen(false)}
              />
            ) : (
              <GuestPanel router={router} onNavigate={() => setOpen(false)} />
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function AuthenticatedPanel({
  firstName,
  activeOrder,
  signingOut,
  onSignOut,
  onNavigate,
}: {
  firstName: string | null;
  activeOrder: OrderView | null;
  signingOut: boolean;
  onSignOut: () => void;
  onNavigate: () => void;
}) {
  return (
    <>
      <header className="account-flyout__header">
        <div className="min-w-0">
          <p className="account-flyout__kicker">Signed in as</p>
          <p className="account-flyout__name">{firstName}</p>
        </div>
        <button
          type="button"
          onClick={onSignOut}
          disabled={signingOut}
          className="account-flyout__signout"
        >
          {signingOut ? 'Signing out…' : 'Sign out'}
        </button>
      </header>

      {activeOrder ? <ActiveOrderSnippet order={activeOrder} onNavigate={onNavigate} /> : null}

      <div className="account-flyout__columns">
        <MenuColumn title="Your account" links={ACCOUNT_LINKS} onNavigate={onNavigate} />
        <MenuColumn title="Lists & support" links={SUPPORT_LINKS} onNavigate={onNavigate} />
      </div>
    </>
  );
}

function ActiveOrderSnippet({
  order,
  onNavigate,
}: {
  order: OrderView;
  onNavigate: () => void;
}) {
  const imageUrl = primaryItemImage(order);
  const deliveryHint = order.estimatedDeliveryAt
    ? `Arriving by ${formatOrderDate(order.estimatedDeliveryAt)}`
    : `Placed ${formatOrderDate(order.placedAt)}`;

  return (
    <div className="account-flyout__order-wrap">
      <Link
        href={`/account/orders/${order.id}`}
        onClick={onNavigate}
        className="account-flyout__order"
      >
        <span className="account-flyout__order-media">
          {imageUrl ? (
            <MediaImage src={imageUrl} alt="" fill className="object-cover" />
          ) : (
            <PackageIcon />
          )}
        </span>
        <span className="min-w-0 flex-1">
          <span className="account-flyout__order-status">{order.statusLabel}</span>
          <span className="account-flyout__order-title">{primaryItemTitle(order)}</span>
          <span className="account-flyout__order-meta">{deliveryHint}</span>
        </span>
        <span className="account-flyout__order-link">
          View
          <ChevronRightIcon />
        </span>
      </Link>
    </div>
  );
}

function GuestPanel({
  router,
  onNavigate,
}: {
  router: ReturnType<typeof useRouter>;
  onNavigate: () => void;
}) {
  return (
    <>
      <div className="account-flyout__guest">
        <p className="account-flyout__guest-title">Access your account</p>
        <p className="account-flyout__guest-copy">
          Sign in to manage orders, addresses, and saved items.
        </p>
        <button
          type="button"
          onClick={() => {
            onNavigate();
            router.push('/login');
          }}
          className="account-flyout__guest-cta"
        >
          Sign in
        </button>
        <p className="account-flyout__guest-sub">
          New customer?{' '}
          <Link href="/login" onClick={onNavigate} className="account-flyout__text-link">
            Create an account
          </Link>
        </p>
      </div>
      <div className="account-flyout__columns">
        <MenuColumn title="Your account" links={ACCOUNT_LINKS} onNavigate={onNavigate} />
        <MenuColumn title="Lists & support" links={SUPPORT_LINKS} onNavigate={onNavigate} />
      </div>
    </>
  );
}

function MenuColumn({
  title,
  links,
  onNavigate,
}: {
  title: string;
  links: MenuLink[];
  onNavigate: () => void;
}) {
  return (
    <div className="account-flyout__col">
      <p className="account-flyout__col-title">{title}</p>
      <ul className="account-flyout__list">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} onClick={onNavigate} className="account-flyout__list-link">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function PackageIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden className="text-slate-400">
      <path
        d="M3 7.5l9-4.5 9 4.5M3 7.5v9l9 4.5 9-4.5v-9M3 7.5l9 4.5m0 0v9"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M5 19c1.5-3 4-4.5 7-4.5S17.5 16 19 19"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      className="shrink-0 text-white/70"
    >
      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
