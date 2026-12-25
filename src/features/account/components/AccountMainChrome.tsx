import Link from 'next/link';
import type { ReactNode } from 'react';
import {
  ACCOUNT_VIEW_TITLES,
  accountViewHref,
  isAccountPreferencesView,
  type AccountHubView,
} from '@/features/account/config/accountViews';

type AccountMainChromeProps = {
  view: AccountHubView;
  children?: ReactNode;
  /** Wishlist already has its own hero title — hide duplicate H1 */
  showTitle?: boolean;
  /**
   * `full` — breadcrumb + body (default).
   * `bar` — breadcrumb/settings only, for placing above the sidebar+main grid
   *         so both white rails share one top line.
   * `body` — title + children only (breadcrumb already rendered as `bar`).
   */
  variant?: 'full' | 'bar' | 'body';
};

export function AccountMainChrome({
  view,
  children,
  showTitle = true,
  variant = 'full',
}: AccountMainChromeProps) {
  const title = isAccountPreferencesView(view) ? 'Account settings' : ACCOUNT_VIEW_TITLES[view];
  const crumb = isAccountPreferencesView(view) ? ACCOUNT_VIEW_TITLES[view] : title;

  const top = (
    <div className="account-main__top">
      <nav aria-label="Breadcrumb" className="account-main__breadcrumb">
        <Link href={accountViewHref('dashboard')} scroll={false} className="hover:underline">
          My account
        </Link>
        <span aria-hidden className="px-1.5 text-slate-300">
          /
        </span>
        {isAccountPreferencesView(view) ? (
          <>
            <span className="text-slate-600">Account settings</span>
            <span aria-hidden className="px-1.5 text-slate-300">
              /
            </span>
            <span className="font-semibold text-slate-800">{crumb}</span>
          </>
        ) : (
          <span className="font-semibold text-slate-800">{title}</span>
        )}
      </nav>
      <Link
        href={accountViewHref('settings')}
        scroll={false}
        aria-label="Notifications and settings"
        className="account-main__settings"
        title="Notifications"
      >
        <SettingsIcon />
      </Link>
    </div>
  );

  if (variant === 'bar') {
    return (
      <div className="account-main account-main--compact account-main--bar">
        {top}
        <h1 className="sr-only">{title}</h1>
      </div>
    );
  }

  const heading = showTitle ? (
    <h1 className="account-main__title">{title}</h1>
  ) : (
    <h1 className="sr-only">{title}</h1>
  );

  if (variant === 'body') {
    return (
      <div className={showTitle ? 'account-main' : 'account-main account-main--compact'}>
        {heading}
        <div className="account-main__body">{children}</div>
      </div>
    );
  }

  return (
    <div className={showTitle ? 'account-main' : 'account-main account-main--compact'}>
      {top}
      {heading}
      <div className="account-main__body">{children}</div>
    </div>
  );
}

function SettingsIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 15.5a3.5 3.5 0 100-7 3.5 3.5 0 000 7z"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="M19.4 13a7.8 7.8 0 000-2l1.8-1.4-1.8-3.1-2.2.5a7.6 7.6 0 00-1.7-1L15 3.5h-6l-.5 2.5a7.6 7.6 0 00-1.7 1l-2.2-.5L2.8 9.6 4.6 11a7.8 7.8 0 000 2l-1.8 1.4 1.8 3.1 2.2-.5a7.6 7.6 0 001.7 1l.5 2.5h6l.5-2.5a7.6 7.6 0 001.7-1l2.2.5 1.8-3.1L19.4 13z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}
