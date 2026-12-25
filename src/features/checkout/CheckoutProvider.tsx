'use client';

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  clearStoredCheckoutId,
  fetchCheckoutSession,
  readStoredCheckoutId,
  startCheckoutSession,
  storeCheckoutId,
} from '@/lib/bff/checkout/browser-client';
import type { CheckoutResponse } from '@/lib/bff/checkout/types';
import { BffError } from '@/lib/bff/errors';

type CheckoutStatus = 'idle' | 'loading' | 'ready' | 'error';

type CheckoutContextValue = {
  checkout: CheckoutResponse | null;
  status: CheckoutStatus;
  error: string | null;
  startOrResume: () => Promise<CheckoutResponse | null>;
  load: (checkoutId?: string) => Promise<CheckoutResponse | null>;
  setCheckout: (checkout: CheckoutResponse) => void;
  clear: () => void;
};

const CheckoutContext = createContext<CheckoutContextValue | null>(null);

export function CheckoutProvider({ children }: { children: ReactNode }) {
  const [checkout, setCheckoutState] = useState<CheckoutResponse | null>(null);
  const [status, setStatus] = useState<CheckoutStatus>('idle');
  const [error, setError] = useState<string | null>(null);

  const setCheckout = useCallback((next: CheckoutResponse) => {
    setCheckoutState(next);
    storeCheckoutId(next.id);
    setStatus('ready');
    setError(null);
  }, []);

  const load = useCallback(async (checkoutId?: string) => {
    const id = checkoutId ?? readStoredCheckoutId();
    if (!id) {
      setStatus('idle');
      setCheckoutState(null);
      return null;
    }
    setStatus('loading');
    try {
      const response = await fetchCheckoutSession(id);
      setCheckout(response);
      return response;
    } catch (err) {
      setStatus('error');
      setError(err instanceof BffError ? err.message : 'Checkout could not be loaded.');
      return null;
    }
  }, [setCheckout]);

  const startOrResume = useCallback(async () => {
    setStatus('loading');
    setError(null);
    try {
      const storedId = readStoredCheckoutId();
      if (storedId) {
        try {
          const existing = await fetchCheckoutSession(storedId);
          if (existing.status !== 'COMPLETED') {
            setCheckout(existing);
            return existing;
          }
        } catch {
          clearStoredCheckoutId();
        }
      }
      const created = await startCheckoutSession();
      setCheckout(created);
      return created;
    } catch (err) {
      setStatus('error');
      setError(err instanceof BffError ? err.message : 'Checkout could not be started.');
      return null;
    }
  }, [setCheckout]);

  const clear = useCallback(() => {
    clearStoredCheckoutId();
    setCheckoutState(null);
    setStatus('idle');
    setError(null);
  }, []);

  const value = useMemo(
    () => ({ checkout, status, error, startOrResume, load, setCheckout, clear }),
    [checkout, status, error, startOrResume, load, setCheckout, clear],
  );

  return <CheckoutContext.Provider value={value}>{children}</CheckoutContext.Provider>;
}

export function useCheckout() {
  const value = useContext(CheckoutContext);
  if (!value) throw new Error('useCheckout must be used inside CheckoutProvider.');
  return value;
}
