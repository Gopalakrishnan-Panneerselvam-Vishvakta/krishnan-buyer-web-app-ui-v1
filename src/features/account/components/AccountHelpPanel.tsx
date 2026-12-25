'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { accountOrdersHref, accountViewHref } from '@/features/account/config/accountViews';

type HelpTopic = {
  href: string;
  title: string;
  description: string;
  icon: 'orders' | 'returns' | 'account' | 'payment' | 'shipping' | 'cancel' | 'alerts' | 'chat';
};

type HelpLink = {
  href: string;
  label: string;
  description: string;
};

const SELF_SERVICE_TOPICS: HelpTopic[] = [
  {
    href: accountViewHref('orders'),
    title: 'Your orders',
    description: 'Track, view, or manage a recent order',
    icon: 'orders',
  },
  {
    href: accountOrdersHref('returns'),
    title: 'Returns & refunds',
    description: 'Return an item or check refund status',
    icon: 'returns',
  },
  {
    href: accountOrdersHref('cancelled'),
    title: 'Cancellations',
    description: 'See cancelled orders and what happens next',
    icon: 'cancel',
  },
  {
    href: accountViewHref('profile'),
    title: 'Account settings',
    description: 'Update name, email, phone, or password',
    icon: 'account',
  },
  {
    href: accountViewHref('addresses'),
    title: 'Addresses',
    description: 'Manage delivery addresses and defaults',
    icon: 'shipping',
  },
  {
    href: accountViewHref('settings'),
    title: 'Notifications',
    description: 'Control order and promotion alerts',
    icon: 'alerts',
  },
  {
    href: '/help?policy=shipping-policy',
    title: 'Shipping & delivery',
    description: 'Timelines, fees, and delivery options',
    icon: 'shipping',
  },
  {
    href: '/contact',
    title: 'Contact Eythal',
    description: 'Chat or write to the Eythal support team',
    icon: 'chat',
  },
];

const BROWSE_LINKS: HelpLink[] = [
  {
    href: '/help',
    label: 'Help centre',
    description: 'FAQs, guides, returns policy, and shipping policy',
  },
  {
    href: '/contact',
    label: 'Contact Eythal',
    description: 'Get help from a real person',
  },
];

export function AccountHelpPanel({ embedded = false }: { embedded?: boolean }) {
  const router = useRouter();
  const [query, setQuery] = useState('');

  const filteredTopics = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SELF_SERVICE_TOPICS;
    return SELF_SERVICE_TOPICS.filter(
      (topic) =>
        topic.title.toLowerCase().includes(q) || topic.description.toLowerCase().includes(q),
    );
  }, [query]);

  function onSearch(event: React.FormEvent) {
    event.preventDefault();
    const q = query.trim();
    if (!q) return;
    router.push(`/help?q=${encodeURIComponent(q)}`);
  }

  return (
    <div className="account-help-layout">
      <header className={`account-help-hero${embedded ? ' account-help-hero--embedded' : ''}`}>
        {embedded ? null : <p className="account-help-hero__eyebrow">Customer service</p>}
        {embedded ? (
          <p className="account-help-hero__greeting">Hello, how can we help you?</p>
        ) : (
          <h2 className="account-help-hero__title">Hello, how can we help you?</h2>
        )}
        <p className="account-help-hero__lede">
          Find answers fast, manage recent orders, or contact Eythal support.
        </p>

        <form onSubmit={onSearch} className="account-help-search" role="search">
          <label className="sr-only" htmlFor="account-help-search">
            Search help
          </label>
          <input
            id="account-help-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search help articles, orders, returns…"
            className="account-help-search__input"
          />
          <button type="submit" className="account-help-search__submit">
            Search
          </button>
        </form>
      </header>

      <section className="account-help-panel" aria-labelledby="account-help-self-service">
        <header className="account-help-panel__header">
          <div>
            <h3 id="account-help-self-service" className="account-help-panel__title">
              Self-service
            </h3>
            <p className="account-help-panel__lede">
              Common tasks you can complete without waiting for support.
            </p>
          </div>
        </header>

        {filteredTopics.length > 0 ? (
          <div className="account-help-topics">
            {filteredTopics.map((topic) => (
              <Link key={topic.href + topic.title} href={topic.href} className="account-help-topic">
                <span className={`account-help-topic__icon account-help-topic__icon--${topic.icon}`}>
                  <TopicIcon name={topic.icon} />
                </span>
                <span className="account-help-topic__copy">
                  <span className="account-help-topic__title">{topic.title}</span>
                  <span className="account-help-topic__desc">{topic.description}</span>
                </span>
                <span className="account-help-topic__arrow" aria-hidden>
                  →
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="account-help-empty">
            <p>No matching topics. Try searching the help centre.</p>
            <Link href={`/help?q=${encodeURIComponent(query.trim())}`} className="account-help-empty__link">
              Search help centre
            </Link>
          </div>
        )}
      </section>

      <section className="account-help-panel" aria-labelledby="account-help-browse">
        <header className="account-help-panel__header">
          <div>
            <h3 id="account-help-browse" className="account-help-panel__title">
              Browse help topics
            </h3>
            <p className="account-help-panel__lede">Open the help centre for guides and store policies.</p>
          </div>
        </header>
        <ul className="account-help-links">
          {BROWSE_LINKS.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="account-help-link">
                <span>
                  <span className="account-help-link__label">{item.label}</span>
                  <span className="account-help-link__desc">{item.description}</span>
                </span>
                <span aria-hidden>→</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function TopicIcon({ name }: { name: HelpTopic['icon'] }) {
  const common = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className: 'h-[1.15rem] w-[1.15rem]',
    'aria-hidden': true,
  };

  switch (name) {
    case 'orders':
      return (
        <svg {...common}>
          <path d="M7 4h10l1 4H6l1-4Z" />
          <path d="M6 8h12l-1 12H7L6 8Z" />
          <path d="M10 12h4" />
        </svg>
      );
    case 'returns':
      return (
        <svg {...common}>
          <path d="M9 14H4v-5" />
          <path d="M4 9a8 8 0 1 1 2.3 5.7" />
        </svg>
      );
    case 'account':
      return (
        <svg {...common}>
          <circle cx="12" cy="8" r="3.2" />
          <path d="M5 19c1.6-3.2 4-4.8 7-4.8s5.4 1.6 7 4.8" />
        </svg>
      );
    case 'payment':
      return (
        <svg {...common}>
          <rect x="3.5" y="6" width="17" height="12" rx="2" />
          <path d="M3.5 10h17" />
          <path d="M8 14h3" />
        </svg>
      );
    case 'shipping':
      return (
        <svg {...common}>
          <path d="M3 7h11v10H3z" />
          <path d="M14 10h4l3 3v4h-7v-7Z" />
          <circle cx="7" cy="18" r="1.6" />
          <circle cx="17" cy="18" r="1.6" />
        </svg>
      );
    case 'cancel':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8" />
          <path d="M9 9l6 6M15 9l-6 6" />
        </svg>
      );
    case 'alerts':
      return (
        <svg {...common}>
          <path d="M12 4a5 5 0 0 1 5 5v3.2l1.4 2.3H5.6L7 12.2V9a5 5 0 0 1 5-5Z" />
          <path d="M10 18a2 2 0 0 0 4 0" />
        </svg>
      );
    case 'chat':
      return (
        <svg {...common}>
          <path d="M5 6h14v9H9l-4 3V6Z" />
          <path d="M8.5 10h7M8.5 13h4" />
        </svg>
      );
    default:
      return null;
  }
}
