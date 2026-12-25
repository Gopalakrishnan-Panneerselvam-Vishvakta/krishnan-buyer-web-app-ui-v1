'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { EmailChangeField } from '@/features/account/profile/EmailChangeField';
import { fileToAvatarDataUrl } from '@/features/account/profile/avatarUtils';
import { PhoneNumberField } from '@/features/account/profile/PhoneNumberField';
import { ProfilePhotoField } from '@/features/account/profile/ProfilePhotoField';
import {
  composeDisplayName,
  composePhoneNumber,
  splitDisplayName,
  splitPhoneNumber,
} from '@/features/account/profile/phoneUtils';
import { fetchProfile, updateProfile } from '@/lib/bff/customer/browser-client';
import type { ProfileView } from '@/lib/bff/customer/types';
import { BffError } from '@/lib/bff/errors';
import { fetchSession } from '@/lib/bff/session/browser-client';

export function ProfilePageContent({ embedded = false }: { embedded?: boolean }) {
  const router = useRouter();
  const [profile, setProfile] = useState<ProfileView | null>(null);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [countryIso, setCountryIso] = useState('IN');
  const [nationalPhone, setNationalPhone] = useState('');
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [avatarDirty, setAvatarDirty] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savingPhoto, setSavingPhoto] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const applyProfile = useCallback((next: ProfileView) => {
    setProfile(next);
    const names = splitDisplayName(next.displayName);
    setFirstName(names.firstName);
    setLastName(names.lastName);
    const phoneParts = splitPhoneNumber(next.phone);
    setCountryIso(phoneParts.iso);
    setNationalPhone(phoneParts.national);
    setAvatarUrl(next.avatarUrl ?? null);
    setAvatarDirty(false);
  }, []);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const session = await fetchSession();
      if (!session.authenticated) {
        router.replace('/login?returnUrl=%2Faccount%2Fprofile');
        return;
      }
      const response = await fetchProfile();
      applyProfile(response.profile);
      setError(null);
    } catch (cause) {
      setError(cause instanceof BffError ? cause.message : 'Profile could not be loaded.');
    } finally {
      setLoading(false);
    }
  }, [applyProfile, router]);

  useEffect(() => {
    void load();
  }, [load]);

  async function onPickPhoto(file: File) {
    setMessage(null);
    try {
      const dataUrl = await fileToAvatarDataUrl(file);
      setAvatarUrl(dataUrl);
      setAvatarDirty(true);
      setError(null);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not use this photo.');
    }
  }

  function onRemovePhoto() {
    setAvatarUrl(null);
    setAvatarDirty(true);
    setMessage(null);
    setError(null);
  }

  async function onUpdatePhoto() {
    if (!profile || !avatarDirty) return;
    setSavingPhoto(true);
    setMessage(null);
    try {
      const response = await updateProfile({
        avatarUrl: avatarUrl ?? '',
      });
      applyProfile(response.profile);
      setMessage(avatarUrl ? 'Profile photo updated.' : 'Profile photo removed.');
      setError(null);
    } catch (cause) {
      setError(cause instanceof BffError ? cause.message : 'Could not update photo.');
    } finally {
      setSavingPhoto(false);
    }
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const displayName = composeDisplayName(firstName, lastName);
    if (!displayName) {
      setError('Enter your first name.');
      return;
    }
    if (nationalPhone && nationalPhone.length < 6) {
      setError('Enter a valid phone number, or leave it blank.');
      return;
    }

    setSaving(true);
    setMessage(null);
    try {
      const response = await updateProfile({
        displayName,
        phone: composePhoneNumber(countryIso, nationalPhone),
        ...(avatarDirty ? { avatarUrl: avatarUrl ?? '' } : {}),
      });
      applyProfile(response.profile);
      setMessage('Profile updated.');
      setError(null);
    } catch (cause) {
      setError(cause instanceof BffError ? cause.message : 'Could not save profile.');
    } finally {
      setSaving(false);
    }
  }

  async function copyAccountId(id: string) {
    try {
      await navigator.clipboard.writeText(id);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  if (loading) {
    return (
      <div className="account-profile-layout" aria-label="Loading profile">
        <div className="account-profile-card account-profile-card--skeleton h-[28rem] animate-pulse" />
      </div>
    );
  }

  if (!profile) {
    return (
      <p role="alert" className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">
        {error ?? 'Profile unavailable.'}
      </p>
    );
  }

  const fullNamePreview = composeDisplayName(firstName, lastName) || profile.displayName;

  return (
    <div className="account-profile-layout">
      <form onSubmit={(event) => void onSubmit(event)} className="account-profile-card">
        <header
          className={`account-profile-card__header${embedded ? ' account-profile-card__header--embedded' : ''}`}
        >
          <h2 className="account-profile-card__title">Contact details</h2>
          <p className="account-profile-card__lede">
            Keep your name, phone, and photo up to date for delivery and account recovery.
          </p>
        </header>

        {error ? (
          <p role="alert" className="account-profile-banner account-profile-banner--error">
            {error}
          </p>
        ) : null}
        {message ? (
          <p role="status" className="account-profile-banner account-profile-banner--ok">
            {message}
          </p>
        ) : null}

        <div className="account-profile-body">
          <section className="account-profile-section" aria-labelledby="profile-details-heading">
            <h3 id="profile-details-heading" className="account-profile-section__title">
              Your details
            </h3>

            <div className="account-profile-fields">
              <ProfilePhotoField
                previewUrl={avatarUrl}
                displayName={fullNamePreview}
                dirty={avatarDirty}
                saving={savingPhoto}
                onPick={(file) => void onPickPhoto(file)}
                onRemove={onRemovePhoto}
                onUpdate={() => void onUpdatePhoto()}
              />

              <div className="account-profile-name-grid">
                <label className="account-profile-field">
                  <span className="account-profile-field__label">First name</span>
                  <input
                    value={firstName}
                    onChange={(event) => setFirstName(event.target.value)}
                    required
                    autoComplete="given-name"
                    maxLength={60}
                    className="account-profile-input"
                  />
                </label>
                <label className="account-profile-field">
                  <span className="account-profile-field__label">Last name</span>
                  <input
                    value={lastName}
                    onChange={(event) => setLastName(event.target.value)}
                    autoComplete="family-name"
                    maxLength={60}
                    className="account-profile-input"
                  />
                </label>
              </div>

              <div className="account-profile-field">
                <div className="account-profile-field__head">
                  <span className="account-profile-field__label">Phone number</span>
                  <StatusPill
                    ok={profile.phoneVerified}
                    okLabel="Verified"
                    pendingLabel={nationalPhone ? 'Needs verification' : 'Not added'}
                  />
                </div>
                <PhoneNumberField
                  countryIso={countryIso}
                  national={nationalPhone}
                  onCountryIsoChange={setCountryIso}
                  onNationalChange={setNationalPhone}
                />
                <p className="account-profile-field__hint">
                  Changing phone clears verification until confirmed.
                </p>
              </div>
            </div>
          </section>

          <section
            className="account-profile-section account-profile-section--identifiers"
            aria-labelledby="profile-ids-heading"
          >
            <h3 id="profile-ids-heading" className="account-profile-section__title">
              Account identifiers
            </h3>

            <div className="account-profile-fields">
              <EmailChangeField
                profile={profile}
                onVerified={(next) => {
                  applyProfile(next);
                  setMessage('Email updated and verified.');
                  setError(null);
                }}
              />

              <div className="account-profile-field">
                <span className="account-profile-field__label">Account ID</span>
                <div className="account-profile-readonly account-profile-readonly--mono">
                  <span className="account-profile-readonly__value">{profile.id}</span>
                  <button
                    type="button"
                    className="account-profile-readonly__copy"
                    onClick={() => void copyAccountId(profile.id)}
                  >
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <p className="account-profile-field__hint">
                  Share this with support if you need help with your account.
                </p>
              </div>
            </div>
          </section>
        </div>

        <footer className="account-profile-footer">
          <button type="submit" disabled={saving} className="account-profile-footer__save">
            {saving ? 'Saving…' : 'Save profile'}
          </button>
          <p className="account-profile-footer__meta">
            Shown as <span>{fullNamePreview}</span>
          </p>
        </footer>
      </form>
    </div>
  );
}

function StatusPill({
  ok,
  okLabel,
  pendingLabel,
}: {
  ok: boolean;
  okLabel: string;
  pendingLabel: string;
}) {
  return (
    <span
      className={`account-profile-pill ${ok ? 'account-profile-pill--ok' : 'account-profile-pill--pending'}`}
    >
      {ok ? okLabel : pendingLabel}
    </span>
  );
}
