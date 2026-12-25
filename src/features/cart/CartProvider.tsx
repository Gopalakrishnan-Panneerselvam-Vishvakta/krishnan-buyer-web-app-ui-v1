'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { useRouter } from 'next/navigation';
import {
  clearCart,
  fetchCart,
  removeCartItem,
  setCartItemQuantity,
} from '@/lib/bff/cart/browser-client';
import type { CartResponse } from '@/lib/bff/cart/types';
import { BffError } from '@/lib/bff/errors';
import { fetchSession } from '@/lib/bff/session/browser-client';

type CartStatus = 'loading' | 'ready' | 'error';

type CartContextValue = {
  cart: CartResponse;
  status: CartStatus;
  authenticated: boolean;
  error: string | null;
  isUpdating: (productId: string) => boolean;
  quantityOf: (productId: string) => number;
  add: (productId: string, quantity?: number) => Promise<boolean>;
  setQuantity: (productId: string, quantity: number) => Promise<boolean>;
  remove: (productId: string) => Promise<boolean>;
  clear: () => Promise<boolean>;
  refresh: () => Promise<void>;
};

const EMPTY_CART: CartResponse = {
  cartId: '',
  ownerType: 'GUEST',
  ownerId: '',
  version: 0,
  items: [],
  lineCount: 0,
  itemCount: 0,
  subtotalLabel: '₹0',
  subtotalMinor: 0,
  currency: 'INR',
  maxQuantityPerLine: 10,
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [cart, setCart] = useState<CartResponse>(EMPTY_CART);
  const [status, setStatus] = useState<CartStatus>('loading');
  const [authenticated, setAuthenticated] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [updating, setUpdating] = useState<Set<string>>(() => new Set());
  const requestVersion = useRef(0);

  const refresh = useCallback(async () => {
    const version = ++requestVersion.current;
    try {
      const [session, response] = await Promise.all([fetchSession(), fetchCart()]);
      if (version !== requestVersion.current) return;
      setCart(response);
      setAuthenticated(session.authenticated);
      setStatus('ready');
      setError(null);
    } catch {
      if (version !== requestVersion.current) return;
      setStatus('error');
      setError('Your cart could not be loaded. Please try again.');
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const quantityOf = useCallback(
    (productId: string) =>
      cart.items.find((item) => item.productId === productId)?.quantity ?? 0,
    [cart.items],
  );

  const isUpdating = useCallback((productId: string) => updating.has(productId), [updating]);

  const runMutation = useCallback(
    async (
      productId: string,
      buildOperation: (expectedVersion?: number) => Promise<CartResponse>,
    ): Promise<boolean> => {
      if (updating.has(productId)) return false;
      setUpdating((current) => new Set(current).add(productId));
      setError(null);
      let expectedVersion: number | undefined =
        cart.version > 0 ? cart.version : undefined;

      try {
        for (let attempt = 0; attempt < 2; attempt += 1) {
          try {
            const response = await buildOperation(expectedVersion);
            setCart(response);
            setStatus('ready');
            return true;
          } catch (cause) {
            if (
              cause instanceof BffError &&
              cause.status === 409 &&
              typeof cause === 'object' &&
              cause !== null &&
              'cart' in cause
            ) {
              const conflictCart = (cause as BffError & { cart: CartResponse }).cart;
              setCart(conflictCart);
              expectedVersion = conflictCart.version;
              if (attempt === 0) {
                continue;
              }
              setError('Your cart was updated elsewhere. Please try again.');
              return false;
            }
            setError(cause instanceof Error ? cause.message : 'Cart update failed.');
            return false;
          }
        }
        return false;
      } finally {
        setUpdating((current) => {
          const next = new Set(current);
          next.delete(productId);
          return next;
        });
      }
    },
    [cart.version, updating],
  );

  const setQuantity = useCallback(
    (productId: string, quantity: number) =>
      runMutation(productId, (expectedVersion) =>
        setCartItemQuantity(productId, quantity, expectedVersion),
      ),
    [runMutation],
  );

  const add = useCallback(
    (productId: string, quantity = 1) => {
      const next = Math.min(
        cart.maxQuantityPerLine,
        Math.max(1, quantityOf(productId) + quantity),
      );
      return setQuantity(productId, next);
    },
    [cart.maxQuantityPerLine, quantityOf, setQuantity],
  );

  const remove = useCallback(
    (productId: string) =>
      runMutation(productId, () => removeCartItem(productId)),
    [runMutation],
  );

  const clear = useCallback(async (): Promise<boolean> => {
    setError(null);
    try {
      setCart(await clearCart());
      return true;
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Cart update failed.');
      return false;
    }
  }, []);

  const value = useMemo<CartContextValue>(
    () => ({
      cart,
      status,
      authenticated,
      error,
      isUpdating,
      quantityOf,
      add,
      setQuantity,
      remove,
      clear,
      refresh,
    }),
    [
      add,
      authenticated,
      cart,
      clear,
      error,
      isUpdating,
      quantityOf,
      refresh,
      remove,
      setQuantity,
      status,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const value = useContext(CartContext);
  if (!value) throw new Error('useCart must be used inside CartProvider.');
  return value;
}
