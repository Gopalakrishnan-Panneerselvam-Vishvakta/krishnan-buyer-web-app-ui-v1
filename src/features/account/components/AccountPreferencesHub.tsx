'use client';

import Link from 'next/link';
import { AddressesPageContent } from '@/features/account/addresses/AddressesPageContent';
import { AccountHelpPanel } from '@/features/account/components/AccountHelpPanel';
import {
  accountViewHref,
  type AccountPreferencesView,
} from '@/features/account/config/accountViews';
import { ProfilePageContent } from '@/features/account/profile/ProfilePageContent';
import { SettingsPageContent } from '@/features/account/settings/SettingsPageContent';

const SECTIONS: Array<{
  id: AccountPreferencesView;
  anchor: string;
  label: string;
  lede: string;
}> = [
  {
    id: 'profile',
    anchor: 'account-section-profile',
    label: 'Personal info',
    lede: 'Name, phone, photo, and account identifiers.',
  },
  {
    id: 'addresses',
    anchor: 'account-section-addresses',
    label: 'Addresses',
    lede: 'Delivery addresses used at checkout.',
  },
  {
    id: 'settings',
    anchor: 'account-section-notifications',
    label: 'Notifications',
    lede: 'Email alerts and marketing preferences.',
  },
  {
    id: 'security',
    anchor: 'account-section-security',
    label: 'Password & security',
    lede: 'Password reset and devices signed in to your account.',
  },
  {
    id: 'help',
    anchor: 'account-section-help',
    label: 'Help',
    lede: 'Self-service topics, policies, and contact options.',
  },
];

function SectionBody({ id }: { id: AccountPreferencesView }) {
  switch (id) {
    case 'profile':
      return <ProfilePageContent embedded />;
    case 'addresses':
      return <AddressesPageContent embedded />;
    case 'settings':
      return <SettingsPageContent embedded mode="notifications" />;
    case 'security':
      return <SettingsPageContent embedded mode="security" />;
    case 'help':
      return <AccountHelpPanel embedded />;
  }
}

/**
 * One settings section at a time — no stacked scroll page, so the account
 * sidebar stays aligned with Home / Wishlist / Cart when switching views.
 */
export function AccountPreferencesHub({ focusSection }: { focusSection: AccountPreferencesView }) {
  const active = SECTIONS.find((section) => section.id === focusSection) ?? SECTIONS[0]!;

  return (
    <div className="account-hub-panel account-preferences-hub account-preferences-panel">
      <nav className="account-preferences-tabs" aria-label="Account settings sections">
        {SECTIONS.map((section) => {
          const isActive = section.id === active.id;
          return (
            <Link
              key={section.id}
              href={accountViewHref(section.id)}
              scroll={false}
              aria-current={isActive ? 'page' : undefined}
              className={`account-preferences-tabs__link${isActive ? ' is-active' : ''}`}
              onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' })}
            >
              {section.label}
            </Link>
          );
        })}
      </nav>

      <div className="account-hub-panel__body account-hub-panel__body--padded">
        <section
          id={active.anchor}
          className="account-preferences-section"
          aria-labelledby={`${active.anchor}-title`}
        >
          <header className="account-preferences-section__header">
            <h2 id={`${active.anchor}-title`} className="account-hub-panel__title">
              {active.label}
            </h2>
            <p className="account-hub-panel__lede">{active.lede}</p>
          </header>
          <SectionBody id={active.id} />
        </section>
      </div>
    </div>
  );
}
