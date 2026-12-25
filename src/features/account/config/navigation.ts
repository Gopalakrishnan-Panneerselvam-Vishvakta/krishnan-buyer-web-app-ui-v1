import {
  accountViewHref,
  CART_HREF,
  WISHLIST_HREF,
  type AccountHubView,
} from '@/features/account/config/accountViews';

export type AccountNavItem = {
  href: string;
  label: string;
  description?: string;
};

export type AccountSideNavIcon =
  | 'home'
  | 'orders'
  | 'cancelled-orders'
  | 'returns'
  | 'wishlist'
  | 'cart'
  | 'profile'
  | 'addresses'
  | 'notifications'
  | 'security'
  | 'help';

export type AccountSideNavItem = {
  view: AccountHubView;
  href: string;
  label: string;
  icon: AccountSideNavIcon;
  badgeKey?: 'orders' | 'cancelledOrders' | 'wishlist' | 'returns' | 'addresses' | 'cart';
};

export type AccountSideNavGroup = {
  id: string;
  label: string;
  items: AccountSideNavItem[];
};

export const ACCOUNT_SIDE_NAV_GROUPS: AccountSideNavGroup[] = [
  {
    id: 'account',
    label: 'Account',
    items: [
      {
        view: 'dashboard',
        href: accountViewHref('dashboard'),
        label: 'Home',
        icon: 'home',
      },
      {
        view: 'orders',
        href: accountViewHref('orders'),
        label: 'Orders',
        icon: 'orders',
        badgeKey: 'orders',
      },
    ],
  },
  {
    id: 'my-items',
    label: 'My items',
    items: [
      {
        view: 'wishlist',
        href: WISHLIST_HREF,
        label: 'Wishlist',
        icon: 'wishlist',
        badgeKey: 'wishlist',
      },
      {
        view: 'cart',
        href: CART_HREF,
        label: 'Cart',
        icon: 'cart',
        badgeKey: 'cart',
      },
    ],
  },
  {
    id: 'settings',
    label: 'Settings',
    items: [
      {
        view: 'profile',
        href: accountViewHref('profile'),
        label: 'Personal info',
        icon: 'profile',
      },
      {
        view: 'addresses',
        href: accountViewHref('addresses'),
        label: 'Addresses',
        icon: 'addresses',
        badgeKey: 'addresses',
      },
      {
        view: 'settings',
        href: accountViewHref('settings'),
        label: 'Notifications',
        icon: 'notifications',
      },
      {
        view: 'security',
        href: accountViewHref('security'),
        label: 'Password & security',
        icon: 'security',
      },
      {
        view: 'help',
        href: accountViewHref('help'),
        label: 'Help',
        icon: 'help',
      },
    ],
  },
];

/** Flat list for quick actions / legacy lookups */
export const ACCOUNT_SIDE_NAV: AccountSideNavItem[] = ACCOUNT_SIDE_NAV_GROUPS.flatMap(
  (group) => group.items,
);

export const PREFERENCE_LINKS: AccountNavItem[] = [
  {
    href: accountViewHref('profile'),
    label: 'Personal info',
    description: 'Name, email, and phone',
  },
  {
    href: accountViewHref('addresses'),
    label: 'Addresses',
    description: 'Delivery addresses and defaults',
  },
  {
    href: accountViewHref('settings'),
    label: 'Notifications',
    description: 'Email and preference settings',
  },
  {
    href: accountViewHref('security'),
    label: 'Password & security',
    description: 'Password reset and active sessions',
  },
];

export const SUPPORT_LINKS: AccountNavItem[] = [
  { href: '/help', label: 'Help center', description: 'FAQs and support topics' },
  { href: '/contact', label: 'Contact Eythal', description: 'Reach the Eythal team' },
  { href: '/help?policy=returns-policy', label: 'Returns policy', description: 'How returns work' },
  { href: '/help?policy=shipping-policy', label: 'Shipping policy', description: 'Delivery timelines and fees' },
];

export const HOME_PICKS: AccountNavItem[] = [
  { href: '/deals', label: "Today's deals", description: 'Limited-time savings' },
  { href: '/categories', label: 'Shop by department', description: 'Browse every category' },
  { href: '/', label: 'Gift guide', description: 'Curated picks for every home' },
];
