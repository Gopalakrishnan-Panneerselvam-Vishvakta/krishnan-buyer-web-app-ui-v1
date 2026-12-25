import { getSession } from '@/lib/bff/session/client';
import { LogoutButton } from './AuthControls';

export async function SessionStatus() {
  try {
    const session = await getSession();

    if (!session.authenticated || !session.customer) {
      return (
        <a
          href="/login"
          className="rounded-md px-3 py-2 text-sm font-medium text-white/90 transition hover:bg-white/10 hover:text-white"
        >
          Sign in
        </a>
      );
    }

    return (
      <div className="flex items-center gap-2">
        <span className="hidden text-sm text-white/90 sm:inline">
          {session.customer.displayName}
        </span>
        <LogoutButton />
      </div>
    );
  } catch {
    return (
      <span className="text-xs text-white/70" title="Session service unavailable">
        Guest
      </span>
    );
  }
}
