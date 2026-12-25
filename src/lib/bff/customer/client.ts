import 'server-only';

import { BFF_API_PREFIX } from '../contract';
import { bffFetch } from '../http';
import { normalizeWishlistItem } from '@/features/wishlist/wishlist-helpers';
import type {
  AddressesResponse,
  FetchWishlistQuery,
  ProfileResponse,
  SettingsResponse,
  SharedWishlistResponse,
  WishlistResponse,
} from './types';

export async function getWishlist(query: FetchWishlistQuery = {}): Promise<WishlistResponse> {
  const params = new URLSearchParams({
    page: String(query.page ?? 1),
    pageSize: String(query.pageSize ?? 12),
    filter: query.filter ?? 'all',
    sort: query.sort ?? 'recent',
  });
  if (query.q?.trim()) params.set('q', query.q.trim());
  if (query.listId) params.set('listId', query.listId);
  const response = await bffFetch<WishlistResponse>(
    `${BFF_API_PREFIX}/customer/wishlist?${params.toString()}`,
  );
  return { ...response, items: response.items.map(normalizeWishlistItem) };
}

export async function getSharedWishlist(token: string): Promise<SharedWishlistResponse> {
  return bffFetch<SharedWishlistResponse>(
    `${BFF_API_PREFIX}/customer/wishlist/shared/${encodeURIComponent(token)}`,
  );
}

export async function getProfile(): Promise<ProfileResponse> {
  return bffFetch<ProfileResponse>(`${BFF_API_PREFIX}/customer/profile`);
}

export async function getSettings(): Promise<SettingsResponse> {
  return bffFetch<SettingsResponse>(`${BFF_API_PREFIX}/customer/settings`);
}

export async function getAddresses(): Promise<AddressesResponse> {
  return bffFetch<AddressesResponse>(`${BFF_API_PREFIX}/customer/addresses`);
}
