'use client';

import { useState } from 'react';
import { logout } from '@/lib/bff/auth/browser-client';

export function SignOutButton() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSignOut() {
    setLoading(true);
    setError(null);
    try {
      await logout();
      // Full reload so the server-rendered header picks up the cleared session.
      window.location.href = '/';
    } catch {
      setError('Unable to sign out right now. Please try again.');
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col items-start gap-1.5">
      <button
        type="button"
        onClick={handleSignOut}
        disabled={loading}
        className="inline-flex min-h-8 items-center rounded-full border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 transition hover:border-red-300 hover:bg-red-50 hover:text-red-700 disabled:opacity-60"
      >
        {loading ? 'Signing out…' : 'Sign out'}
      </button>
      {error ? <p className="text-xs text-red-600">{error}</p> : null}
    </div>
  );
}
