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
import {
  addWishlistItem,
  fetchWishlist,
  removeWishlistItem,
} from '@/lib/bff/customer/browser-client';
import { fetchSession } from '@/lib/bff/session/browser-client';
import { BffError } from '@/lib/bff/errors';
import type { WishlistItemView } from '@/lib/bff/customer/types';
import { GUEST_MERGE_STORAGE_KEY, normalizeWishlistItem } from './wishlist-helpers';

type WishlistStatus = 'loading' | 'ready' | 'error';

type WishlistContextValue = {
  items: WishlistItemView[];
  count: number;
  status: WishlistStatus;
  error: string | null;
  isWishlisted: (productId: string) => boolean;
  isUpdating: (productId: string) => boolean;
  toggle: (productId: string) => Promise<boolean>;
  refresh: () => Promise<void>;
};

const WishlistContext = createContext<WishlistContextValue | null>(null);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<WishlistItemView[]>([]);
  const [status, setStatus] = useState<WishlistStatus>('loading');
  const [error, setError] = useState<string | null>(null);
  const [optimisticAdds, setOptimisticAdds] = useState<Set<string>>(() => new Set());
  const [updating, setUpdating] = useState<Set<string>>(() => new Set());
  const requestVersion = useRef(0);
  const [total, setTotal] = useState(0);

  const refresh = useCallback(async () => {
    const version = ++requestVersion.current;
    try {
      const [response, session] = await Promise.all([
        fetchWishlist({ page: 1, pageSize: 100 }),
        fetchSession().catch(() => null),
      ]);
      if (version !== requestVersion.current) return;
      const nextItems = response.items.map(normalizeWishlistItem);
      setItems(nextItems);
      setTotal(response.total);
      setOptimisticAdds(new Set());
      setStatus('ready');
      setError(null);

      // Remember guest count so Saved can show a merge banner after login.
      if (typeof window !== 'undefined' && !session?.authenticated && response.total > 0) {
        try {
          sessionStorage.setItem(GUEST_MERGE_STORAGE_KEY, String(response.total));
        } catch {
          /* ignore */
        }
      }
    } catch (cause) {
      if (version !== requestVersion.current) return;
      // Guest sessions still return 200; treat hard failures as empty ready state.
      if (cause instanceof BffError && cause.status === 401) {
        setItems([]);
        setTotal(0);
        setStatus('ready');
        setError(null);
        return;
      }
      setStatus('error');
      setError('Your wishlist could not be loaded. Please try again.');
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const itemIds = useMemo(() => new Set(items.map((item) => item.productId)), [items]);

  const isWishlisted = useCallback(
    (productId: string) => itemIds.has(productId) || optimisticAdds.has(productId),
    [itemIds, optimisticAdds],
  );

  const isUpdating = useCallback((productId: string) => updating.has(productId), [updating]);

  const toggle = useCallback(
    async (productId: string): Promise<boolean> => {
      if (updating.has(productId)) return isWishlisted(productId);

      const removing = isWishlisted(productId);
      const removedItem = items.find((item) => item.productId === productId);
      setUpdating((current) => new Set(current).add(productId));
      setError(null);

      if (removing) {
        setItems((current) => current.filter((item) => item.productId !== productId));
        setOptimisticAdds((current) => {
          const next = new Set(current);
          next.delete(productId);
          return next;
        });
      } else {
        setOptimisticAdds((current) => new Set(current).add(productId));
      }

      try {
        if (removing) {
          await removeWishlistItem(productId);
        } else {
          const response = await addWishlistItem(productId);
          setItems((current) => [
            normalizeWishlistItem(response.item),
            ...current.filter((item) => item.productId !== productId),
          ]);
          setOptimisticAdds((current) => {
            const next = new Set(current);
            next.delete(productId);
            return next;
          });
        }
        setStatus('ready');
        return !removing;
      } catch (cause) {
        if (removing && removedItem) {
          setItems((current) =>
            current.some((item) => item.productId === productId)
              ? current
              : [removedItem, ...current],
          );
        }
        setOptimisticAdds((current) => {
          const next = new Set(current);
          next.delete(productId);
          return next;
        });
        setError(
          cause instanceof BffError
            ? cause.message
            : 'We could not update your wishlist. Please try again.',
        );
        return removing;
      } finally {
        setUpdating((current) => {
          const next = new Set(current);
          next.delete(productId);
          return next;
        });
      }
    },
    [isWishlisted, items, updating],
  );

  const value = useMemo<WishlistContextValue>(
    () => ({
      items,
      count: Math.max(total, items.length) + optimisticAdds.size,
      status,
      error,
      isWishlisted,
      isUpdating,
      toggle,
      refresh,
    }),
    [error, isUpdating, isWishlisted, items, optimisticAdds.size, refresh, status, toggle, total],
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist(): WishlistContextValue {
  const value = useContext(WishlistContext);
  if (!value) throw new Error('useWishlist must be used inside WishlistProvider.');
  return value;
}
