'use client';

import Link from 'next/link';
import { useEffect, useState, type ReactNode } from 'react';
import type {
  AccountGreeting,
  AccountStatus,
  AccountStatusLane,
} from '@/features/account/buildAccountStatus';

type AccountStatusDeckProps = {
  greeting: AccountGreeting;
  status: AccountStatus;
};

/**
 * Flight Deck hero — greeting + one-line summary + four stable status tiles.
 * Client-side for count-up motion (honors prefers-reduced-motion).
 */
export function AccountStatusDeck({ greeting, status }: AccountStatusDeckProps) {
  const allClear = status.needsAttentionCount === 0;

  return (
    <section
      className="account-hub-panel account-status-deck"
      aria-labelledby="account-status-deck-heading"
    >
      <header className="account-status-deck__header">
        <div className="min-w-0">
          <p className="account-status-deck__eyebrow">Your account</p>
          <h2 id="account-status-deck-heading" className="account-status-deck__greeting">
            {greeting.headline}
          </h2>
          <p className="account-status-deck__summary" aria-live="polite">
            {status.summaryLine}
          </p>
        </div>
        {allClear ? (
          <span className="account-status-deck__ok" role="status">
            <CheckIcon />
            All clear
          </span>
        ) : (
          <span className="sr-only" aria-live="polite">
            {status.needsAttentionCount}{' '}
            {status.needsAttentionCount === 1 ? 'item needs' : 'items need'} your attention.
          </span>
        )}
      </header>

      <div className="account-status-deck__grid">
        {status.lanes.map((lane, index) => (
          <StatusTile key={lane.id} lane={lane} index={index} />
        ))}
      </div>
    </section>
  );
}

function StatusTile({ lane, index }: { lane: AccountStatusLane; index: number }) {
  const staysOnHub = lane.href.startsWith('/account');
  const label = `${lane.title}: ${lane.metric}. ${lane.detail}`;

  return (
    <Link
      href={lane.href}
      scroll={staysOnHub ? false : undefined}
      aria-label={label}
      className={`account-status-deck__tile account-status-deck__tile--${lane.tone}`}
      data-lane={lane.id}
      style={{ animationDelay: `${index * 45}ms` }}
    >
      <span className="account-status-deck__tile-top">
        <span className="account-status-deck__icon" aria-hidden>
          {toneIcon(lane)}
        </span>
        <span className="account-status-deck__title">{lane.title}</span>
      </span>
      <span className="account-status-deck__metric" aria-hidden>
        <StatusMetric lane={lane} />
      </span>
      <span className="account-status-deck__detail" aria-hidden>
        {lane.detail}
      </span>
      <span className="account-status-deck__go" aria-hidden>
        →
      </span>
    </Link>
  );
}

function StatusMetric({ lane }: { lane: AccountStatusLane }) {
  const numeric = /^\d+$/.test(lane.metric);
  const target = numeric ? Number(lane.metric) : null;
  const [value, setValue] = useState<string>(numeric ? '0' : lane.metric);

  useEffect(() => {
    if (target == null) {
      setValue(lane.metric);
      return;
    }

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced || target === 0) {
      setValue(String(target));
      return;
    }

    let frame = 0;
    const durationMs = 520;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs);
      const eased = 1 - (1 - progress) ** 3;
      setValue(String(Math.round(target * eased)));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setValue(String(target));
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [lane.metric, target]);

  return <>{value}</>;
}

function toneIcon(lane: AccountStatusLane): ReactNode {
  if (lane.tone === 'clear') return <CheckIcon />;
  if (lane.tone === 'positive') return <SparkIcon />;
  return laneIcon(lane.id);
}

function laneIcon(id: AccountStatusLane['id']): ReactNode {
  switch (id) {
    case 'shipment':
      return <PackageIcon />;
    case 'returns':
      return <ReturnIcon />;
    case 'priceDrops':
      return <TagIcon />;
    case 'needsAction':
      return <AlertIcon />;
  }
}

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M5 12.5l4.2 4.2L19 7.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SparkIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 3l1.6 5.2L19 10l-5.4 1.8L12 17l-1.6-5.2L5 10l5.4-1.8L12 3z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path d="M18.5 15.5l.7 2.2 2.2.7-2.2.7-.7 2.2-.7-2.2-2.2-.7 2.2-.7.7-2.2z" fill="currentColor" />
    </svg>
  );
}

function PackageIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M3 7.5l9-4.5 9 4.5M3 7.5v9l9 4.5 9-4.5v-9M3 7.5l9 4.5m0 0v9"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ReturnIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M9 14L4 9l5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path
        d="M20 20v-7a4 4 0 00-4-4H4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function TagIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M20.6 13.4l-7.2 7.2a2 2 0 01-2.8 0L3 13V4h9l8.6 8.6a2 2 0 010 2.8z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="7.5" cy="8.5" r="1.2" fill="currentColor" />
    </svg>
  );
}

function AlertIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 7v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="12" cy="16.5" r="1" fill="currentColor" />
    </svg>
  );
}
