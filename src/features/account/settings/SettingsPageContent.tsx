'use client';

import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { fetchSettings, updateSettings } from '@/lib/bff/customer/browser-client';
import type { SettingsResponse } from '@/lib/bff/customer/types';
import { BffError } from '@/lib/bff/errors';
import { fetchSession } from '@/lib/bff/session/browser-client';

export type SettingsContentMode = 'all' | 'notifications' | 'security';

export function SettingsPageContent({
  embedded = false,
  mode = 'all',
}: {
  embedded?: boolean;
  /** Which panels to render — hub sections pass notifications or security only. */
  mode?: SettingsContentMode;
}) {
  const router = useRouter();
  const [settings, setSettings] = useState<SettingsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const showNotifications = mode === 'all' || mode === 'notifications';
  const showSecurity = mode === 'all' || mode === 'security';

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const session = await fetchSession();
      if (!session.authenticated) {
        router.replace('/login?returnUrl=%2Faccount%2Fsettings');
        return;
      }
      const response = await fetchSettings();
      setSettings(response);
      setError(null);
    } catch (cause) {
      setError(cause instanceof BffError ? cause.message : 'Settings could not be loaded.');
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    void load();
  }, [load]);

  async function patch(partial: {
    orderUpdates?: boolean;
    promotions?: boolean;
    productAlerts?: boolean;
  }) {
    setSaving(true);
    setMessage(null);
    try {
      const response = await updateSettings(partial);
      setSettings(response);
      setMessage('Preferences saved.');
      setError(null);
    } catch (cause) {
      setError(cause instanceof BffError ? cause.message : 'Could not save settings.');
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="account-settings-layout" aria-label="Loading settings">
        <div className="account-settings-panel account-settings-panel--skeleton" />
      </div>
    );
  }

  if (!settings) {
    return (
      <p role="alert" className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">
        {error ?? 'Settings unavailable.'}
      </p>
    );
  }

  return (
    <div className="account-settings-layout">
      {error ? (
        <p role="alert" className="account-settings-banner account-settings-banner--error">
          {error}
        </p>
      ) : null}
      {message ? (
        <p role="status" className="account-settings-banner account-settings-banner--ok">
          {message}
        </p>
      ) : null}

      {showNotifications ? (
        <section className="account-settings-panel">
          <header
            className={`account-settings-panel__header${embedded ? ' account-settings-panel__header--embedded' : ''}`}
          >
            <div>
              {embedded ? null : <h2 className="account-settings-panel__title">Notifications</h2>}
              <p className="account-settings-panel__lede">
                Choose which emails and alerts you receive.
              </p>
            </div>
          </header>

          <div className="account-settings-toggles">
            <ToggleRow
              label="Order updates"
              description="Shipping, delivery, and cancellation notices"
              checked={settings.notifications.orderUpdates}
              disabled={saving}
              onChange={(checked) => void patch({ orderUpdates: checked })}
            />
            <ToggleRow
              label="Promotions"
              description="Offers, deals, and seasonal campaigns"
              checked={settings.notifications.promotions}
              disabled={saving}
              onChange={(checked) => void patch({ promotions: checked })}
            />
            <ToggleRow
              label="Product alerts"
              description="Back-in-stock and price-drop alerts for saved items"
              checked={settings.notifications.productAlerts}
              disabled={saving}
              onChange={(checked) => void patch({ productAlerts: checked })}
            />
          </div>
        </section>
      ) : null}

      {showSecurity ? (
        <div className="account-settings-split">
          <section className="account-settings-panel account-settings-panel--compact">
            <header className="account-settings-panel__header">
              <div>
                {embedded && mode === 'security' ? (
                  <h3 className="account-settings-panel__title">Password</h3>
                ) : (
                  <h2 className="account-settings-panel__title">Password & security</h2>
                )}
                <p className="account-settings-panel__lede">
                  Reset your password securely. You stay signed in on this device until you log out.
                </p>
              </div>
            </header>
            <div className="account-settings-panel__body">
              <Link
                href={settings.passwordResetPath || '/login?mode=forgot'}
                className="account-settings-action"
              >
                Change password
              </Link>
            </div>
          </section>

          <section className="account-settings-panel account-settings-panel--compact">
            <header className="account-settings-panel__header">
              <div>
                <h2 className="account-settings-panel__title">Active sessions</h2>
                <p className="account-settings-panel__lede account-settings-panel__lede--soft">
                  Device session management is coming soon. Your current browser is shown below.
                </p>
              </div>
            </header>
            <ul className="account-settings-sessions">
              {settings.sessions.map((session) => (
                <li key={session.id} className="account-settings-session">
                  <div className="account-settings-session__meta">
                    <p className="account-settings-session__device">{session.deviceLabel}</p>
                    <p className="account-settings-session__time">
                      Last active {new Date(session.lastActiveAt).toLocaleString()}
                    </p>
                  </div>
                  {session.current ? (
                    <span className="account-settings-session__badge">Current</span>
                  ) : null}
                </li>
              ))}
            </ul>
          </section>
        </div>
      ) : null}
    </div>
  );
}

function ToggleRow({
  label,
  description,
  checked,
  disabled,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  disabled?: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className={`account-settings-toggle${disabled ? ' is-disabled' : ''}`}>
      <span className="account-settings-toggle__copy">
        <span className="account-settings-toggle__label">{label}</span>
        <span className="account-settings-toggle__hint">{description}</span>
      </span>
      <span className="account-settings-switch">
        <input
          type="checkbox"
          checked={checked}
          disabled={disabled}
          onChange={(event) => onChange(event.target.checked)}
          className="sr-only"
        />
        <span className={`account-settings-switch__track${checked ? ' is-on' : ''}`} aria-hidden>
          <span className="account-settings-switch__thumb" />
        </span>
      </span>
    </label>
  );
}
