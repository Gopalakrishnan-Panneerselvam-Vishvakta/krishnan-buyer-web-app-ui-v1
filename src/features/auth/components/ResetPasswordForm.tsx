'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { BffError, resetPassword } from '@/lib/bff/auth/browser-client';

const INPUT_CLASS =
  'w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none ring-[var(--brand-blue)] transition focus:border-[var(--brand-blue)] focus:ring-2';

export function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const token = searchParams.get('token') ?? '';

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  if (!token) {
    return (
      <div className="rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h1 className="text-xl font-bold tracking-tight text-slate-900">Invalid reset link</h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          This link is missing its reset token. Please use the link from your email, or request a
          new one.
        </p>
        <Link
          href="/login"
          className="mt-6 block w-full rounded-lg bg-[var(--brand-blue)] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[var(--brand-blue-dark)]"
        >
          Back to sign in
        </Link>
      </div>
    );
  }

  if (done) {
    return (
      <div className="rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-slate-200 sm:p-8">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-2xl">
          ✓
        </span>
        <h1 className="mt-4 text-xl font-bold tracking-tight text-slate-900">Password updated</h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Your password has been reset. Sign in with your new password to continue shopping.
        </p>
        <Link
          href="/login"
          className="mt-6 block w-full rounded-lg bg-[var(--brand-blue)] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[var(--brand-blue-dark)]"
        >
          Sign in
        </Link>
      </div>
    );
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match. Please re-enter them.');
      return;
    }

    setLoading(true);
    try {
      await resetPassword(token, newPassword);
      setDone(true);
    } catch (err) {
      if (err instanceof BffError) {
        setError(err.message);
      } else {
        setError('Unable to reset your password right now. Please try again.');
      }
      setLoading(false);
    }
  }

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
      <div className="mb-6 text-center">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Choose a new password</h1>
        <p className="mt-2 text-sm text-slate-600">
          Enter a new password for your Eythal account.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-slate-700">New password</span>
          <input
            type="password"
            name="newPassword"
            autoComplete="new-password"
            required
            minLength={8}
            value={newPassword}
            onChange={(event) => setNewPassword(event.target.value)}
            className={INPUT_CLASS}
          />
          <span className="mt-1 block text-[11px] text-slate-400">At least 8 characters.</span>
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-slate-700">
            Confirm new password
          </span>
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
          {confirmPassword && newPassword !== confirmPassword ? (
            <span className="mt-1 block text-[11px] text-red-600">Passwords do not match.</span>
          ) : null}
        </label>

        {error ? <p className="text-sm text-red-600">{error}</p> : null}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-[var(--brand-blue)] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[var(--brand-blue-dark)] disabled:opacity-60"
        >
          {loading ? 'Please wait…' : 'Reset password'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600">
        Remembered your password?{' '}
        <Link
          href="/login"
          className="font-semibold text-[var(--brand-link)] hover:text-[var(--brand-blue)]"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
