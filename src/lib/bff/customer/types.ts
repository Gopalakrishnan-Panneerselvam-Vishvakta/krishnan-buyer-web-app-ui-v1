export type PriceChangeState = 'UNCHANGED' | 'INCREASED' | 'DECREASED' | 'UNKNOWN';

export type WishlistSort = 'recent' | 'price_asc' | 'price_desc' | 'price_drop' | 'priority';
export type WishlistFilter =
  | 'all'
  | 'price_drop'
  | 'in_stock'
  | 'out_of_stock'
  | 'want_soon'
  | 'later'
  | 'gift';

export type WishlistPriority = 'want_soon' | 'later' | 'gift';

export type WishlistItemView = {
  id: string;
  productId: string;
  slug: string;
  title: string;
  brand: string;
  imageUrl: string;
  priceLabel: string;
  previousPriceLabel: string | null;
  priceChange: PriceChangeState;
  inStock: boolean;
  addedAt: string;
  ratingAverage: number | null;
  ratingCount: number;
  href: string;
  mrpLabel: string;
  discountLabel: string;
  dealBadge: string;
  badge: string;
  getItByLabel: string;
  shippingLabel: string;
  priority: WishlistPriority;
  note: string;
  quantityDesired: number;
  watchPriceDrop: boolean;
  watchRestock: boolean;
  listId: string;
};

export type WishlistSummaryView = {
  priceDropCount: number;
  inStockCount: number;
  outOfStockCount: number;
  watchedCount: number;
  estimatedInStockValueLabel: string;
};

export type WishlistResponse = {
  items: WishlistItemView[];
  total: number;
  page: number;
  pageSize: number;
  summary: WishlistSummaryView;
};

export type WishlistMutationResponse = {
  item: WishlistItemView;
};

export type MoveWishlistToCartResponse = {
  removedItem: WishlistItemView | null;
  removed: boolean;
};

export type UpdateWishlistItemRequest = {
  priority?: WishlistPriority;
  note?: string;
  quantityDesired?: number;
  watchPriceDrop?: boolean;
  watchRestock?: boolean;
  listId?: string;
};

export type WishlistAlertType = 'PRICE_DROP' | 'RESTOCK' | 'WATCHING';

export type WishlistAlertView = {
  id: string;
  type: WishlistAlertType;
  productId: string;
  title: string;
  imageUrl?: string;
  href?: string;
  message: string;
  priceLabel?: string;
  previousPriceLabel?: string | null;
  createdAt?: string;
};

export type WishlistAlertsResponse = {
  items: WishlistAlertView[];
};

export type WishlistListView = {
  id: string;
  name: string;
  isDefault: boolean;
  itemCount: number;
  shareToken?: string | null;
  sharePath?: string | null;
  createdAt?: string;
  updatedAt?: string;
};

export type WishlistListsResponse = {
  items: WishlistListView[];
};

export type WishlistListMutationResponse = {
  list: WishlistListView;
};

export type CreateWishlistListRequest = {
  name: string;
};

export type RenameWishlistListRequest = {
  name: string;
};

export type WishlistShareResponse = {
  shareToken: string;
  sharePath: string;
};

export type SharedWishlistResponse = {
  listName: string;
  items: WishlistItemView[];
};

export type FetchWishlistQuery = {
  page?: number;
  pageSize?: number;
  filter?: WishlistFilter;
  sort?: WishlistSort;
  q?: string;
  listId?: string;
};

export type ProfileView = {
  id: string;
  displayName: string;
  email: string;
  phone: string | null;
  avatarUrl: string | null;
  emailVerified: boolean;
  phoneVerified: boolean;
};

export type ProfileResponse = {
  profile: ProfileView;
};

export type UpdateProfileRequest = {
  displayName?: string;
  phone?: string | null;
  avatarUrl?: string | null;
};

export type RequestEmailChangeOtpRequest = {
  email: string;
};

export type RequestEmailChangeOtpResponse = {
  sent: boolean;
  email: string;
  expiresAt: string;
  otpHint?: string | null;
};

export type VerifyEmailChangeOtpRequest = {
  email: string;
  otp: string;
};

export type SettingsResponse = {
  notifications: {
    orderUpdates: boolean;
    promotions: boolean;
    productAlerts: boolean;
  };
  privacy: {
    shareData: boolean;
  };
  passwordResetPath: string;
  sessions: Array<{
    id: string;
    deviceLabel: string;
    lastActiveAt: string;
    current: boolean;
  }>;
};

export type UpdateSettingsRequest = {
  orderUpdates?: boolean;
  promotions?: boolean;
  productAlerts?: boolean;
  shareData?: boolean;
};

export type AddressView = {
  id: string;
  fullName: string;
  phone: string;
  line1: string;
  line2: string | null;
  city: string;
  state: string;
  postalCode: string;
  countryCode: string;
  tag: string;
  nickname?: string | null;
  instructions?: string | null;
  isDefault: boolean;
  summaryLine: string;
  lastUsedAt?: string | null;
  usedInOrderCount?: number | null;
  serviceable?: boolean | null;
  serviceabilityLabel?: string | null;
};

export type AddressesResponse = {
  items: AddressView[];
};

export type AddressMutationResponse = {
  item: AddressView;
};

export type CreateAddressRequest = {
  fullName: string;
  phone: string;
  line1: string;
  line2?: string | null;
  city: string;
  state: string;
  postalCode: string;
  countryCode: string;
  tag: string;
  nickname?: string | null;
  instructions?: string | null;
  isDefault: boolean;
};

export type UpdateAddressRequest = Partial<CreateAddressRequest>;

export function getDefaultAddress(addresses: AddressView[]): AddressView | null {
  return addresses.find((address) => address.isDefault) ?? addresses[0] ?? null;
}
