'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  ACCOUNT_SIDE_NAV_GROUPS,
  type AccountSideNavIcon,
} from '@/features/account/config/navigation';
import { type AccountHubView } from '@/features/account/config/accountViews';
import { useCart } from '@/features/cart/CartProvider';
import { logout } from '@/lib/bff/auth/browser-client';

export type AccountBadgeCounts = {
  orders?: number;
  cancelledOrders?: number;
  wishlist?: number;
  returns?: number;
  addresses?: number;
  cart?: number;
};

export function AccountSideNav({
  badges,
  activeView,
  firstName,
}: {
  badges: AccountBadgeCounts;
  activeView: AccountHubView;
  firstName: string;
}) {
  const { cart } = useCart();
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(() => {
    const open: Record<string, boolean> = {};
    for (const group of ACCOUNT_SIDE_NAV_GROUPS) {
      open[group.id] = true;
    }
    return open;
  });
  const [signingOut, setSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState<string | null>(null);

  const resolvedBadges: AccountBadgeCounts = {
    ...badges,
    cart: cart.itemCount > 0 ? cart.itemCount : undefined,
  };

  function toggleGroup(id: string) {
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  async function handleSignOut() {
    setSigningOut(true);
    setSignOutError(null);
    try {
      await logout();
      window.location.href = '/';
    } catch {
      setSignOutError('Unable to sign out right now.');
      setSigningOut(false);
    }
  }

  return (
    <nav aria-label="Account sections" className="account-side-nav">
      <div className="rooms-paper-rail rooms-paper-rail--compact rooms-paper-rail--account-blue account-side-nav__panel">
        <header className="account-side-nav__header">
          <p className="rooms-paper-rail__eyebrow">Your account</p>
          <h2 className="rooms-paper-rail__title account-side-nav__name">{firstName}</h2>
        </header>

        <div className="account-side-nav__groups">
          {ACCOUNT_SIDE_NAV_GROUPS.map((group) => {
            const isOpen = openGroups[group.id] !== false;
            return (
              <div key={group.id} className="account-side-nav__group">
                <button
                  type="button"
                  className="account-side-nav__group-toggle"
                  aria-expanded={isOpen}
                  onClick={() => toggleGroup(group.id)}
                >
                  <span>{group.label}</span>
                  <ChevronIcon open={isOpen} />
                </button>
                {isOpen ? (
                  <ul className="account-side-nav__list">
                    {group.items.map((item) => {
                      const badge =
                        item.badgeKey &&
                        resolvedBadges[item.badgeKey] != null &&
                        resolvedBadges[item.badgeKey]! > 0
                          ? resolvedBadges[item.badgeKey]
                          : null;
                      const isCurrent = item.view === activeView;

                      return (
                        <li key={item.view}>
                          <Link
                            href={item.href}
                            scroll={false}
                            aria-current={isCurrent ? 'page' : undefined}
                            className={`account-side-nav__link ${isCurrent ? 'account-side-nav__link--current' : ''}`}
                            onClick={() =>
                              window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
                            }
                          >
                            <span
                              className={`account-side-nav__icon account-side-nav__icon--${item.icon}`}
                              aria-hidden
                            >
                              <NavIcon name={item.icon} />
                            </span>
                            <span className="account-side-nav__label">{item.label}</span>
                            {badge != null ? (
                              <span
                                className={`account-side-nav__badge${
                                  item.icon === 'wishlist' ? ' account-side-nav__badge--wishlist' : ''
                                }${item.icon === 'cart' ? ' account-side-nav__badge--cart' : ''}`}
                              >
                                {badge > 99 ? '99+' : badge}
                              </span>
                            ) : null}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                ) : null}
              </div>
            );
          })}
        </div>

        <div className="account-side-nav__footer">
          <button
            type="button"
            onClick={() => void handleSignOut()}
            disabled={signingOut}
            className="account-side-nav__signout"
          >
            <span className="account-side-nav__icon account-side-nav__icon--sign-out" aria-hidden>
              <NavIcon name="sign-out" />
            </span>
            <span className="account-side-nav__label">
              {signingOut ? 'Signing out…' : 'Sign out'}
            </span>
          </button>
          {signOutError ? <p className="account-side-nav__signout-error">{signOutError}</p> : null}
        </div>
      </div>
    </nav>
  );
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      className={`account-side-nav__chevron ${open ? 'account-side-nav__chevron--open' : ''}`}
    >
      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function NavIcon({ name }: { name: AccountSideNavIcon | 'sign-out' }) {
  const common = {
    width: 18,
    height: 18,
    viewBox: '0 0 24 24',
    fill: 'none' as const,
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  switch (name) {
    case 'home':
      return (
        <svg {...common}>
          <path d="M3 10.5 12 3l9 7.5" />
          <path d="M5.5 9.5V21h13V9.5" />
        </svg>
      );
    case 'orders':
      return (
        <svg {...common}>
          <path d="M7 7h13l-1.5 9.5H8.5L7 7Z" />
          <path d="M7 7 6 3H3" />
          <circle cx="10" cy="20" r="1.25" fill="currentColor" stroke="none" />
          <circle cx="17" cy="20" r="1.25" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'cancelled-orders':
      return (
        <svg {...common}>
          <path d="M7 7h13l-1.5 9.5H8.5L7 7Z" />
          <path d="M7 7 6 3H3" />
          <circle cx="17.5" cy="17.5" r="4.25" />
          <path d="M16 16l3 3M19 16l-3 3" />
        </svg>
      );
    case 'returns':
      return (
        <svg {...common}>
          <path d="M9 7H4v5" />
          <path d="M4 12a8 8 0 1 0 2.3-5.7L4 7" />
        </svg>
      );
    case 'wishlist':
      return (
        <svg {...common}>
          <path d="M12 20.5s-7-4.4-7-9.2A3.8 3.8 0 0 1 12 8.2a3.8 3.8 0 0 1 7 3.1c0 4.8-7 9.2-7 9.2Z" />
        </svg>
      );
    case 'cart':
      return (
        <svg {...common}>
          <path d="M3 4h2l2.2 11h10.3L20 7H7" />
          <circle cx="10" cy="20" r="1.25" fill="currentColor" stroke="none" />
          <circle cx="17" cy="20" r="1.25" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'profile':
      return (
        <svg {...common}>
          <circle cx="12" cy="8" r="3.25" />
          <path d="M5 19.5c1.6-3 4-4.5 7-4.5s5.4 1.5 7 4.5" />
        </svg>
      );
    case 'addresses':
      return (
        <svg {...common}>
          <path d="M12 21s-7-5.4-7-11a7 7 0 1 1 14 0c0 5.6-7 11-7 11Z" />
          <circle cx="12" cy="10" r="2.25" />
        </svg>
      );
    case 'notifications':
      return (
        <svg {...common}>
          <path d="M6 16h12l-1.2-2.2V10a4.8 4.8 0 1 0-9.6 0v3.8L6 16Z" />
          <path d="M10 18.5a2 2 0 0 0 4 0" />
        </svg>
      );
    case 'security':
      return (
        <svg {...common}>
          <rect x="5" y="11" width="14" height="10" rx="2" />
          <path d="M8 11V8a4 4 0 0 1 8 0v3" />
        </svg>
      );
    case 'help':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8.25" />
          <path d="M9.6 9.4a2.4 2.4 0 1 1 3.5 2.1c-.7.4-1.1.9-1.1 1.7" />
          <circle cx="12" cy="16.5" r="0.9" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'sign-out':
      return (
        <svg {...common}>
          <path d="M10 5H6.5A1.5 1.5 0 0 0 5 6.5v11A1.5 1.5 0 0 0 6.5 19H10" />
          <path d="M14 16l4-4-4-4" />
          <path d="M18 12H9" />
        </svg>
      );
  }
}
