export const ACCOUNT_VIEWS = [
  'dashboard',
  'orders',
  'cancelled-orders',
  'returns',
  'buy-again',
  'profile',
  'addresses',
  'settings',
  'security',
  'help',
] as const;

export type AccountView = (typeof ACCOUNT_VIEWS)[number];

/** Wishlist / cart embedded in the account hub (same page as Home). */
export const EMBEDDED_COMMERCE_VIEWS = ['wishlist', 'cart'] as const;
export type EmbeddedCommerceView = (typeof EMBEDDED_COMMERCE_VIEWS)[number];

/** Every section the account hub can show without leaving `/account`. */
export type AccountHubView = AccountView | EmbeddedCommerceView;

/** Settings group views that share one scrollable preferences page. */
export const ACCOUNT_PREFERENCES_VIEWS = [
  'profile',
  'addresses',
  'settings',
  'security',
  'help',
] as const;

export type AccountPreferencesView = (typeof ACCOUNT_PREFERENCES_VIEWS)[number];

export function isAccountPreferencesView(view: AccountHubView): view is AccountPreferencesView {
  return (ACCOUNT_PREFERENCES_VIEWS as readonly string[]).includes(view);
}

export function isEmbeddedCommerceView(view: AccountHubView): view is EmbeddedCommerceView {
  return (EMBEDDED_COMMERCE_VIEWS as readonly string[]).includes(view);
}

/** Segments inside the consolidated All orders hub. */
export const ORDERS_SEGMENTS = [
  'all',
  'pending',
  'open',
  'in-transit',
  'delivered',
  'awaiting-cancellation',
  'cancelled',
  'returns',
] as const;

export type OrdersSegment = (typeof ORDERS_SEGMENTS)[number];

export const ACCOUNT_VIEW_TITLES: Record<AccountHubView, string> = {
  dashboard: 'Home',
  orders: 'Your orders',
  'cancelled-orders': 'Cancelled orders',
  returns: 'Returns',
  'buy-again': 'Buy again',
  profile: 'Personal info',
  addresses: 'Addresses',
  settings: 'Notifications',
  security: 'Password & security',
  help: 'Help',
  wishlist: 'Wishlist',
  cart: 'Cart',
};

/** Legacy deep-links that now live under All orders. */
const LEGACY_ORDERS_VIEWS = new Set(['cancelled-orders', 'returns', 'buy-again']);

export function parseAccountView(value: string | string[] | undefined): AccountHubView {
  const raw = Array.isArray(value) ? value[0] : value;
  if (raw === 'wishlist' || raw === 'cart') return raw;
  // Cancelled / returns / buy-again land on the All orders hub.
  if (raw && LEGACY_ORDERS_VIEWS.has(raw)) {
    return 'orders';
  }
  if (raw && (ACCOUNT_VIEWS as readonly string[]).includes(raw)) {
    return raw as AccountView;
  }
  return 'dashboard';
}

export function parseOrdersSegment(
  segment: string | string[] | undefined,
  view?: string | string[] | undefined,
): OrdersSegment {
  const rawView = Array.isArray(view) ? view[0] : view;
  if (rawView === 'cancelled-orders') return 'cancelled';
  if (rawView === 'returns') return 'returns';
  // Buy again is home rail only — not an orders dropdown option.
  if (rawView === 'buy-again') return 'all';

  const raw = Array.isArray(segment) ? segment[0] : segment;
  if (raw === 'buy-again') return 'all';
  if (raw && (ORDERS_SEGMENTS as readonly string[]).includes(raw)) {
    return raw as OrdersSegment;
  }
  return 'all';
}

export function accountViewHref(view: AccountHubView): string {
  return view === 'dashboard' ? '/account' : `/account?view=${view}`;
}

export function accountOrdersHref(segment: OrdersSegment = 'all'): string {
  if (segment === 'all') return accountViewHref('orders');
  return `/account?view=orders&segment=${segment}`;
}

/** Wishlist hub deep-link (embedded in /account). */
export const WISHLIST_HREF = accountViewHref('wishlist');

/** Cart hub deep-link (embedded in /account). */
export const CART_HREF = accountViewHref('cart');
