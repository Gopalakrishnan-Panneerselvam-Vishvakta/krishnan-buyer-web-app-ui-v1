'use client';

import { useState } from 'react';
import {
  requestEmailChangeOtp,
  verifyEmailChangeOtp,
} from '@/lib/bff/customer/browser-client';
import type { ProfileView } from '@/lib/bff/customer/types';
import { BffError } from '@/lib/bff/errors';

type EmailChangeFieldProps = {
  profile: ProfileView;
  onVerified: (profile: ProfileView) => void;
};

type Step = 'idle' | 'edit' | 'otp';

export function EmailChangeField({ profile, onVerified }: EmailChangeFieldProps) {
  const [step, setStep] = useState<Step>('idle');
  const [nextEmail, setNextEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [otpHint, setOtpHint] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  function resetFlow() {
    setStep('idle');
    setNextEmail('');
    setOtp('');
    setOtpHint(null);
    setError(null);
    setInfo(null);
    setBusy(false);
  }

  function startChange() {
    setStep('edit');
    setNextEmail('');
    setOtp('');
    setOtpHint(null);
    setError(null);
    setInfo(null);
  }

  async function sendOtp() {
    const email = nextEmail.trim().toLowerCase();
    if (!email.includes('@')) {
      setError('Enter a valid email address.');
      return;
    }
    setBusy(true);
    setError(null);
    setInfo(null);
    try {
      const response = await requestEmailChangeOtp({ email });
      setNextEmail(response.email);
      setOtpHint(response.otpHint ?? null);
      setStep('otp');
      setOtp('');
      setInfo(
        response.otpHint
          ? `Code sent. For local testing use ${response.otpHint}.`
          : `Code sent to ${response.email}.`,
      );
    } catch (cause) {
      setError(cause instanceof BffError ? cause.message : 'Could not send verification code.');
    } finally {
      setBusy(false);
    }
  }

  async function confirmOtp() {
    if (!otp.trim()) {
      setError('Enter the verification code.');
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const response = await verifyEmailChangeOtp({
        email: nextEmail.trim().toLowerCase(),
        otp: otp.trim(),
      });
      onVerified(response.profile);
      resetFlow();
    } catch (cause) {
      setError(cause instanceof BffError ? cause.message : 'Could not verify the code.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="account-profile-field">
      <div className="account-profile-field__head">
        <span className="account-profile-field__label">Email address</span>
        <StatusPill
          ok={profile.emailVerified}
          okLabel="Verified"
          pendingLabel="Unverified"
        />
      </div>

      {step === 'idle' ? (
        <>
          <div className="account-profile-readonly">
            <span className="account-profile-readonly__value">{profile.email}</span>
            <button
              type="button"
              className="account-profile-readonly__copy"
              onClick={startChange}
            >
              Change
            </button>
          </div>
          <p className="account-profile-field__hint">
            Changing email requires a one-time code sent to the new address.
          </p>
        </>
      ) : null}

      {step === 'edit' ? (
        <div className="account-profile-email-flow">
          <label className="account-profile-field">
            <span className="account-profile-field__label">New email</span>
            <input
              type="email"
              value={nextEmail}
              onChange={(event) => setNextEmail(event.target.value)}
              autoComplete="email"
              maxLength={254}
              className="account-profile-input"
              placeholder="you@example.com"
              disabled={busy}
            />
          </label>
          <div className="account-profile-email-flow__actions">
            <button
              type="button"
              className="account-profile-photo__btn account-profile-photo__btn--primary"
              onClick={() => void sendOtp()}
              disabled={busy}
            >
              {busy ? 'Sending…' : 'Send OTP'}
            </button>
            <button
              type="button"
              className="account-profile-photo__btn account-profile-photo__btn--quiet"
              onClick={resetFlow}
              disabled={busy}
            >
              Cancel
            </button>
          </div>
        </div>
      ) : null}

      {step === 'otp' ? (
        <div className="account-profile-email-flow">
          <p className="account-profile-email-flow__target">
            Enter the code sent to <strong>{nextEmail}</strong>
          </p>
          <label className="account-profile-field">
            <span className="account-profile-field__label">Verification code</span>
            <input
              value={otp}
              onChange={(event) => setOtp(event.target.value.replace(/\s/g, ''))}
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={12}
              className="account-profile-input account-profile-input--otp"
              placeholder="Enter OTP"
              disabled={busy}
            />
          </label>
          {otpHint ? (
            <p className="account-profile-field__hint">Local OTP hint: {otpHint}</p>
          ) : null}
          <div className="account-profile-email-flow__actions">
            <button
              type="button"
              className="account-profile-photo__btn account-profile-photo__btn--primary"
              onClick={() => void confirmOtp()}
              disabled={busy}
            >
              {busy ? 'Verifying…' : 'Verify & update'}
            </button>
            <button
              type="button"
              className="account-profile-photo__btn"
              onClick={() => void sendOtp()}
              disabled={busy}
            >
              Resend
            </button>
            <button
              type="button"
              className="account-profile-photo__btn account-profile-photo__btn--quiet"
              onClick={resetFlow}
              disabled={busy}
            >
              Cancel
            </button>
          </div>
        </div>
      ) : null}

      {error ? (
        <p role="alert" className="account-profile-email-flow__error">
          {error}
        </p>
      ) : null}
      {info && !error ? (
        <p role="status" className="account-profile-email-flow__info">
          {info}
        </p>
      ) : null}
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
