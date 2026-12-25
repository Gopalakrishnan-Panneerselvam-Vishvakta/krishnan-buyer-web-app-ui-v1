'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useState } from 'react';
import {
  BffError,
  loginWithPassword,
  registerWithPassword,
  requestPasswordReset,
} from '@/lib/bff/auth/browser-client';

type Mode = 'signin' | 'register' | 'forgot';

const INPUT_CLASS =
  'w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none ring-[var(--brand-blue)] transition focus:border-[var(--brand-blue)] focus:ring-2';

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
      <path
        fill="#EA4335"
        d="M12 10.2v3.6h5.1c-.2 1.2-1.6 3.5-5.1 3.5-3.1 0-5.6-2.6-5.6-5.8S8.9 5.7 12 5.7c1.8 0 3 .8 3.7 1.4l2.5-2.4C16.4 3.3 14.4 2.4 12 2.4 7.1 2.4 3 6.5 3 11.5S7.1 20.6 12 20.6c6.9 0 8.5-4.8 8.5-7.3 0-.5 0-1-.1-1.3H12z"
      />
      <path
        fill="#34A853"
        d="M3 7.5l3.1 2.3C7.2 7.8 9.4 5.7 12 5.7c1.8 0 3 .8 3.7 1.4l2.5-2.4C16.4 3.3 14.4 2.4 12 2.4 7.1 2.4 3 6.5 3 11.5c0 .8.2 1.6.4 2.3L3 7.5z"
        opacity="0.001"
      />
      <path fill="#FBBC05" d="M12 20.6c3.2 0 5.9-1.1 7.9-2.9l-3.8-3c-1 .7-2.3 1.2-4.1 1.2-3.1 0-5.7-2.1-6.6-5H3v3.1C5 18.7 8.2 20.6 12 20.6z" />
      <path fill="#4285F4" d="M5.4 9.9H3v3.1h2.4c.2.8.8 2.1 2.2 2.1.9 0 1.5-.5 1.8-1l3.7 2.9c-.9 1.3-2.6 2.1-4.5 2.1-3.3 0-6.1-2.7-6.1-6.1 0-1.6.6-3.1 1.6-4.2z" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="5" y="11" width="14" height="9" rx="2" stroke="currentColor" strokeWidth="2" />
      <path d="M8 11V8a4 4 0 118 0v3" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

const MODE_COPY: Record<Mode, { title: string; subtitle: string }> = {
  signin: { title: 'Sign in', subtitle: 'Welcome back. Sign in to continue shopping.' },
  register: { title: 'Create your account', subtitle: 'Join Eythal with your email and password.' },
  forgot: {
    title: 'Reset your password',
    subtitle: "Enter your email and we'll send you a reset link.",
  },
};

export function LoginForm() {
  const searchParams = useSearchParams();
  const returnUrl = searchParams.get('returnUrl') || '/';

  const [mode, setMode] = useState<Mode>('signin');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneDigits, setPhoneDigits] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [googleNotice, setGoogleNotice] = useState<string | null>(null);
  const [resetEmailSentTo, setResetEmailSentTo] = useState<string | null>(null);

  function switchMode(next: Mode) {
    setMode(next);
    setError(null);
    setGoogleNotice(null);
    setResetEmailSentTo(null);
    setPassword('');
    setConfirmPassword('');
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setGoogleNotice(null);

    if (mode === 'register') {
      const nameParts = fullName.trim().split(/\s+/);
      if (nameParts.length < 2) {
        setError('Please enter both your first and last name.');
        return;
      }
      if (phoneDigits && !/^[6-9]\d{9}$/.test(phoneDigits)) {
        setError('Please enter a valid 10-digit Indian mobile number.');
        return;
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match. Please re-enter them.');
        return;
      }
    }

    setLoading(true);

    try {
      if (mode === 'forgot') {
        await requestPasswordReset(email.trim());
        setResetEmailSentTo(email.trim());
        setLoading(false);
        return;
      }

      const response =
        mode === 'register'
          ? await registerWithPassword(
              {
                displayName: fullName.trim().replace(/\s+/g, ' '),
                email: email.trim(),
                password,
                phone: phoneDigits ? `+91${phoneDigits}` : undefined,
              },
              returnUrl,
            )
          : await loginWithPassword(
              {
                email: email.trim(),
                password,
              },
              returnUrl,
            );

      const destination = response.redirectUrl || returnUrl || '/';
      window.location.href = destination;
    } catch (err) {
      if (err instanceof BffError) {
        setError(err.message);
      } else {
        setError('Something went wrong. Please try again.');
      }
      setLoading(false);
    }
  }

  const copy = MODE_COPY[mode];

  // Forgot-password success state
  if (mode === 'forgot' && resetEmailSentTo) {
    return (
      <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <div className="text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-2xl">
            ✓
          </span>
          <h1 className="mt-4 text-xl font-bold tracking-tight text-slate-900">Check your email</h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            If an account exists for <span className="font-semibold">{resetEmailSentTo}</span>,
            we&apos;ve sent a password reset link. It&apos;s valid for 30 minutes.
          </p>
          <button
            type="button"
            onClick={() => switchMode('signin')}
            className="mt-6 w-full rounded-lg bg-[var(--brand-blue)] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[var(--brand-blue-dark)]"
          >
            Back to sign in
          </button>
          <button
            type="button"
            onClick={() => setResetEmailSentTo(null)}
            className="mt-3 text-xs font-semibold text-[var(--brand-link)] hover:text-[var(--brand-blue)]"
          >
            Didn&apos;t get it? Send again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
      <div className="mb-6 text-center">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">{copy.title}</h1>
        <p className="mt-2 text-sm text-slate-600">{copy.subtitle}</p>
      </div>

      {mode !== 'forgot' ? (
        <>
          <button
            type="button"
            disabled
            onClick={() => setGoogleNotice('Google sign-in will be enabled soon.')}
            className="flex w-full items-center justify-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 opacity-80"
            aria-label="Continue with Google (coming soon)"
          >
            <GoogleIcon />
            Continue with Google
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-slate-500">
              Soon
            </span>
          </button>
          {googleNotice ? (
            <p className="mt-2 text-center text-xs text-slate-500">{googleNotice}</p>
          ) : null}

          <div className="my-6 flex items-center gap-3">
            <span className="h-px flex-1 bg-slate-200" />
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">or</span>
            <span className="h-px flex-1 bg-slate-200" />
          </div>
        </>
      ) : null}

      <form onSubmit={handleSubmit} className="space-y-4">
        {mode === 'register' ? (
          <>
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-slate-700">
                First and last name
              </span>
              <input
                type="text"
                name="fullName"
                autoComplete="name"
                required
                minLength={3}
                placeholder="e.g. Gopalakrishnan Panneerselvam"
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                className={INPUT_CLASS}
              />
            </label>

            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-slate-700">
                Mobile number (optional)
              </span>
              <div className="flex overflow-hidden rounded-lg border border-slate-200 transition focus-within:border-[var(--brand-blue)] focus-within:ring-2 focus-within:ring-[var(--brand-blue)]">
                <span
                  className="flex shrink-0 items-center gap-1.5 border-r border-slate-200 bg-slate-50 px-3 text-sm font-semibold text-slate-500"
                  title="Only Indian numbers are supported right now"
                >
                  <LockIcon />
                  +91
                </span>
                <input
                  type="tel"
                  name="phone"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  maxLength={10}
                  pattern="[6-9][0-9]{9}"
                  placeholder="10-digit mobile number"
                  value={phoneDigits}
                  onChange={(event) => setPhoneDigits(event.target.value.replace(/\D/g, ''))}
                  className="w-full px-3 py-2.5 text-sm outline-none"
                />
              </div>
              <span className="mt-1 block text-[11px] text-slate-400">
                India (+91) only for now — the country code can&apos;t be changed.
              </span>
            </label>
          </>
        ) : null}

        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-slate-700">Email</span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            placeholder="e.g. i-love@eythal.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={INPUT_CLASS}
          />
        </label>

        {mode !== 'forgot' ? (
          <label className="block">
            <div className="mb-1.5 flex items-center justify-between">
              <span className="block text-sm font-medium text-slate-700">Password</span>
              {mode === 'signin' ? (
                <button
                  type="button"
                  onClick={() => switchMode('forgot')}
                  className="text-xs font-semibold text-[var(--brand-link)] hover:text-[var(--brand-blue)]"
                >
                  Forgot password?
                </button>
              ) : null}
            </div>
            <input
              type="password"
              name="password"
              autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
              required
              minLength={8}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className={INPUT_CLASS}
            />
          </label>
        ) : null}

        {mode === 'register' ? (
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-slate-700">Confirm password</span>
            <input
              type="password"
              name="confirmPassword"
              autoComplete="new-password"
              required
              minLength={8}
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              className={INPUT_CLASS}
            />
            {confirmPassword && password !== confirmPassword ? (
              <span className="mt-1 block text-[11px] text-red-600">Passwords do not match.</span>
            ) : null}
          </label>
        ) : null}

        {error ? <p className="text-sm text-red-600">{error}</p> : null}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-[var(--brand-blue)] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[var(--brand-blue-dark)] disabled:opacity-60"
        >
          {loading
            ? 'Please wait…'
            : mode === 'signin'
              ? 'Sign in'
              : mode === 'register'
                ? 'Create account'
                : 'Send reset link'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600">
        {mode === 'signin' ? (
          <>
            New to Eythal?{' '}
            <button
              type="button"
              onClick={() => switchMode('register')}
              className="font-semibold text-[var(--brand-link)] hover:text-[var(--brand-blue)]"
            >
              Create an account
            </button>
          </>
        ) : (
          <>
            {mode === 'forgot' ? 'Remembered your password?' : 'Already have an account?'}{' '}
            <button
              type="button"
              onClick={() => switchMode('signin')}
              className="font-semibold text-[var(--brand-link)] hover:text-[var(--brand-blue)]"
            >
              Sign in
            </button>
          </>
        )}
      </p>

      <p className="mt-4 text-center text-xs text-slate-500">
        <Link href="/" className="hover:text-[var(--brand-blue)]">
          ← Back to shopping
        </Link>
      </p>
    </div>
  );
}
