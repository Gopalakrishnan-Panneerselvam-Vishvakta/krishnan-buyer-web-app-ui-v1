import { CORRELATION_HEADER, createCorrelationId } from '../correlation';
import { getCsrfToken } from '../csrf';
import { mapBffError } from '../errors';
import type {
  AddressMutationResponse,
  AddressesResponse,
  CreateAddressRequest,
  CreateWishlistListRequest,
  FetchWishlistQuery,
  MoveWishlistToCartResponse,
  ProfileResponse,
  RenameWishlistListRequest,
  RequestEmailChangeOtpRequest,
  RequestEmailChangeOtpResponse,
  SettingsResponse,
  SharedWishlistResponse,
  UpdateAddressRequest,
  UpdateProfileRequest,
  UpdateSettingsRequest,
  UpdateWishlistItemRequest,
  VerifyEmailChangeOtpRequest,
  WishlistAlertsResponse,
  WishlistListMutationResponse,
  WishlistListsResponse,
  WishlistMutationResponse,
  WishlistResponse,
  WishlistShareResponse,
} from './types';

async function request<T>(
  path: string,
  options: { method?: string; body?: unknown } = {},
): Promise<T> {
  const csrfToken = getCsrfToken();
  const response = await fetch(`/bff/v1/customer${path}`, {
    method: options.method ?? 'GET',
    credentials: 'include',
    headers: {
      Accept: 'application/json',
      ...(options.body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      [CORRELATION_HEADER]: createCorrelationId(),
      ...(csrfToken ? { 'X-CSRF-Token': csrfToken } : {}),
    },
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
  });

  if (response.status === 204) return undefined as T;
  if (!response.ok) {
    let error: { error?: { code?: string; message?: string } } | null = null;
    try {
      error = await response.json();
    } catch {
      error = null;
    }
    throw mapBffError(response.status, error?.error?.code, error?.error?.message);
  }
  return (await response.json()) as T;
}

export function fetchWishlist(query: FetchWishlistQuery = {}): Promise<WishlistResponse> {
  const params = new URLSearchParams({
    page: String(query.page ?? 1),
    pageSize: String(query.pageSize ?? 12),
    filter: query.filter ?? 'all',
    sort: query.sort ?? 'recent',
  });
  if (query.q?.trim()) params.set('q', query.q.trim());
  if (query.listId) params.set('listId', query.listId);
  return request(`/wishlist?${params.toString()}`);
}

export function addWishlistItem(productId: string): Promise<WishlistMutationResponse> {
  return request(`/wishlist/${encodeURIComponent(productId)}`, { method: 'PUT' });
}

export function updateWishlistItem(
  productId: string,
  body: UpdateWishlistItemRequest,
): Promise<WishlistMutationResponse> {
  return request(`/wishlist/${encodeURIComponent(productId)}`, { method: 'PATCH', body });
}

export function removeWishlistItem(productId: string): Promise<void> {
  return request(`/wishlist/${encodeURIComponent(productId)}`, { method: 'DELETE' });
}

export function moveWishlistItemToCart(
  productId: string,
  quantity?: number,
): Promise<MoveWishlistToCartResponse> {
  const params = new URLSearchParams();
  if (quantity != null && quantity > 0) params.set('quantity', String(quantity));
  const qs = params.toString();
  return request(
    `/wishlist/${encodeURIComponent(productId)}/move-to-cart${qs ? `?${qs}` : ''}`,
    { method: 'POST' },
  );
}

export function fetchWishlistAlerts(): Promise<WishlistAlertsResponse> {
  return request('/wishlist/alerts');
}

export function fetchWishlistLists(): Promise<WishlistListsResponse> {
  return request('/wishlist/lists');
}

export function createWishlistList(
  body: CreateWishlistListRequest,
): Promise<WishlistListMutationResponse> {
  return request('/wishlist/lists', { method: 'POST', body });
}

export function renameWishlistList(
  listId: string,
  body: RenameWishlistListRequest,
): Promise<WishlistListMutationResponse> {
  return request(`/wishlist/lists/${encodeURIComponent(listId)}`, { method: 'PATCH', body });
}

export function deleteWishlistList(listId: string): Promise<void> {
  return request(`/wishlist/lists/${encodeURIComponent(listId)}`, { method: 'DELETE' });
}

export function shareWishlistList(listId: string): Promise<WishlistShareResponse> {
  return request(`/wishlist/lists/${encodeURIComponent(listId)}/share`, { method: 'POST' });
}

export function unshareWishlistList(listId: string): Promise<void> {
  return request(`/wishlist/lists/${encodeURIComponent(listId)}/share`, { method: 'DELETE' });
}

export function fetchSharedWishlist(token: string): Promise<SharedWishlistResponse> {
  return request(`/wishlist/shared/${encodeURIComponent(token)}`);
}

export function fetchProfile(): Promise<ProfileResponse> {
  return request('/profile');
}

export function updateProfile(body: UpdateProfileRequest): Promise<ProfileResponse> {
  return request('/profile', { method: 'PATCH', body });
}

export function requestEmailChangeOtp(
  body: RequestEmailChangeOtpRequest,
): Promise<RequestEmailChangeOtpResponse> {
  return request('/profile/email/request-otp', { method: 'POST', body });
}

export function verifyEmailChangeOtp(
  body: VerifyEmailChangeOtpRequest,
): Promise<ProfileResponse> {
  return request('/profile/email/verify-otp', { method: 'POST', body });
}

export function fetchSettings(): Promise<SettingsResponse> {
  return request('/settings');
}

export function updateSettings(body: UpdateSettingsRequest): Promise<SettingsResponse> {
  return request('/settings', { method: 'PATCH', body });
}

export function fetchAddresses(): Promise<AddressesResponse> {
  return request('/addresses');
}

export function createAddress(body: CreateAddressRequest): Promise<AddressMutationResponse> {
  return request('/addresses', { method: 'POST', body });
}

export function updateAddress(
  addressId: string,
  body: UpdateAddressRequest,
): Promise<AddressMutationResponse> {
  return request(`/addresses/${encodeURIComponent(addressId)}`, { method: 'PATCH', body });
}

export function deleteAddress(addressId: string): Promise<void> {
  return request(`/addresses/${encodeURIComponent(addressId)}`, { method: 'DELETE' });
}

export function recordRecentlyViewedProduct(productId: string, slug: string): Promise<void> {
  return request('/recently-viewed', {
    method: 'POST',
    body: { productId, slug },
  });
}
