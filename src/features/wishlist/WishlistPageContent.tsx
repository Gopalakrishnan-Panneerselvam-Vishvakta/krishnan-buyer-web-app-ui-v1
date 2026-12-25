'use client';

import Link from 'next/link';
import { CART_HREF } from '@/features/account/config/accountViews';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MediaImage } from '@/components/media/MediaImage';
import { ProductCard } from '@/features/catalogue/components/ProductCard';
import { ScrollCarousel } from '@/components/commerce/ScrollCarousel';
import { RatingStars } from '@/features/catalogue/product-detail/RatingStars';
import { fetchProductPage } from '@/lib/bff/catalogue/browser-client';
import {
  addWishlistItem,
  fetchSettings,
  fetchWishlist,
  fetchWishlistAlerts,
  moveWishlistItemToCart,
  removeWishlistItem,
  updateSettings,
  updateWishlistItem,
} from '@/lib/bff/customer/browser-client';
import type {
  WishlistAlertView,
  WishlistFilter,
  WishlistItemView,
  WishlistPriority,
  WishlistSort,
  WishlistSummaryView,
} from '@/lib/bff/customer/types';
import type { PlpProductCardView } from '@/lib/bff/catalogue/types';
import { BffError } from '@/lib/bff/errors';
import { useWishlist } from './WishlistProvider';
import {
  GUEST_MERGE_STORAGE_KEY,
  itemHref,
  normalizeWishlistItem,
  priorityLabel,
  savingsSinceSaved,
} from './wishlist-helpers';

const PAGE_SIZE = 12;
const NOTE_MAX = 140;
const COMPARE_MAX = 3;

const EMPTY_SUMMARY: WishlistSummaryView = {
  priceDropCount: 0,
  inStockCount: 0,
  outOfStockCount: 0,
  watchedCount: 0,
  estimatedInStockValueLabel: '',
};

type LayoutMode = 'list' | 'grid';

type WishlistPageContentProps = {
  featuredProducts?: PlpProductCardView[];
  /**
   * When true (account hub), skip the standalone page header so the items panel
   * shares a top line with the account sidebar.
   */
  embeddedInAccount?: boolean;
};

/**
 * Eythal Saved Hub v2 — corporate decision workspace for high-AOV home commerce.
 */
export function WishlistPageContent({
  featuredProducts = [],
  embeddedInAccount = false,
}: WishlistPageContentProps) {
  const { refresh: refreshGlobal, count: headerCount } = useWishlist();
  const [items, setItems] = useState<WishlistItemView[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState<WishlistFilter>('all');
  const [sort, setSort] = useState<WishlistSort>('recent');
  const [query, setQuery] = useState('');
  const [debouncedQ, setDebouncedQ] = useState('');
  const [summary, setSummary] = useState<WishlistSummaryView>(EMPTY_SUMMARY);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState<Set<string>>(() => new Set());
  const [selectMode, setSelectMode] = useState(false);
  const [selected, setSelected] = useState<Set<string>>(() => new Set());
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [layout, setLayout] = useState<LayoutMode>('list');
  const [movedToast, setMovedToast] = useState<string | null>(null);
  const [undoItem, setUndoItem] = useState<WishlistItemView | null>(null);
  const [alerts, setAlerts] = useState<WishlistAlertView[]>([]);
  const [alertsOpen, setAlertsOpen] = useState(false);
  const [productAlertsOn, setProductAlertsOn] = useState(true);
  const [mergeRestored, setMergeRestored] = useState<number | null>(null);
  const undoTimer = useRef<number | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedQ(query.trim()), 280);
    return () => window.clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(GUEST_MERGE_STORAGE_KEY);
      if (raw) {
        const n = Number(raw);
        if (Number.isFinite(n) && n > 0) setMergeRestored(n);
        sessionStorage.removeItem(GUEST_MERGE_STORAGE_KEY);
      }
    } catch {
      /* ignore */
    }
  }, []);

  const loadAlerts = useCallback(async () => {
    try {
      const [alertsResponse, settings] = await Promise.all([
        fetchWishlistAlerts(),
        fetchSettings().catch(() => null),
      ]);
      setAlerts(alertsResponse.items);
      if (settings) setProductAlertsOn(settings.notifications.productAlerts);
    } catch {
      setAlerts([]);
    }
  }, []);

  const load = useCallback(
    async (nextPage: number, nextFilter = filter, nextSort = sort, nextQ = debouncedQ) => {
      setStatus('loading');
      try {
        const response = await fetchWishlist({
          page: nextPage,
          pageSize: PAGE_SIZE,
          filter: nextFilter,
          sort: nextSort,
          q: nextQ || undefined,
        });
        setItems(response.items.map(normalizeWishlistItem));
        setTotal(response.total);
        setPage(response.page);
        setSummary(response.summary ?? EMPTY_SUMMARY);
        setStatus('ready');
        setError(null);
      } catch (cause) {
        setStatus('error');
        setError(cause instanceof BffError ? cause.message : 'Wishlist could not be loaded.');
      }
    },
    [debouncedQ, filter, sort],
  );

  useEffect(() => {
    void loadAlerts();
  }, [loadAlerts]);

  useEffect(() => {
    void load(1, filter, sort, debouncedQ);
  }, [load, filter, sort, debouncedQ]);

  useEffect(() => {
    return () => {
      if (undoTimer.current != null) window.clearTimeout(undoTimer.current);
    };
  }, []);

  function clearUndoTimer() {
    if (undoTimer.current != null) {
      window.clearTimeout(undoTimer.current);
      undoTimer.current = null;
    }
  }

  function scheduleUndo(item: WishlistItemView) {
    clearUndoTimer();
    setUndoItem(item);
    undoTimer.current = window.setTimeout(() => setUndoItem(null), 5000);
  }

  function markPending(ids: string[], on: boolean) {
    setPending((current) => {
      const next = new Set(current);
      for (const id of ids) {
        if (on) next.add(id);
        else next.delete(id);
      }
      return next;
    });
  }

  async function remove(productId: string) {
    const removed = items.find((item) => item.productId === productId) ?? null;
    markPending([productId], true);
    try {
      await removeWishlistItem(productId);
      if (removed) scheduleUndo(removed);
      setSelected((current) => {
        const next = new Set(current);
        next.delete(productId);
        return next;
      });
      setCompareIds((current) => current.filter((id) => id !== productId));
      await Promise.all([load(page), refreshGlobal()]);
    } catch (cause) {
      setError(cause instanceof BffError ? cause.message : 'Could not remove item.');
    } finally {
      markPending([productId], false);
    }
  }

  async function undoRemove() {
    if (!undoItem) return;
    const productId = undoItem.productId;
    clearUndoTimer();
    setUndoItem(null);
    markPending([productId], true);
    try {
      await addWishlistItem(productId);
      await Promise.all([load(page), refreshGlobal()]);
    } catch (cause) {
      setError(cause instanceof BffError ? cause.message : 'Could not restore item.');
    } finally {
      markPending([productId], false);
    }
  }

  async function moveToCart(productId: string, title: string, quantity = 1) {
    markPending([productId], true);
    try {
      await moveWishlistItemToCart(productId, quantity);
      setMovedToast(`${title} moved to cart`);
      window.setTimeout(() => setMovedToast(null), 2800);
      setSelected((current) => {
        const next = new Set(current);
        next.delete(productId);
        return next;
      });
      await Promise.all([load(page), refreshGlobal()]);
    } catch (cause) {
      setError(cause instanceof BffError ? cause.message : 'Could not move item to cart.');
    } finally {
      markPending([productId], false);
    }
  }

  async function bulkMoveToCart() {
    const ids = [...selected];
    if (ids.length === 0) return;
    markPending(ids, true);
    try {
      await Promise.all(
        ids.map((id) => {
          const qty = items.find((item) => item.productId === id)?.quantityDesired ?? 1;
          return moveWishlistItemToCart(id, qty);
        }),
      );
      setMovedToast(`${ids.length} item${ids.length === 1 ? '' : 's'} moved to cart`);
      window.setTimeout(() => setMovedToast(null), 2800);
      setSelected(new Set());
      setSelectMode(false);
      await Promise.all([load(1), refreshGlobal()]);
    } catch (cause) {
      setError(cause instanceof BffError ? cause.message : 'Could not move selected items.');
    } finally {
      setPending(new Set());
    }
  }

  async function addAllInStock() {
    const inStock = items.filter((item) => item.inStock);
    if (inStock.length === 0) return;
    const ids = inStock.map((item) => item.productId);
    markPending(ids, true);
    try {
      await Promise.all(
        inStock.map((item) => moveWishlistItemToCart(item.productId, item.quantityDesired || 1)),
      );
      setMovedToast(
        `${ids.length} item${ids.length === 1 ? '' : 's'} moved to cart`,
      );
      window.setTimeout(() => setMovedToast(null), 2800);
      await Promise.all([load(1), refreshGlobal()]);
    } catch (cause) {
      setError(cause instanceof BffError ? cause.message : 'Could not move in-stock items.');
    } finally {
      setPending(new Set());
    }
  }

  async function bulkRemove() {
    const ids = [...selected];
    if (ids.length === 0) return;
    const snapshot = items.filter((item) => selected.has(item.productId));
    markPending(ids, true);
    try {
      await Promise.all(ids.map((id) => removeWishlistItem(id)));
      if (snapshot[0]) scheduleUndo(snapshot[0]);
      setSelected(new Set());
      setSelectMode(false);
      await Promise.all([load(1), refreshGlobal()]);
    } catch (cause) {
      setError(cause instanceof BffError ? cause.message : 'Could not remove selected items.');
    } finally {
      setPending(new Set());
    }
  }

  async function patchItem(
    productId: string,
    body: Parameters<typeof updateWishlistItem>[1],
  ) {
    markPending([productId], true);
    try {
      const response = await updateWishlistItem(productId, body);
      const next = normalizeWishlistItem(response.item);
      setItems((current) => current.map((item) => (item.productId === productId ? next : item)));
      if (body.watchPriceDrop !== undefined || body.watchRestock !== undefined) {
        await loadAlerts();
        setSummary((current) => ({
          ...current,
          watchedCount: Math.max(
            0,
            current.watchedCount +
              (next.watchPriceDrop || next.watchRestock ? 0 : 0),
          ),
        }));
        await load(page);
      }
    } catch (cause) {
      setError(cause instanceof BffError ? cause.message : 'Could not update item.');
    } finally {
      markPending([productId], false);
    }
  }

  async function ensureProductAlertsEnabled() {
    if (productAlertsOn) return true;
    try {
      const settings = await updateSettings({ productAlerts: true });
      setProductAlertsOn(settings.notifications.productAlerts);
      return true;
    } catch {
      setError('Turn on product alerts in Settings to watch items.');
      return false;
    }
  }

  async function toggleWatch(
    item: WishlistItemView,
    field: 'watchPriceDrop' | 'watchRestock',
  ) {
    const nextValue = !item[field];
    if (nextValue) {
      const ok = await ensureProductAlertsEnabled();
      if (!ok) return;
    }
    await patchItem(item.productId, { [field]: nextValue });
  }

  function toggleSelected(productId: string) {
    setSelected((current) => {
      const next = new Set(current);
      if (next.has(productId)) next.delete(productId);
      else next.add(productId);
      return next;
    });
  }

  function toggleCompare(productId: string) {
    setCompareIds((current) => {
      if (current.includes(productId)) return current.filter((id) => id !== productId);
      if (current.length >= COMPARE_MAX) return current;
      return [...current, productId];
    });
  }

  function applyFilter(next: WishlistFilter) {
    setFilter(next);
    setPage(1);
    setSelected(new Set());
  }

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const hasActiveQuery = Boolean(debouncedQ);
  const isEmpty =
    status === 'ready' &&
    filter === 'all' &&
    !hasActiveQuery &&
    total === 0 &&
    summary.inStockCount === 0 &&
    summary.outOfStockCount === 0;
  const filterEmpty =
    status === 'ready' && total === 0 && (filter !== 'all' || hasActiveQuery);
  const displayCount = Math.max(summary.inStockCount + summary.outOfStockCount, headerCount, total);
  const inStockOnPage = items.filter((item) => item.inStock).length;
  const compareItems = useMemo(
    () => compareIds.map((id) => items.find((item) => item.productId === id)).filter(Boolean) as WishlistItemView[],
    [compareIds, items],
  );

  if (status === 'loading' && items.length === 0) {
    return (
      <div className="space-y-4" aria-label="Loading wishlist">
        <div className="h-32 animate-pulse rounded-2xl bg-gradient-to-br from-stone-100 to-stone-50" />
        <div className="space-y-3">
          {[1, 2, 3].map((item) => (
            <div key={item} className="h-40 animate-pulse rounded-2xl bg-stone-100" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3 pb-20 sm:pb-5">
      {embeddedInAccount ? (
        <h1 className="sr-only">
          Wishlist
          {isEmpty
            ? ''
            : ` · ${displayCount} item${displayCount === 1 ? '' : 's'}`}
        </h1>
      ) : (
      <header className="space-y-2.5">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 text-sm text-slate-500">
          <Link
            href="/account"
            className="font-semibold text-[var(--brand-link)] hover:text-[var(--brand-blue)] hover:underline"
          >
            ← Account
          </Link>
          <span aria-hidden className="text-slate-300">
            /
          </span>
          <span className="font-semibold text-slate-800">Wishlist</span>
        </nav>

        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-[1.75rem]">
              Wishlist
            </h1>
            <p className="mt-0.5 text-sm text-slate-500">
              {isEmpty
                ? 'Private to you · ready when you are.'
                : `${displayCount} item${displayCount === 1 ? '' : 's'} · Private to you · ready when you are.`}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {!isEmpty ? (
              <>
                {summary.inStockCount > 0 ? (
                  <button
                    type="button"
                    onClick={() => void addAllInStock()}
                    className="inline-flex min-h-9 items-center rounded-lg bg-[var(--brand-accent)] px-3.5 text-sm font-bold text-white shadow-sm hover:bg-[var(--brand-accent-dark)]"
                  >
                    Move in-stock to cart
                  </button>
                ) : null}
                <button
                  type="button"
                  onClick={() => {
                    setSelectMode((value) => !value);
                    setSelected(new Set());
                  }}
                  className="inline-flex min-h-9 items-center rounded-lg border border-stone-300/70 bg-white px-3.5 text-sm font-semibold text-slate-700 shadow-sm hover:border-stone-400"
                >
                  {selectMode ? 'Cancel' : 'Select'}
                </button>
              </>
            ) : null}
            <Link
              href="/categories"
              className="inline-flex min-h-9 items-center rounded-lg bg-[var(--brand-blue)] px-3.5 text-sm font-bold text-white hover:bg-[var(--brand-blue-dark)]"
            >
              Continue shopping
            </Link>
          </div>
        </div>

        {!isEmpty ? (
          <div className="flex flex-wrap items-center gap-1.5">
            {summary.estimatedInStockValueLabel ? (
              <span className="inline-flex items-center rounded-full bg-slate-900 px-2.5 py-1 text-[11px] font-bold text-white">
                In-stock value {summary.estimatedInStockValueLabel}
              </span>
            ) : null}
            <button
              type="button"
              onClick={() => applyFilter('price_drop')}
              data-active={filter === 'price_drop'}
              className="inline-flex items-center rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-emerald-700 ring-1 ring-slate-200 data-[active=true]:bg-emerald-50 data-[active=true]:ring-emerald-200"
            >
              {summary.priceDropCount} price drop{summary.priceDropCount === 1 ? '' : 's'}
            </button>
            <button
              type="button"
              onClick={() => applyFilter('in_stock')}
              data-active={filter === 'in_stock'}
              className="inline-flex items-center rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 ring-1 ring-slate-200 data-[active=true]:bg-sky-50 data-[active=true]:ring-sky-200"
            >
              {summary.inStockCount} in stock
            </button>
            <button
              type="button"
              onClick={() => setAlertsOpen((value) => !value)}
              data-active={alertsOpen}
              className="inline-flex items-center rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[var(--brand-blue)] ring-1 ring-slate-200 data-[active=true]:bg-sky-50 data-[active=true]:ring-sky-200"
            >
              Alerts on · {summary.watchedCount ?? 0}
            </button>
            {filter !== 'all' ? (
              <button
                type="button"
                onClick={() => applyFilter('all')}
                className="text-xs font-semibold text-[var(--brand-link)] hover:underline"
              >
                Clear filter
              </button>
            ) : null}
          </div>
        ) : null}
      </header>
      )}

      {mergeRestored != null ? (
        <p
          role="status"
          className="rounded-xl bg-sky-50 px-4 py-3 text-sm font-semibold text-sky-900 ring-1 ring-sky-100"
        >
          We restored {mergeRestored} item{mergeRestored === 1 ? '' : 's'} from this browser.
          <button
            type="button"
            className="ml-3 underline"
            onClick={() => setMergeRestored(null)}
          >
            Dismiss
          </button>
        </p>
      ) : null}

      {movedToast ? (
        <p
          role="status"
          className="rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800 ring-1 ring-emerald-100"
        >
          {movedToast} ·{' '}
          <Link href={CART_HREF} className="underline">
            View cart
          </Link>
        </p>
      ) : null}

      {undoItem ? (
        <p
          role="status"
          className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white"
        >
          <span>Removed {undoItem.title}</span>
          <button type="button" onClick={() => void undoRemove()} className="underline">
            Undo
          </button>
        </p>
      ) : null}

      {error ? (
        <p role="alert" className="rounded-xl bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">
          {error}
        </p>
      ) : null}

      {alertsOpen ? (
        <AlertsPanel
          alerts={alerts}
          productAlertsOn={productAlertsOn}
          onClose={() => setAlertsOpen(false)}
          onEnableAlerts={() => void ensureProductAlertsEnabled()}
        />
      ) : null}

      {isEmpty ? (
        <WishlistEmptyState featuredProducts={featuredProducts} />
      ) : (
        <div className="min-w-0 space-y-3">
            <div className="account-hub-panel">
              <div className="account-hub-panel__header space-y-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <label className="relative min-w-[12rem] flex-1">
                    <span className="sr-only">Search wishlist</span>
                    <input
                      value={query}
                      onChange={(event) => setQuery(event.target.value)}
                      placeholder="Search title or brand"
                      className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none ring-[var(--brand-blue)] focus:ring-2"
                    />
                  </label>
                  <div className="flex rounded-lg border border-stone-200 bg-white p-0.5">
                    {(['list', 'grid'] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setLayout(mode)}
                        className={`rounded-md px-2.5 py-1.5 text-xs font-bold capitalize ${
                          layout === mode ? 'bg-slate-900 text-white' : 'text-slate-600'
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                  <label className="flex items-center gap-2 text-sm text-slate-600">
                    <span className="font-semibold">Sort</span>
                    <select
                      value={sort}
                      onChange={(event) => setSort(event.target.value as WishlistSort)}
                      className="rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-sm font-semibold text-slate-800"
                    >
                      <option value="recent">Recently added</option>
                      <option value="priority">Priority</option>
                      <option value="price_asc">Price: low to high</option>
                      <option value="price_desc">Price: high to low</option>
                      <option value="price_drop">Price drops first</option>
                    </select>
                  </label>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      { id: 'all' as const, label: 'All' },
                      { id: 'price_drop' as const, label: 'Price drops' },
                      { id: 'in_stock' as const, label: 'In stock' },
                      { id: 'out_of_stock' as const, label: 'Out of stock' },
                      { id: 'want_soon' as const, label: 'Want soon' },
                      { id: 'later' as const, label: 'Later' },
                      { id: 'gift' as const, label: 'Gift' },
                    ] as const
                  ).map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => applyFilter(option.id)}
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold transition ${
                        filter === option.id
                          ? 'bg-slate-900 text-white'
                          : 'bg-stone-50 text-slate-700 ring-1 ring-stone-200 hover:bg-white'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {embeddedInAccount && summary.estimatedInStockValueLabel ? (
                    <span className="inline-flex items-center rounded-full bg-slate-900 px-2.5 py-1 text-[11px] font-bold text-white">
                      In-stock value {summary.estimatedInStockValueLabel}
                    </span>
                  ) : null}
                  {summary.inStockCount >= 1 || inStockOnPage >= 1 ? (
                    <button
                      type="button"
                      onClick={() => void addAllInStock()}
                      className="rounded-lg bg-[var(--brand-accent)] px-3 py-1.5 text-xs font-bold text-white hover:bg-[var(--brand-accent-dark)]"
                    >
                      Move all in-stock to cart
                    </button>
                  ) : null}
                  {embeddedInAccount ? (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectMode((value) => !value);
                          setSelected(new Set());
                        }}
                        className="rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800"
                      >
                        {selectMode ? 'Cancel' : 'Select'}
                      </button>
                      <Link
                        href="/categories"
                        className="rounded-lg bg-[var(--brand-blue)] px-3 py-1.5 text-xs font-bold text-white hover:bg-[var(--brand-blue-dark)]"
                      >
                        Continue shopping
                      </Link>
                    </>
                  ) : null}
                  {compareIds.length >= 2 ? (
                    <button
                      type="button"
                      onClick={() => setCompareOpen(true)}
                      className="rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800"
                    >
                      Compare ({compareIds.length})
                    </button>
                  ) : null}
                </div>

                {selectMode ? (
                  <div className="hidden flex-wrap items-center gap-2 rounded-lg bg-stone-50 px-3 py-2 ring-1 ring-stone-200 sm:flex">
                    <span className="text-sm font-semibold text-slate-700">{selected.size} selected</span>
                    <button
                      type="button"
                      disabled={selected.size === 0}
                      onClick={() => void bulkMoveToCart()}
                      className="rounded-lg bg-[var(--brand-accent)] px-3 py-1.5 text-xs font-bold text-white disabled:opacity-40"
                    >
                      Move selected to cart
                    </button>
                    <button
                      type="button"
                      disabled={selected.size === 0}
                      onClick={() => void bulkRemove()}
                      className="rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 disabled:opacity-40"
                    >
                      Remove selected
                    </button>
                  </div>
                ) : null}
              </div>

              {filterEmpty ? (
                <div className="px-5 py-12 text-center">
                  <p className="font-semibold text-slate-900">No items match</p>
                  <button
                    type="button"
                    onClick={() => {
                      applyFilter('all');
                      setQuery('');
                    }}
                    className="mt-3 text-sm font-semibold text-[var(--brand-link)] hover:underline"
                  >
                    Clear search & filters
                  </button>
                </div>
              ) : layout === 'grid' ? (
                <ul className="grid gap-4 p-4 sm:grid-cols-2 xl:grid-cols-3">
                  {items.map((item) => (
                    <WishlistRow
                      key={item.id}
                      item={item}
                      layout="grid"
                      busy={pending.has(item.productId)}
                      selectMode={selectMode}
                      selected={selected.has(item.productId)}
                      comparing={compareIds.includes(item.productId)}
                      onToggle={() => toggleSelected(item.productId)}
                      onCompare={() => toggleCompare(item.productId)}
                      onMove={() =>
                        void moveToCart(item.productId, item.title, item.quantityDesired || 1)
                      }
                      onRemove={() => void remove(item.productId)}
                      onPatch={(body) => void patchItem(item.productId, body)}
                      onWatch={(field) => void toggleWatch(item, field)}
                    />
                  ))}
                </ul>
              ) : (
                <ul className="divide-y divide-stone-100">
                  {items.map((item) => (
                    <WishlistRow
                      key={item.id}
                      item={item}
                      layout="list"
                      busy={pending.has(item.productId)}
                      selectMode={selectMode}
                      selected={selected.has(item.productId)}
                      comparing={compareIds.includes(item.productId)}
                      onToggle={() => toggleSelected(item.productId)}
                      onCompare={() => toggleCompare(item.productId)}
                      onMove={() =>
                        void moveToCart(item.productId, item.title, item.quantityDesired || 1)
                      }
                      onRemove={() => void remove(item.productId)}
                      onPatch={(body) => void patchItem(item.productId, body)}
                      onWatch={(field) => void toggleWatch(item, field)}
                    />
                  ))}
                </ul>
              )}
            </div>

            {totalPages > 1 ? (
              <div className="flex items-center justify-center gap-3">
                <button
                  type="button"
                  disabled={page <= 1 || status === 'loading'}
                  onClick={() => void load(page - 1)}
                  className="rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm font-semibold disabled:opacity-40"
                >
                  Previous
                </button>
                <span className="text-sm text-slate-600">
                  Page {page} of {totalPages}
                </span>
                <button
                  type="button"
                  disabled={page >= totalPages || status === 'loading'}
                  onClick={() => void load(page + 1)}
                  className="rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm font-semibold disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            ) : null}

            {featuredProducts.length > 0 ? (
              <section className="space-y-3 pt-2">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-stone-500">
                    Inspired by your wishlist
                  </p>
                  <h2 className="mt-1 text-lg font-bold text-slate-950">More you might like</h2>
                </div>
                <div className="rounded-sm bg-white p-4 shadow-sm ring-1 ring-black/5 sm:p-5">
                  <ScrollCarousel ariaLabel="Inspired by your wishlist">
                    {featuredProducts
                      .filter((product) => !items.some((item) => item.productId === product.id))
                      .slice(0, 8)
                      .map((product) => (
                        <div key={product.id} className="w-48 shrink-0 sm:w-56" role="listitem">
                          <ProductCard product={product} />
                        </div>
                      ))}
                  </ScrollCarousel>
                </div>
              </section>
            ) : null}
        </div>
      )}

      {selectMode && selected.size > 0 ? (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-stone-200 bg-white/95 p-3 shadow-[0_-8px_24px_rgba(15,23,42,0.08)] backdrop-blur sm:hidden">
          <div className="mx-auto flex max-w-[1600px] items-center gap-2 px-[var(--page-gutter)]">
            <span className="text-sm font-semibold text-slate-800">{selected.size} selected</span>
            <button
              type="button"
              onClick={() => void bulkMoveToCart()}
              className="flex-1 rounded-full bg-[var(--brand-accent)] py-2.5 text-sm font-bold text-white"
            >
              Move to cart
            </button>
            <button
              type="button"
              onClick={() => void bulkRemove()}
              className="rounded-full border border-stone-200 px-4 py-2.5 text-sm font-semibold text-slate-700"
            >
              Remove
            </button>
          </div>
        </div>
      ) : null}

      {compareOpen ? (
        <CompareDrawer items={compareItems} onClose={() => setCompareOpen(false)} />
      ) : null}
    </div>
  );
}

function AlertsPanel({
  alerts,
  productAlertsOn,
  onClose,
  onEnableAlerts,
}: {
  alerts: WishlistAlertView[];
  productAlertsOn: boolean;
  onClose: () => void;
  onEnableAlerts: () => void;
}) {
  return (
    <section className="account-hub-panel">
      <div className="account-hub-panel__header flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-950">Alert inbox</h2>
          <p className="mt-1 text-sm text-stone-600">
            Mock price-drop and restock signals for watched items.
          </p>
        </div>
        <button type="button" onClick={onClose} className="text-sm font-semibold text-slate-600">
          Close
        </button>
      </div>
      <div className="account-hub-panel__body account-hub-panel__body--padded">
      {!productAlertsOn ? (
        <p className="rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-900">
          Product alerts are off in Settings.{' '}
          <button type="button" onClick={onEnableAlerts} className="font-semibold underline">
            Turn on
          </button>
        </p>
      ) : null}
      {alerts.length === 0 ? (
        <p className="mt-4 text-sm text-stone-500">No alerts yet. Watch an item to seed this feed.</p>
      ) : (
        <ul className="mt-4 divide-y divide-stone-100">
          {alerts.map((alert) => (
            <li key={alert.id} className="flex gap-3 py-3">
              {alert.imageUrl ? (
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-stone-50">
                  <MediaImage src={alert.imageUrl} alt="" fill className="object-contain p-1" />
                </div>
              ) : null}
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wide text-stone-400">
                  {alert.type.replace('_', ' ')}
                </p>
                <p className="font-semibold text-slate-900">{alert.title}</p>
                <p className="text-sm text-stone-600">{alert.message}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-3 text-xs text-stone-500">
        Prefer email?{' '}
        <Link href="/account/settings" className="font-semibold text-[var(--brand-link)] hover:underline">
          Manage product alerts
        </Link>
      </p>
      </div>
    </section>
  );
}

function CompareDrawer({
  items,
  onClose,
}: {
  items: WishlistItemView[];
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/40" role="dialog" aria-modal>
      <button type="button" className="flex-1" aria-label="Close compare" onClick={onClose} />
      <aside className="flex h-full w-full max-w-3xl flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-stone-200 px-5 py-4">
          <h2 className="text-lg font-bold text-slate-950">Compare</h2>
          <button type="button" onClick={onClose} className="text-sm font-semibold text-slate-600">
            Close
          </button>
        </div>
        <div className="grid flex-1 grid-cols-1 gap-4 overflow-auto p-5 sm:grid-cols-3">
          {items.map((item) => (
            <div key={item.productId} className="space-y-2">
              <div className="relative aspect-square overflow-hidden rounded-xl bg-stone-50">
                {item.imageUrl ? (
                  <MediaImage src={item.imageUrl} alt={item.title} fill className="object-contain p-3" />
                ) : null}
              </div>
              <p className="text-[11px] font-bold uppercase text-stone-400">{item.brand}</p>
              <Link href={itemHref(item)} className="line-clamp-2 font-bold text-[var(--brand-link)]">
                {item.title}
              </Link>
              <p className="text-lg font-bold text-slate-950">{item.priceLabel}</p>
              {item.ratingAverage ? (
                <div className="flex items-center gap-1">
                  <RatingStars value={item.ratingAverage} />
                  <span className="text-xs text-slate-500">{item.ratingCount}</span>
                </div>
              ) : null}
              {item.dealBadge ? (
                <p className="text-xs font-bold text-rose-600">{item.dealBadge}</p>
              ) : null}
              {item.getItByLabel ? (
                <p className="text-xs text-slate-600">{item.getItByLabel}</p>
              ) : null}
              <p className={`text-xs font-bold ${item.inStock ? 'text-emerald-700' : 'text-rose-600'}`}>
                {item.inStock ? 'In stock' : 'Unavailable'}
              </p>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}

function WishlistRow({
  item,
  layout,
  busy,
  selectMode,
  selected,
  comparing,
  onToggle,
  onCompare,
  onMove,
  onRemove,
  onPatch,
  onWatch,
}: {
  item: WishlistItemView;
  layout: LayoutMode;
  busy: boolean;
  selectMode: boolean;
  selected: boolean;
  comparing: boolean;
  onToggle: () => void;
  onCompare: () => void;
  onMove: () => void;
  onRemove: () => void;
  onPatch: (body: Parameters<typeof updateWishlistItem>[1]) => void;
  onWatch: (field: 'watchPriceDrop' | 'watchRestock') => void;
}) {
  const [noteDraft, setNoteDraft] = useState(item.note);
  const [similarOpen, setSimilarOpen] = useState(false);
  const [similar, setSimilar] = useState<PlpProductCardView[] | null>(null);
  const [similarLoading, setSimilarLoading] = useState(false);
  const savings = savingsSinceSaved(item);
  const hasRating =
    typeof item.ratingAverage === 'number' &&
    Number.isFinite(item.ratingAverage) &&
    item.ratingAverage > 0;
  const hasDeal = Boolean(item.discountLabel || item.dealBadge);
  const change =
    item.priceChange === 'DECREASED'
      ? 'Price dropped'
      : item.priceChange === 'INCREASED'
        ? 'Price increased'
        : null;

  useEffect(() => {
    setNoteDraft(item.note);
  }, [item.note]);

  async function loadSimilar() {
    if (similar || similarLoading) {
      setSimilarOpen((value) => !value);
      return;
    }
    setSimilarOpen(true);
    setSimilarLoading(true);
    try {
      const page = await fetchProductPage(item.slug);
      setSimilar((page.similarProducts ?? []).slice(0, 4));
    } catch {
      setSimilar([]);
    } finally {
      setSimilarLoading(false);
    }
  }

  const media = (
    <Link
      href={itemHref(item)}
      className={
        layout === 'grid'
          ? 'relative aspect-square overflow-hidden rounded-xl bg-stone-50 ring-1 ring-stone-100'
          : 'relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-stone-50 ring-1 ring-stone-100'
      }
    >
      {item.badge ? (
        <span className="absolute left-0 top-1.5 z-10 rounded-r-sm bg-amber-500 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white">
          {item.badge}
        </span>
      ) : null}
      {item.imageUrl ? (
        <MediaImage src={item.imageUrl} alt={item.title} fill className="object-contain p-2" />
      ) : null}
    </Link>
  );

  const body = (
    <div className="min-w-0">
      <p className="text-[10px] font-bold uppercase tracking-wide text-stone-400">{item.brand}</p>
      <Link
        href={itemHref(item)}
        className="mt-0.5 line-clamp-2 text-sm font-bold leading-snug text-[var(--brand-link)] hover:underline"
      >
        {item.title}
      </Link>

      {hasRating ? (
        <div className="mt-1 flex flex-wrap items-center gap-1">
          <RatingStars value={item.ratingAverage!} />
          {item.ratingCount > 0 ? (
            <span className="text-xs font-semibold text-[var(--brand-link)]">
              {item.ratingCount.toLocaleString('en-IN')}
            </span>
          ) : null}
        </div>
      ) : null}

      {hasDeal ? (
        <div className="mt-1 flex flex-wrap items-center gap-1.5">
          {item.discountLabel ? (
            <span className="rounded-sm bg-rose-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
              {item.discountLabel}
            </span>
          ) : null}
          {item.dealBadge ? (
            <span className="text-[11px] font-bold text-rose-600">{item.dealBadge}</span>
          ) : null}
        </div>
      ) : null}

      <div className="mt-1 flex flex-wrap items-baseline gap-2">
        <span className="text-base font-bold text-slate-950">{item.priceLabel}</span>
        {item.mrpLabel ? (
          <span className="text-xs text-slate-500">
            M.R.P.: <s>{item.mrpLabel}</s>
          </span>
        ) : null}
        {item.previousPriceLabel && !item.mrpLabel ? (
          <span className="text-sm text-slate-400 line-through">{item.previousPriceLabel}</span>
        ) : null}
        {change ? (
          <span
            className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
              item.priceChange === 'DECREASED'
                ? 'bg-emerald-50 text-emerald-700'
                : 'bg-amber-50 text-amber-800'
            }`}
          >
            {change}
          </span>
        ) : null}
      </div>

      {savings ? (
        <p className="mt-0.5 text-xs font-bold text-emerald-700">You save {savings} since added</p>
      ) : null}

      <p className={`mt-1 text-xs font-bold ${item.inStock ? 'text-emerald-700' : 'text-rose-600'}`}>
        {item.inStock ? 'In stock' : 'Currently unavailable'}
        {item.getItByLabel ? <span className="font-semibold text-slate-700"> · {item.getItByLabel}</span> : null}
      </p>
      {item.shippingLabel ? (
        <p className="mt-0.5 text-xs font-semibold text-slate-800">{item.shippingLabel}</p>
      ) : null}

      {/* Primary commerce CTA — always visible above secondary controls */}
      <div className="mt-2.5 flex flex-wrap items-center gap-2 sm:hidden">
        <button
          type="button"
          disabled={busy || !item.inStock}
          onClick={onMove}
          className="inline-flex min-h-9 flex-1 items-center justify-center rounded-lg bg-[var(--brand-accent)] px-3 text-sm font-bold text-white transition hover:bg-[var(--brand-accent-dark)] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {busy ? 'Moving…' : item.inStock ? 'Move to cart' : 'Out of stock'}
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={onRemove}
          className="inline-flex min-h-9 items-center rounded-lg border border-stone-200 bg-white px-3 text-sm font-semibold text-slate-700"
        >
          Remove
        </button>
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-2">
        <label className="flex items-center gap-1.5 text-xs text-slate-600">
          <span className="font-semibold">Priority</span>
          <select
            value={item.priority}
            disabled={busy}
            onChange={(event) =>
              onPatch({ priority: event.target.value as WishlistPriority })
            }
            className="rounded-md border border-stone-200 bg-white px-2 py-1 text-xs font-semibold"
          >
            <option value="want_soon">Want soon</option>
            <option value="later">Later</option>
            <option value="gift">Gift</option>
          </select>
        </label>
        <label className="flex items-center gap-1.5 text-xs text-slate-600">
          <span className="font-semibold">Qty</span>
          <input
            type="number"
            min={1}
            max={99}
            value={item.quantityDesired}
            disabled={busy}
            onChange={(event) => {
              const value = Number(event.target.value);
              if (!Number.isFinite(value) || value < 1) return;
              onPatch({ quantityDesired: Math.min(99, Math.round(value)) });
            }}
            className="w-14 rounded-md border border-stone-200 px-2 py-1 text-xs font-semibold"
          />
        </label>
        <span className="rounded-full bg-stone-100 px-2 py-0.5 text-[11px] font-bold text-stone-600">
          {priorityLabel(item.priority)}
        </span>
      </div>

      <label className="mt-3 block">
        <span className="sr-only">Private note</span>
        <input
          value={noteDraft}
          maxLength={NOTE_MAX}
          disabled={busy}
          placeholder="Private note…"
          onChange={(event) => setNoteDraft(event.target.value.slice(0, NOTE_MAX))}
          onBlur={() => {
            if (noteDraft !== item.note) onPatch({ note: noteDraft });
          }}
          className="w-full rounded-lg border border-dashed border-stone-200 bg-stone-50/80 px-2.5 py-1.5 text-xs text-slate-700 outline-none focus:border-stone-300 focus:bg-white"
        />
      </label>

      <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold text-slate-600">
        <label className="inline-flex items-center gap-1.5">
          <input
            type="checkbox"
            checked={item.watchPriceDrop}
            disabled={busy}
            onChange={() => onWatch('watchPriceDrop')}
          />
          Price alert
        </label>
        <label className="inline-flex items-center gap-1.5">
          <input
            type="checkbox"
            checked={item.watchRestock}
            disabled={busy}
            onChange={() => onWatch('watchRestock')}
          />
          Restock alert
        </label>
        <label className="inline-flex items-center gap-1.5">
          <input type="checkbox" checked={comparing} onChange={onCompare} />
          Compare
        </label>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => void loadSimilar()}
          className="inline-flex min-h-9 items-center rounded-full border border-stone-200 bg-white px-3 text-xs font-semibold text-slate-700"
        >
          {similarOpen ? 'Hide similar products' : 'View similar product'}
        </button>
        <Link
          href={itemHref(item)}
          className="inline-flex min-h-9 items-center rounded-full border border-stone-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:border-[var(--brand-blue)] hover:text-[var(--brand-blue)]"
        >
          View product
        </Link>
      </div>

      {similarOpen ? (
        <div className="mt-4 rounded-xl bg-stone-50 p-3 ring-1 ring-stone-100">
          {similarLoading ? (
            <p className="text-xs font-semibold text-stone-500">Loading similar…</p>
          ) : similar && similar.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {similar.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <p className="text-xs font-semibold text-stone-500">No similar items right now.</p>
          )}
        </div>
      ) : null}
    </div>
  );

  const actionColumn = (
    <div className="flex w-full flex-col gap-1.5 sm:w-36 sm:items-stretch">
      <p className="hidden text-right text-[10px] text-stone-400 sm:block">
        Added{' '}
        {new Date(item.addedAt).toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'short',
        })}
      </p>
      <button
        type="button"
        disabled={busy || !item.inStock}
        onClick={onMove}
        className="hidden min-h-9 items-center justify-center rounded-lg bg-[var(--brand-accent)] px-3 text-sm font-bold text-white transition hover:bg-[var(--brand-accent-dark)] disabled:cursor-not-allowed disabled:opacity-50 sm:inline-flex"
      >
        {busy ? 'Moving…' : item.inStock ? 'Move to cart' : 'Out of stock'}
      </button>
      <button
        type="button"
        disabled={busy}
        onClick={onRemove}
        className="hidden min-h-9 items-center justify-center rounded-lg border border-stone-200 bg-white px-3 text-sm font-semibold text-slate-700 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 disabled:opacity-60 sm:inline-flex"
      >
        Remove
      </button>
      {item.quantityDesired > 1 ? (
        <p className="hidden text-center text-[11px] font-semibold text-stone-500 sm:block">
          Qty {item.quantityDesired}
        </p>
      ) : null}
    </div>
  );

  if (layout === 'grid') {
    return (
      <li className="flex flex-col gap-3 rounded-xl p-3 ring-1 ring-stone-100">
        {selectMode ? (
          <label className="flex items-center gap-2 text-xs font-semibold text-slate-600">
            <input type="checkbox" checked={selected} onChange={onToggle} />
            Select
          </label>
        ) : null}
        {media}
        {body}
        <div className="mt-auto flex flex-col gap-2">
          <button
            type="button"
            disabled={busy || !item.inStock}
            onClick={onMove}
            className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[var(--brand-accent)] px-4 text-sm font-bold text-white hover:bg-[var(--brand-accent-dark)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {busy ? 'Moving…' : item.inStock ? 'Move to cart' : 'Out of stock'}
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={onRemove}
            className="inline-flex min-h-10 w-full items-center justify-center rounded-full border border-stone-200 bg-white px-4 text-sm font-semibold text-slate-700"
          >
            Remove
          </button>
        </div>
      </li>
    );
  }

  return (
    <li className="grid gap-3 p-3.5 sm:grid-cols-[auto_6rem_minmax(0,1fr)_9.5rem] sm:items-start sm:p-4">
      {selectMode ? (
        <label className="flex items-center pt-1">
          <input
            type="checkbox"
            checked={selected}
            onChange={onToggle}
            className="h-4 w-4 rounded border-stone-300"
            aria-label={`Select ${item.title}`}
          />
        </label>
      ) : (
        <span className="hidden sm:block" aria-hidden />
      )}
      {media}
      {body}
      {actionColumn}
    </li>
  );
}

function WishlistEmptyState({ featuredProducts }: { featuredProducts: PlpProductCardView[] }) {
  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-[linear-gradient(135deg,#f7f5f1_0%,#ffffff_45%,#eef6f3_100%)] p-6 ring-1 ring-stone-200/80 sm:p-8">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-stone-500">
          Wishlist is empty
        </p>
        <h2 className="mt-2 max-w-xl font-serif text-3xl font-semibold tracking-tight text-slate-950">
          Start adding finds for your home
        </h2>
        <p className="mt-2 max-w-lg text-sm leading-6 text-slate-600">
          Tap the heart on any product to keep it here. Come back when you are ready to compare,
          catch a price drop, and move items to cart.
        </p>
        <div className="mt-5">
          <Link
            href="/categories"
            className="inline-flex min-h-11 items-center rounded-full bg-[var(--brand-blue)] px-5 text-sm font-bold text-white hover:bg-[var(--brand-blue-dark)]"
          >
            Explore categories
          </Link>
        </div>
      </section>

      {featuredProducts.length > 0 ? (
        <section className="space-y-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--brand-blue)]">
              Inspired picks
            </p>
            <h2 className="mt-1 text-lg font-bold text-slate-950">Add something to your list</h2>
          </div>
          <div className="rounded-sm bg-white p-4 shadow-sm ring-1 ring-black/5 sm:p-5">
            <ScrollCarousel ariaLabel="Popular furniture picks">
              {featuredProducts.map((product) => (
                <div key={product.id} className="w-48 shrink-0 sm:w-56" role="listitem">
                  <ProductCard product={product} />
                </div>
              ))}
            </ScrollCarousel>
          </div>
        </section>
      ) : null}
    </div>
  );
}
