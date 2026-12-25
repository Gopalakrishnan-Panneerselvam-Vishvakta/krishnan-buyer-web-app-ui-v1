'use client';

import Link from 'next/link';
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { accountViewHref } from '@/features/account/config/accountViews';
import { fetchAddresses } from '@/lib/bff/customer/browser-client';
import type { AddressView } from '@/lib/bff/customer/types';
import { fetchSession } from '@/lib/bff/session/browser-client';
import { lookupIndianPincode } from './lookupPincode';
import { readDeliveryLocation, writeDeliveryLocation } from './storage';
import type { DeliveryLocation } from './types';

function firstNameFrom(fullName: string): string {
  const part = fullName.trim().split(/\s+/)[0];
  return part || fullName.trim();
}

function locationFromAddress(address: AddressView): DeliveryLocation {
  return {
    kind: 'address',
    addressId: address.id,
    deliverToName: firstNameFrom(address.fullName),
    city: address.city,
    pincode: address.postalCode,
    state: address.state,
    lineSummary: address.summaryLine || address.line1,
  };
}

export function DeliverToAction() {
  const titleId = useId();
  const inputId = useId();
  const [open, setOpen] = useState(false);
  const [location, setLocation] = useState<DeliveryLocation | null>(null);
  const [addresses, setAddresses] = useState<AddressView[]>([]);
  const [authenticated, setAuthenticated] = useState(false);
  const [loadingAddresses, setLoadingAddresses] = useState(false);
  const [pincode, setPincode] = useState('');
  const [applying, setApplying] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setLocation(readDeliveryLocation());
    const onStorage = (event: StorageEvent) => {
      if (event.key === 'eythal.deliveryLocation') {
        setLocation(readDeliveryLocation());
      }
    };
    const onCustom = (event: Event) => {
      const detail = (event as CustomEvent<DeliveryLocation | null>).detail;
      setLocation(detail ?? null);
    };
    window.addEventListener('storage', onStorage);
    window.addEventListener('eythal:delivery-location', onCustom);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('eythal:delivery-location', onCustom);
    };
  }, []);

  const loadAddresses = useCallback(async () => {
    setLoadingAddresses(true);
    try {
      const session = await fetchSession();
      if (!session.authenticated) {
        setAuthenticated(false);
        setAddresses([]);
        return;
      }
      setAuthenticated(true);
      const response = await fetchAddresses();
      setAddresses(response.items);
    } catch {
      setAddresses([]);
    } finally {
      setLoadingAddresses(false);
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    setError(null);
    setPincode(location?.kind === 'pincode' ? location.pincode : '');
    void loadAddresses();
  }, [open, loadAddresses, location?.kind, location?.pincode]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    const firstFocusable = dialogRef.current?.querySelector<HTMLElement>(
      'button, [href], input, [tabindex]:not([tabindex="-1"])',
    );
    firstFocusable?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      triggerRef.current?.focus();
    };
  }, [open]);

  function selectAddress(address: AddressView) {
    const next = locationFromAddress(address);
    writeDeliveryLocation(next);
    setLocation(next);
    setOpen(false);
  }

  async function applyPincode() {
    setError(null);
    setApplying(true);
    try {
      const result = await lookupIndianPincode(pincode);
      const next: DeliveryLocation = {
        kind: 'pincode',
        deliverToName: result.city,
        city: result.city,
        pincode: result.pincode,
        state: result.state,
        lineSummary: [result.district, result.state].filter(Boolean).join(', '),
      };
      writeDeliveryLocation(next);
      setLocation(next);
      setOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not apply that pincode.');
    } finally {
      setApplying(false);
    }
  }

  const line1 =
    location?.kind === 'address' ? `Deliver to ${location.deliverToName}` : 'Deliver to';
  const selectedAddressId = location?.kind === 'address' ? location.addressId : null;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="deliver-to group hidden min-w-[9.5rem] max-w-[14.5rem] items-center gap-2 rounded-md border border-transparent px-2.5 py-1.5 text-left transition hover:border-slate-900/15 hover:bg-slate-900/5 lg:flex"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={
          location
            ? `Deliver to ${location.city} ${location.pincode}`
            : 'Choose delivery location'
        }
        onClick={() => setOpen(true)}
      >
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-900/10 text-slate-800 transition group-hover:bg-slate-900/15">
          <PinIcon />
        </span>
        <span className="min-w-0 flex-1 leading-tight">
          <span className="block truncate text-[10px] text-slate-700">{line1}</span>
          {location ? (
            <span className="flex min-w-0 items-baseline gap-1 text-[13px] font-bold text-slate-900">
              <span className="truncate">{location.city}</span>
              <span className="shrink-0 tabular-nums">{location.pincode}</span>
            </span>
          ) : (
            <span className="block truncate text-[13px] font-bold text-slate-900">Your location</span>
          )}
        </span>
        <ChevronDownIcon />
      </button>

      {open ? (
        <div className="location-chooser" role="presentation">
          <button
            type="button"
            className="location-chooser__backdrop"
            aria-label="Close location chooser"
            onClick={() => setOpen(false)}
          />
          <div
            ref={dialogRef}
            className="location-chooser__dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
          >
            <div className="location-chooser__header">
              <div className="location-chooser__header-text">
                <p className="location-chooser__eyebrow">Delivery</p>
                <h2 id={titleId} className="location-chooser__title">
                  Where should we deliver?
                </h2>
              </div>
              <button
                type="button"
                className="location-chooser__close"
                aria-label="Close"
                onClick={() => setOpen(false)}
              >
                <CloseIcon />
              </button>
            </div>

            <p className="location-chooser__lead">
              Pick a saved address or enter your pincode to see availability and delivery estimates.
            </p>

            <div className="location-chooser__body">
              {authenticated ? (
                <div className="location-chooser__addresses">
                  {loadingAddresses ? (
                    <p className="location-chooser__muted">Loading saved addresses…</p>
                  ) : addresses.length === 0 ? (
                    <p className="location-chooser__muted">No saved addresses yet.</p>
                  ) : (
                    <ul className="location-chooser__list">
                      {addresses.map((address) => {
                        const selected = address.id === selectedAddressId;
                        return (
                          <li key={address.id}>
                            <button
                              type="button"
                              className={`location-chooser__card${selected ? ' is-selected' : ''}`}
                              onClick={() => selectAddress(address)}
                              aria-pressed={selected}
                            >
                              <span className="location-chooser__card-radio" aria-hidden />
                              <span className="location-chooser__card-content">
                                <span className="location-chooser__card-name">{address.fullName}</span>
                                <span className="location-chooser__card-line">
                                  {address.line1}
                                  {address.line2 ? `, ${address.line2}` : ''}
                                </span>
                                <span className="location-chooser__card-line">
                                  {address.city}, {address.state} {address.postalCode}
                                </span>
                                {address.isDefault ? (
                                  <span className="location-chooser__card-tag">Default</span>
                                ) : null}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              ) : (
                <p className="location-chooser__muted">
                  <Link href="/login?returnUrl=%2Faccount%3Fview%3Daddresses" className="location-chooser__link">
                    Sign in
                  </Link>{' '}
                  to choose from your saved addresses.
                </p>
              )}

              <Link
                href={accountViewHref('addresses')}
                className="location-chooser__add-link"
                onClick={() => setOpen(false)}
              >
                Add an address or pick-up point
              </Link>

              <div className="location-chooser__divider" role="separator">
                <span>Or use pincode</span>
              </div>

              <form
                className="location-chooser__pin-row"
                onSubmit={(event) => {
                  event.preventDefault();
                  void applyPincode();
                }}
              >
                <label className="sr-only" htmlFor={inputId}>
                  Indian pincode
                </label>
                <input
                  id={inputId}
                  className="location-chooser__pin-input"
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  autoComplete="postal-code"
                  maxLength={6}
                  placeholder="6-digit pincode"
                  value={pincode}
                  onChange={(event) => {
                    setPincode(event.target.value.replace(/\D/g, '').slice(0, 6));
                    setError(null);
                  }}
                />
                <button
                  type="submit"
                  className="location-chooser__apply"
                  disabled={applying || pincode.length !== 6}
                >
                  {applying ? '…' : 'Apply'}
                </button>
              </form>
              {error ? <p className="location-chooser__error">{error}</p> : null}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

function PinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 21s7-4.5 7-11a7 7 0 10-14 0c0 6.5 7 11 7 11z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle cx="12" cy="10" r="2.2" fill="currentColor" />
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
      className="shrink-0 text-slate-600"
    >
      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
