import { MediaImage } from '@/components/media/MediaImage';
import Link from 'next/link';
import type { ReactNode } from 'react';
import {
  buildAccountGreeting,
  buildAccountStatus,
} from '@/features/account/buildAccountStatus';
import { AccountHubScrollReset } from '@/features/account/components/AccountHubScrollReset';
import { AccountMainChrome } from '@/features/account/components/AccountMainChrome';
import { AccountSideNav } from '@/features/account/components/AccountSideNav';
import { AccountStatusDeck } from '@/features/account/components/AccountStatusDeck';
import { AccountViewPanel } from '@/features/account/components/AccountViewPanel';
import {
  accountViewHref,
  isAccountPreferencesView,
  WISHLIST_HREF,
  type AccountHubView,
  type AccountView,
  type OrdersSegment,
} from '@/features/account/config/accountViews';
import {
  HOME_PICKS,
  PREFERENCE_LINKS,
  SUPPORT_LINKS,
  type AccountNavItem,
} from '@/features/account/config/navigation';
import type {
  CartCategoryDestination,
  CartDealDestination,
} from '@/features/cart/CartDealEnergySections';
import { CartPageContent } from '@/features/cart/CartPageContent';
import { WishlistPageContent } from '@/features/wishlist/WishlistPageContent';
import type { PlpProductCardView } from '@/lib/bff/catalogue/types';
import {
  type AddressView,
  type WishlistItemView,
} from '@/lib/bff/customer/types';
import {
  countCancelledOrders,
  formatOrderDate,
  getActiveOrder,
  getBuyAgainItems,
  getDeliveryMessage,
  getRecentOrders,
  isAwaitingCancellationOrder,
  primaryItemImage,
  primaryItemTitle,
  type BuyAgainItem,
  type OrderView,
} from '@/lib/bff/orders/types';
import {
  countOpenReturns,
  getOpenReturns,
  type ReturnView,
} from '@/lib/bff/returns/types';

export type AccountCommerceEmbed = {
  wishlistFeatured?: PlpProductCardView[];
  cartFeatured?: PlpProductCardView[];
  cartDeals?: CartDealDestination[];
  cartCategories?: CartCategoryDestination[];
};

type AccountDashboardProps = {
  view: AccountHubView;
  displayName: string;
  orders: OrderView[];
  wishlist: WishlistItemView[];
  addresses: AddressView[];
  returns: ReturnView[];
  authenticationLevel?: string;
  sessionExpiresAt?: string;
  ordersSegment?: OrdersSegment;
  /** Merchandising for embedded wishlist/cart panels. */
  commerceEmbed?: AccountCommerceEmbed;
};

export function AccountDashboard({
  view,
  displayName,
  orders,
  wishlist,
  addresses,
  returns,
  authenticationLevel,
  sessionExpiresAt,
  ordersSegment = 'all',
  commerceEmbed,
}: AccountDashboardProps) {
  const firstName = displayName.split(' ')[0] ?? displayName;
  const activeOrder = getActiveOrder(orders);
  const recentOrders = getRecentOrders(orders, 3);
  const buyAgainItems = getBuyAgainItems(orders, 6);
  const openReturns = getOpenReturns(returns);
  const openReturnCount = countOpenReturns(returns);
  const greeting = buildAccountGreeting(displayName);
  const status = buildAccountStatus({
    activeOrder: activeOrder
      ? {
          id: activeOrder.id,
          statusLabel: activeOrder.statusLabel,
          deliveryMessage: getDeliveryMessage(activeOrder),
          title: primaryItemTitle(activeOrder),
        }
      : null,
    openReturns: openReturns.map((item) => ({ productTitle: item.productTitle })),
    priceDropTitles: wishlist
      .filter((item) => item.priceChange === 'DECREASED')
      .map((item) => item.title),
    wishlistCount: wishlist.length,
    awaitingCancellationCount: orders.filter(isAwaitingCancellationOrder).length,
    cancelledOrderCount: countCancelledOrders(orders),
  });

  const ordersHref = accountViewHref('orders');
  const wishlistHref = WISHLIST_HREF;

  const badges = {
    orders: orders.length,
    cancelledOrders: countCancelledOrders(orders) || undefined,
    wishlist: wishlist.length,
    returns: openReturnCount,
    addresses: addresses.length,
  };

  const dashboardBody = (
    <div className="space-y-3.5">
      <AccountStatusDeck greeting={greeting} status={status} />

      <div className="account-home-split">
        <HomeHubPanel
          id="recent-orders-heading"
          title="Recent orders"
          action={{ href: ordersHref, label: 'View all' }}
        >
          {recentOrders.length > 0 ? (
            <RecentOrdersList orders={recentOrders} />
          ) : (
            <WarmEmpty
              variant="orders"
              title="Your first delivery starts a story"
              description="When you order, tracking and easy returns show up right here — calm and clear."
              cta={{ href: '/categories', label: 'Browse departments' }}
            />
          )}
        </HomeHubPanel>

        <HomeHubPanel
          id="wishlist-heading"
          title="Wishlist"
          action={{ href: wishlistHref, label: 'View wishlist' }}
        >
          {wishlist.length > 0 ? (
            <WishlistPreview items={wishlist.slice(0, 4)} compact />
          ) : (
            <WarmEmpty
              variant="wishlist"
              title="Save the pieces you love"
              description="Tap the heart on anything that feels like home — we’ll keep it warm for you."
              cta={{ href: '/deals', label: "See today's deals" }}
            />
          )}
        </HomeHubPanel>
      </div>

      {buyAgainItems.length > 0 ? (
        <section className="account-hub-panel account-buy-again" aria-labelledby="buy-again-heading">
          <header className="account-hub-panel__header">
            <div>
              <h2 id="buy-again-heading" className="account-hub-panel__title">
                Buy again
              </h2>
              <p className="account-hub-panel__lede">Favorites from past deliveries</p>
            </div>
            <Link href={ordersHref} scroll={false} className="account-hub-panel__action">
              View orders →
            </Link>
          </header>
          <BuyAgainShelf items={buyAgainItems} />
        </section>
      ) : null}

      <section className="account-manage-strip" aria-labelledby="manage-explore-heading">
        <div className="account-manage-strip__head">
          <h2 id="manage-explore-heading" className="account-manage-strip__title">
            Manage &amp; explore
          </h2>
          <p className="account-manage-strip__lede">Settings, support, and shopping shortcuts</p>
        </div>
        <div className="account-manage-strip__groups">
          <ManageStripGroup title="Preferences" items={PREFERENCE_LINKS} />
          <ManageStripGroup title="Support" items={SUPPORT_LINKS} />
          <ManageStripGroup title="Discover" items={HOME_PICKS} />
        </div>
      </section>

      {authenticationLevel && sessionExpiresAt ? (
        <p className="account-footer-session">
          Signed in with {authenticationLevel} · Session valid until{' '}
          {new Date(sessionExpiresAt).toLocaleString()}
        </p>
      ) : null}
    </div>
  );

  let mainPanel: ReactNode;
  if (view === 'dashboard') {
    mainPanel = dashboardBody;
  } else if (view === 'wishlist') {
    mainPanel = (
      <WishlistPageContent
        embeddedInAccount
        featuredProducts={commerceEmbed?.wishlistFeatured ?? []}
      />
    );
  } else if (view === 'cart') {
    mainPanel = (
      <CartPageContent
        embeddedInAccount
        featuredProducts={commerceEmbed?.cartFeatured ?? []}
        deals={commerceEmbed?.cartDeals ?? []}
        categories={commerceEmbed?.cartCategories ?? []}
      />
    );
  } else {
    mainPanel = (
      <AccountMainChrome
        view={view}
        showTitle={view !== 'orders' && !isAccountPreferencesView(view)}
        variant="body"
      >
        <AccountViewPanel
          view={view as Exclude<AccountView, 'dashboard'>}
          orders={orders}
          ordersSegment={ordersSegment}
        />
      </AccountMainChrome>
    );
  }

  return (
    <AccountHubScrollReset view={view}>
      <div className="account-hub mx-auto w-full max-w-[1600px]">
        <AccountMainChrome view={view} showTitle={false} variant="bar" />

        <div className="grid items-start gap-4 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-6 xl:grid-cols-[16rem_minmax(0,1fr)]">
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <AccountSideNav activeView={view} firstName={firstName} badges={badges} />
          </aside>

          <div className="min-w-0">{mainPanel}</div>
        </div>
      </div>
    </AccountHubScrollReset>
  );
}



function HomeHubPanel({
  id,
  title,
  action,
  children,
}: {
  id: string;
  title: string;
  action?: { href: string; label: string };
  children: ReactNode;
}) {
  return (
    <section
      className="account-hub-panel account-hub-panel--tall"
      aria-labelledby={id}
    >
      <header className="account-hub-panel__header">
        <h2 id={id} className="account-hub-panel__title">
          {title}
        </h2>
        {action ? (
          <Link
            href={action.href}
            scroll={action.href.startsWith('/account?') ? false : undefined}
            className="account-hub-panel__action"
          >
            {action.label} →
          </Link>
        ) : null}
      </header>
      <div className="account-hub-panel__body">{children}</div>
    </section>
  );
}

function RecentOrdersList({ orders }: { orders: OrderView[] }) {
  return (
    <div className="divide-y divide-slate-100/90">
      {orders.map((order) => (
        <Link
          key={order.id}
          href={`/account/orders/${order.id}`}
          className="group flex items-center gap-4 px-4 py-3.5 transition hover:bg-slate-50/80 sm:px-5"
        >
          <OrderThumbnail imageUrl={primaryItemImage(order)} title={primaryItemTitle(order)} compact />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-semibold text-slate-900 group-hover:text-[var(--brand-blue)]">
              {primaryItemTitle(order)}
            </span>
            <span className="mt-1 flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-bold ${
                  order.status === 'delivered'
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'bg-sky-50 text-sky-800'
                }`}
              >
                {order.statusLabel}
              </span>
              <span className="text-xs text-slate-500">{formatOrderDate(order.placedAt)}</span>
            </span>
          </span>
          <span className="hidden shrink-0 text-sm font-bold text-slate-900 sm:block">
            {order.totalLabel}
          </span>
          <span
            aria-hidden
            className="shrink-0 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-[var(--brand-blue)]"
          >
            →
          </span>
        </Link>
      ))}
    </div>
  );
}

function WishlistPreview({
  items,
  compact = false,
}: {
  items: WishlistItemView[];
  compact?: boolean;
}) {
  if (compact) {
    return (
      <ul className="account-home-wishlist-grid">
        {items.map((item) => (
          <li key={item.id}>
            <Link href={`/products/${item.slug}`} className="account-home-wishlist-card group">
              <div className="account-home-wishlist-card__media">
                <MediaImage src={item.imageUrl} alt="" fill className="object-cover" />
              </div>
              <div className="account-home-wishlist-card__body">
                <p className="account-home-wishlist-card__brand">{item.brand}</p>
                <p className="account-home-wishlist-card__title">{item.title}</p>
                <p className="account-home-wishlist-card__price">{item.priceLabel}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className="account-product-rail">
      {items.map((item) => (
        <Link key={item.id} href={`/products/${item.slug}`} className="account-product-card group">
          <div className="account-product-card__media">
            <MediaImage src={item.imageUrl} alt="" fill className="object-cover" />
          </div>
          <div className="account-product-card__body">
            <p className="account-product-card__brand">{item.brand}</p>
            <p className="account-product-card__title">{item.title}</p>
            <div className="account-product-card__meta">
              <span className="font-bold text-slate-900">{item.priceLabel}</span>
              <span
                className={
                  item.priceChange === 'DECREASED'
                    ? 'text-emerald-600'
                    : item.inStock
                      ? 'text-emerald-600'
                      : 'text-amber-600'
                }
              >
                {item.priceChange === 'DECREASED'
                  ? 'Price drop'
                  : item.inStock
                    ? 'In stock'
                    : 'Out of stock'}
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}

function OrderThumbnail({
  imageUrl,
  title,
  compact = false,
}: {
  imageUrl: string | null;
  title: string;
  compact?: boolean;
}) {
  const size = compact ? 'h-14 w-14' : 'h-16 w-16';
  return (
    <span
      className={`relative flex ${size} shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-slate-50 to-slate-100 shadow-[inset_0_0_0_1px_rgba(28,36,48,0.08)]`}
    >
      {imageUrl ? (
        <MediaImage src={imageUrl} alt="" fill className="object-cover" />
      ) : (
        <PackageIcon className="h-6 w-6 text-slate-400" />
      )}
      <span className="sr-only">{title}</span>
    </span>
  );
}

function ManageStripGroup({
  title,
  items,
}: {
  title: string;
  items: AccountNavItem[];
}) {
  return (
    <div className="account-manage-strip__group">
      <p className="account-manage-strip__group-label">{title}</p>
      <nav className="account-manage-strip__links" aria-label={title}>
        {items.map((item) => {
          const staysOnHub = item.href.startsWith('/account');
          return (
            <Link
              key={item.href}
              href={item.href}
              scroll={staysOnHub ? false : undefined}
              className="account-manage-strip__link"
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

function WarmEmpty({
  variant,
  title,
  description,
  cta,
}: {
  variant: 'orders' | 'wishlist';
  title: string;
  description: string;
  cta: { href: string; label: string };
}) {
  return (
    <div className={`account-warm-empty account-warm-empty--${variant}`}>
      <span className="account-warm-empty__art" aria-hidden>
        {variant === 'orders' ? <OrdersEmptyArt /> : <WishlistEmptyArt />}
      </span>
      <p className="account-warm-empty__title">{title}</p>
      <p className="account-warm-empty__hint">{description}</p>
      <Link href={cta.href} className="account-warm-empty__cta">
        {cta.label} →
      </Link>
    </div>
  );
}

function BuyAgainShelf({ items }: { items: BuyAgainItem[] }) {
  return (
    <ul className="account-buy-again__rail">
      {items.map((item) => (
        <li key={item.productId}>
          <Link href={item.productHref} className="account-buy-again__card group">
            <span className="account-buy-again__media">
              {item.productImageUrl ? (
                <MediaImage
                  src={item.productImageUrl}
                  alt=""
                  fill
                  className="object-cover"
                />
              ) : (
                <span className="account-buy-again__fallback" aria-hidden>
                  {item.productTitle.slice(0, 1).toUpperCase()}
                </span>
              )}
            </span>
            <span className="account-buy-again__body">
              <span className="account-buy-again__name">{item.productTitle}</span>
              <span className="account-buy-again__meta">
                {item.priceLabel}
                <span aria-hidden> · </span>
                {item.lastOrderedLabel}
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function OrdersEmptyArt() {
  return (
    <svg width="72" height="64" viewBox="0 0 72 64" fill="none" aria-hidden>
      <ellipse cx="36" cy="54" rx="22" ry="5" fill="rgba(10, 90, 168, 0.08)" />
      <rect x="16" y="18" width="40" height="28" rx="6" fill="#E8F3FC" stroke="#0A5AA8" strokeWidth="1.6" />
      <path d="M16 28h40" stroke="#0A5AA8" strokeWidth="1.6" opacity="0.45" />
      <path
        d="M28 18v-4.5a8 8 0 0116 0V18"
        stroke="#27BDBB"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="54" cy="16" r="5" fill="#FDE68A" stroke="#D97706" strokeWidth="1.2" />
      <path d="M52.5 16h3M54 14.5v3" stroke="#D97706" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

function WishlistEmptyArt() {
  return (
    <svg width="72" height="64" viewBox="0 0 72 64" fill="none" aria-hidden>
      <ellipse cx="36" cy="54" rx="20" ry="5" fill="rgba(190, 24, 93, 0.08)" />
      <path
        d="M36 48c-8.5-6.2-14-11.2-14-17.2A8.2 8.2 0 0136 23.2a8.2 8.2 0 0114 7.6C50 36.8 44.5 41.8 36 48z"
        fill="#FCE7F3"
        stroke="#BE185D"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="22" cy="18" r="2.2" fill="#F9A8D4" />
      <circle cx="52" cy="22" r="1.8" fill="#FDE68A" />
      <path
        d="M48 12l1.2 2.4 2.4.4-1.8 1.8.4 2.4L48 17.8 45.8 19l.4-2.4-1.8-1.8 2.4-.4L48 12z"
        fill="#27BDBB"
      />
    </svg>
  );
}

function PackageIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M3 7.5l9-4.5 9 4.5M3 7.5v9l9 4.5 9-4.5v-9M3 7.5l9 4.5m0 0v9"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

