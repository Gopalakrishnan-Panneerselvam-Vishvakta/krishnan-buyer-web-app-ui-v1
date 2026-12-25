'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  createAddress,
  deleteAddress,
  fetchAddresses,
  fetchProfile,
  updateAddress,
} from '@/lib/bff/customer/browser-client';
import type { AddressView, CreateAddressRequest } from '@/lib/bff/customer/types';
import { BffError } from '@/lib/bff/errors';
import { fetchSession } from '@/lib/bff/session/browser-client';
import {
  composeDisplayName,
  splitDisplayName,
} from '@/features/account/profile/phoneUtils';

const INDIAN_STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Delhi',
];

const TAG_OPTIONS = ['Home', 'Work', 'Other'] as const;

const EMPTY_FORM: CreateAddressRequest = {
  fullName: '',
  phone: '',
  line1: '',
  line2: '',
  city: '',
  state: 'Karnataka',
  postalCode: '',
  countryCode: 'IN',
  tag: 'Home',
  nickname: '',
  instructions: '',
  isDefault: false,
};

export function AddressesPageContent({ embedded = false }: { embedded?: boolean }) {
  const router = useRouter();
  const [addresses, setAddresses] = useState<AddressView[]>([]);
  const [profileName, setProfileName] = useState({ firstName: '', lastName: '' });
  const [profilePhone, setProfilePhone] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<CreateAddressRequest>(EMPTY_FORM);
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const [addressesResponse, profileResponse] = await Promise.all([
        fetchAddresses(),
        fetchProfile(),
      ]);
      setAddresses(addressesResponse.items);
      const names = splitDisplayName(profileResponse.profile.displayName);
      setProfileName(names);
      setProfilePhone(profileResponse.profile.phone ?? '');
      setError(null);
    } catch (err) {
      setError(err instanceof BffError ? err.message : 'Addresses could not be loaded.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void (async () => {
      const session = await fetchSession();
      if (!session.authenticated) {
        router.replace('/login?returnUrl=%2Faccount%2Faddresses');
        return;
      }
      await refresh();
    })();
  }, [refresh, router]);

  function openCreate() {
    setEditingId(null);
    setFirstName(profileName.firstName);
    setLastName(profileName.lastName);
    setForm({
      ...EMPTY_FORM,
      fullName: composeDisplayName(profileName.firstName, profileName.lastName),
      phone: profilePhone || '',
    });
    setShowForm(true);
    setMessage(null);
    setError(null);
  }

  function openEdit(address: AddressView) {
    const names = splitDisplayName(address.fullName);
    setEditingId(address.id);
    setFirstName(names.firstName);
    setLastName(names.lastName);
    setForm({
      fullName: address.fullName,
      phone: address.phone,
      line1: address.line1,
      line2: address.line2,
      city: address.city,
      state: address.state,
      postalCode: address.postalCode,
      countryCode: address.countryCode,
      tag: address.tag,
      nickname: address.nickname ?? '',
      instructions: address.instructions ?? '',
      isDefault: address.isDefault,
    });
    setShowForm(true);
    setMessage(null);
    setError(null);
  }

  function closeForm() {
    setShowForm(false);
    setEditingId(null);
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const fullName = composeDisplayName(firstName, lastName);
    if (!fullName) {
      setError('Enter your first name.');
      return;
    }
    setSubmitting(true);
    setError(null);
    setMessage(null);
    const payload = {
      ...form,
      fullName,
      // Empty string clears optional enrichment; null would be omitted on partial PATCH.
      nickname: (form.nickname ?? '').trim(),
      instructions: (form.instructions ?? '').trim(),
    };
    try {
      if (editingId) {
        await updateAddress(editingId, payload);
        setMessage('Address updated.');
      } else {
        await createAddress(payload);
        setMessage('Address added.');
      }
      setShowForm(false);
      await refresh();
    } catch (err) {
      setError(err instanceof BffError ? err.message : 'Address could not be saved.');
    } finally {
      setSubmitting(false);
    }
  }

  async function onDelete(addressId: string) {
    if (!window.confirm('Remove this address? This cannot be undone.')) return;
    setSubmitting(true);
    setMessage(null);
    try {
      await deleteAddress(addressId);
      setMessage('Address removed.');
      await refresh();
    } catch (err) {
      setError(err instanceof BffError ? err.message : 'Address could not be deleted.');
    } finally {
      setSubmitting(false);
    }
  }

  async function onSetDefault(address: AddressView) {
    setError(null);
    setMessage(null);
    try {
      await updateAddress(address.id, { isDefault: true });
      setMessage('Default address updated.');
      await refresh();
    } catch (err) {
      setError(err instanceof BffError ? err.message : 'Default address could not be updated.');
    }
  }

  if (loading) {
    return (
      <div className="account-addresses-layout" aria-label="Loading addresses">
        <div className="account-addresses-panel account-addresses-panel--skeleton" />
      </div>
    );
  }

  const sorted = [...addresses].sort((a, b) => Number(b.isDefault) - Number(a.isDefault));
  const defaultAddress = sorted.find((address) => address.isDefault) ?? null;
  const panelLede = buildAddressesLede(sorted.length, defaultAddress);

  return (
    <div className={`account-addresses-layout${embedded ? '' : ' account-addresses-layout--page'}`}>
      <header className={`account-addresses-toolbar${embedded ? ' account-addresses-toolbar--embedded' : ''}`}>
        {!embedded ? (
          <div>
            <h1 className="account-addresses-toolbar__title">Your addresses</h1>
            <p className="account-addresses-toolbar__lede">
              Keep home and work details ready for faster checkout.
            </p>
          </div>
        ) : (
          <div />
        )}
        <button type="button" onClick={openCreate} className="account-addresses-toolbar__add">
          Add new address
        </button>
      </header>

      {error ? (
        <p role="alert" className="account-addresses-banner account-addresses-banner--error">
          {error}
        </p>
      ) : null}
      {message ? (
        <p role="status" className="account-addresses-banner account-addresses-banner--ok">
          {message}
        </p>
      ) : null}

      {showForm ? (
        <form
          onSubmit={(event) => void onSubmit(event)}
          className="account-addresses-panel"
        >
          <header className="account-addresses-panel__header">
            <div>
              <h2 className="account-addresses-panel__title">
                {editingId ? 'Edit address' : 'New address'}
              </h2>
              <p className="account-addresses-panel__lede">
                Delivery details for India. PIN must be 6 digits.
              </p>
            </div>
          </header>

          <div className="account-addresses-form">
            <div className="account-addresses-form__grid">
              <Field
                label="First name"
                required
                value={firstName}
                onChange={setFirstName}
              />
              <Field
                label="Last name"
                value={lastName}
                onChange={setLastName}
              />
              <label className="account-addresses-field account-addresses-field--span">
                <span className="account-addresses-field__label">Phone</span>
                <div className="account-addresses-phone">
                  <span className="account-addresses-phone__prefix">+91</span>
                  <input
                    required
                    inputMode="tel"
                    value={form.phone}
                    onChange={(event) =>
                      setForm((prev) => ({ ...prev, phone: event.target.value }))
                    }
                    className="account-addresses-phone__input"
                    placeholder="Phone number"
                  />
                </div>
              </label>

              <Field
                label="Flat, house no., building"
                required
                className="account-addresses-field--span"
                value={form.line1}
                onChange={(value) => setForm((prev) => ({ ...prev, line1: value }))}
              />
              <Field
                label="Area, street, landmark"
                className="account-addresses-field--span"
                value={form.line2 ?? ''}
                onChange={(value) => setForm((prev) => ({ ...prev, line2: value }))}
              />

              <Field
                label="City"
                required
                value={form.city}
                onChange={(value) => setForm((prev) => ({ ...prev, city: value }))}
              />
              <label className="account-addresses-field">
                <span className="account-addresses-field__label">State</span>
                <select
                  value={form.state}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, state: event.target.value }))
                  }
                  className="account-addresses-input"
                >
                  {INDIAN_STATES.map((state) => (
                    <option key={state} value={state}>
                      {state}
                    </option>
                  ))}
                </select>
              </label>

              <Field
                label="PIN code"
                required
                inputMode="numeric"
                pattern="\d{6}"
                maxLength={6}
                title="6-digit Indian PIN code"
                value={form.postalCode}
                onChange={(value) => setForm((prev) => ({ ...prev, postalCode: value }))}
              />
              <label className="account-addresses-field">
                <span className="account-addresses-field__label">Label</span>
                <select
                  value={TAG_OPTIONS.includes(form.tag as (typeof TAG_OPTIONS)[number]) ? form.tag : 'Other'}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, tag: event.target.value }))
                  }
                  className="account-addresses-input"
                >
                  {TAG_OPTIONS.map((tag) => (
                    <option key={tag} value={tag}>
                      {tag}
                    </option>
                  ))}
                </select>
              </label>

              <Field
                label="Nickname (optional)"
                className="account-addresses-field--span"
                value={form.nickname ?? ''}
                onChange={(value) => setForm((prev) => ({ ...prev, nickname: value }))}
                placeholder="e.g. Mom's house, Lake View"
                maxLength={80}
              />
              <label className="account-addresses-field account-addresses-field--span">
                <span className="account-addresses-field__label">
                  Delivery instructions (optional)
                </span>
                <textarea
                  value={form.instructions ?? ''}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, instructions: event.target.value }))
                  }
                  className="account-addresses-input account-addresses-textarea"
                  rows={3}
                  maxLength={240}
                  placeholder="Gate code, leave with security, call on arrival…"
                />
              </label>
            </div>

            <label className="account-addresses-default">
              <input
                type="checkbox"
                checked={form.isDefault}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, isDefault: event.target.checked }))
                }
              />
              <span>Set as default address for checkout</span>
            </label>
          </div>

          <footer className="account-addresses-footer">
            <button
              type="submit"
              disabled={submitting}
              className="account-addresses-footer__save"
            >
              {submitting ? 'Saving…' : 'Save address'}
            </button>
            <button
              type="button"
              onClick={closeForm}
              className="account-addresses-footer__cancel"
              disabled={submitting}
            >
              Cancel
            </button>
          </footer>
        </form>
      ) : null}

      <section className="account-addresses-panel">
        <header className="account-addresses-panel__header">
          <div>
            <h2 className="account-addresses-panel__title">Saved addresses</h2>
            <p className="account-addresses-panel__lede">{panelLede}</p>
          </div>
        </header>

        {sorted.length > 0 ? (
          <ul className="account-addresses-list">
            {sorted.map((address) => (
              <AddressCard
                key={address.id}
                address={address}
                submitting={submitting}
                onSetDefault={() => void onSetDefault(address)}
                onEdit={() => openEdit(address)}
                onDelete={() => void onDelete(address.id)}
                onCopied={() => setMessage('Address copied.')}
              />
            ))}
          </ul>
        ) : (
          <div className="account-addresses-empty">
            <span className="account-addresses-empty__art" aria-hidden>
              <AddressesEmptyArt />
            </span>
            <p className="account-addresses-empty__title">No saved addresses yet</p>
            <p className="account-addresses-empty__hint">
              Save home and work once — checkout gets a lot faster, and deliveries land where you
              expect.
            </p>
            <button type="button" onClick={openCreate} className="account-addresses-empty__cta">
              Add your first address
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

function AddressCard({
  address,
  submitting,
  onSetDefault,
  onEdit,
  onDelete,
  onCopied,
}: {
  address: AddressView;
  submitting: boolean;
  onSetDefault: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onCopied: () => void;
}) {
  const [copyError, setCopyError] = useState(false);

  async function copyAddress() {
    const text = [
      address.nickname?.trim() || address.tag,
      address.fullName,
      address.line1,
      address.line2,
      `${address.city}, ${address.state} ${address.postalCode}`,
      address.phone,
      address.instructions?.trim() ? `Note: ${address.instructions.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopyError(false);
      onCopied();
    } catch {
      setCopyError(true);
    }
  }

  const nickname = address.nickname?.trim() || null;
  const instructions = address.instructions?.trim() || null;

  return (
    <li className={`account-addresses-row${address.isDefault ? ' is-default' : ''}`}>
      <div className="account-addresses-row__band">
        <div className="account-addresses-row__band-left">
          <span className="account-addresses-chip">{address.tag || 'Address'}</span>
          {nickname ? (
            <span className="account-addresses-row__nickname">{nickname}</span>
          ) : null}
          {address.isDefault ? (
            <span className="account-addresses-chip account-addresses-chip--default">Default</span>
          ) : null}
          {address.isDefault ? (
            <span className="account-addresses-row__ships">Ships here by default</span>
          ) : null}
        </div>
        <div className="account-addresses-row__band-meta">
          <div className="account-addresses-row__meta-cell">
            <span className="account-addresses-row__meta-label">Last used</span>
            <span className="account-addresses-row__meta-value">
              {formatAddressLastUsed(address.lastUsedAt)}
            </span>
          </div>
          <div className="account-addresses-row__meta-cell">
            <span className="account-addresses-row__meta-label">Used in</span>
            <span className="account-addresses-row__meta-value">
              {formatAddressUsageCount(address.usedInOrderCount)}
            </span>
          </div>
          <div className="account-addresses-row__meta-cell">
            <span className="account-addresses-row__meta-label">PIN status</span>
            <span
              className={`account-addresses-row__meta-value account-addresses-row__pin-status${
                address.serviceable === false
                  ? ' is-unserviceable'
                  : address.serviceable
                    ? ' is-serviceable'
                    : ''
              }`}
            >
              {address.serviceabilityLabel?.trim() ||
                (address.serviceable === false
                  ? 'Not serviceable'
                  : address.serviceable
                    ? 'Serviceable'
                    : '—')}
            </span>
          </div>
        </div>
      </div>

      <div className="account-addresses-row__body">
        <div className="account-addresses-row__content">
          <div
            className="account-addresses-row__anchor"
            style={{ background: addressAnchorGradient(address.postalCode || address.id) }}
            aria-hidden
          >
            <PinGlyph />
            <span className="account-addresses-row__anchor-pin">{address.postalCode}</span>
          </div>

          <div className="account-addresses-row__main">
            <h3 className="account-addresses-row__name">{address.fullName}</h3>
            <div className="account-addresses-row__lines">
              <p>{address.line1}</p>
              {address.line2 ? <p>{address.line2}</p> : null}
              <p>
                {address.city}, {address.state} {address.postalCode}
              </p>
            </div>
            <p className="account-addresses-row__phone">{address.phone}</p>
            {instructions ? (
              <p className="account-addresses-row__instructions">{instructions}</p>
            ) : null}
          </div>
        </div>

        <div className="account-addresses-row__rail">
          {!address.isDefault ? (
            <button
              type="button"
              onClick={onSetDefault}
              className="account-addresses-row__btn account-addresses-row__btn--primary"
              disabled={submitting}
            >
              Set as default
            </button>
          ) : null}
          <button
            type="button"
            onClick={onEdit}
            className="account-addresses-row__btn"
            disabled={submitting}
          >
            Edit
          </button>
          <button
            type="button"
            onClick={() => void copyAddress()}
            className="account-addresses-row__btn"
            disabled={submitting}
          >
            {copyError ? 'Copy failed' : 'Copy address'}
          </button>
          <button
            type="button"
            onClick={onDelete}
            className="account-addresses-row__btn account-addresses-row__btn--danger"
            disabled={submitting}
          >
            Delete
          </button>
        </div>
      </div>
    </li>
  );
}

const ANCHOR_GRADIENTS = [
  'linear-gradient(145deg, #dbeafe 0%, #bfdbfe 48%, #e0f2fe 100%)',
  'linear-gradient(145deg, #ccfbf1 0%, #99f6e4 48%, #e0f2fe 100%)',
  'linear-gradient(145deg, #e0f2fe 0%, #bae6fd 48%, #dbeafe 100%)',
  'linear-gradient(145deg, #ecfeff 0%, #a5f3fc 48%, #e0f2fe 100%)',
  'linear-gradient(145deg, #eff6ff 0%, #bfdbfe 55%, #ccfbf1 100%)',
] as const;

function addressAnchorGradient(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return ANCHOR_GRADIENTS[hash % ANCHOR_GRADIENTS.length]!;
}

function PinGlyph() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 21s7-4.5 7-11a7 7 0 10-14 0c0 6.5 7 11 7 11z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle cx="12" cy="10" r="2.2" fill="currentColor" />
    </svg>
  );
}

function buildAddressesLede(count: number, defaultAddress: AddressView | null): string {
  if (count === 0) {
    return 'No addresses yet — add one to speed up checkout.';
  }

  const countLabel = count === 1 ? '1 saved' : `${count} saved`;
  if (!defaultAddress) {
    return `${countLabel} · pick a default for faster checkout`;
  }

  const label = (
    defaultAddress.nickname?.trim() ||
    defaultAddress.tag ||
    'Home'
  ).trim();
  const usage =
    defaultAddress.lastUsedAt != null
      ? ' · used at last checkout'
      : (defaultAddress.usedInOrderCount ?? 0) > 0
        ? ` · used in ${defaultAddress.usedInOrderCount} orders`
        : '';
  return `${countLabel} · ${label} is your default${usage}`;
}

function formatAddressLastUsed(lastUsedAt: string | null | undefined): string {
  if (!lastUsedAt) {
    return 'Not yet used';
  }
  const date = new Date(lastUsedAt);
  if (Number.isNaN(date.getTime())) {
    return 'Not yet used';
  }
  const diffMs = Date.now() - date.getTime();
  const dayMs = 24 * 60 * 60 * 1000;
  if (diffMs < dayMs) {
    return 'Today';
  }
  if (diffMs < 2 * dayMs) {
    return 'Yesterday';
  }
  if (diffMs < 14 * dayMs) {
    return `${Math.floor(diffMs / dayMs)} days ago`;
  }
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: date.getFullYear() === new Date().getFullYear() ? undefined : 'numeric',
  }).format(date);
}

function formatAddressUsageCount(count: number | null | undefined): string {
  const n = count ?? 0;
  if (n <= 0) {
    return '0 orders';
  }
  return n === 1 ? '1 order' : `${n} orders`;
}

function AddressesEmptyArt() {
  return (
    <svg width="88" height="76" viewBox="0 0 88 76" fill="none" aria-hidden>
      <ellipse cx="44" cy="66" rx="26" ry="5.5" fill="rgba(10, 90, 168, 0.08)" />
      <rect
        x="18"
        y="22"
        width="52"
        height="36"
        rx="8"
        fill="#E8F3FC"
        stroke="#0A5AA8"
        strokeWidth="1.6"
      />
      <path
        d="M44 48s10-6.2 10-14.5a10 10 0 10-20 0C34 41.8 44 48 44 48z"
        fill="#CCFBF1"
        stroke="#0F766E"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="44" cy="33.5" r="3" fill="#0F766E" />
      <circle cx="66" cy="18" r="5" fill="#FDE68A" stroke="#D97706" strokeWidth="1.2" />
      <path d="M64.5 18h3M66 16.5v3" stroke="#D97706" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

function Field({
  label,
  value,
  onChange,
  className,
  required,
  inputMode,
  pattern,
  maxLength,
  title,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  className?: string;
  required?: boolean;
  inputMode?: 'tel' | 'numeric';
  pattern?: string;
  maxLength?: number;
  title?: string;
  placeholder?: string;
}) {
  return (
    <label className={`account-addresses-field ${className ?? ''}`}>
      <span className="account-addresses-field__label">{label}</span>
      <input
        value={value}
        required={required}
        inputMode={inputMode}
        pattern={pattern}
        maxLength={maxLength}
        title={title}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="account-addresses-input"
      />
    </label>
  );
}
