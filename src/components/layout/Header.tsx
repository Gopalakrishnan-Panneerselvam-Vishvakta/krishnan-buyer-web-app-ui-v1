import { Suspense } from 'react';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { getCategoryTree, getOfferTree, getMomentTree } from '@/lib/bff/catalogue/client';
import type { CategoryTreeNodeView } from '@/lib/bff/catalogue/types';
import { getOrders } from '@/lib/bff/orders/client';
import { getActiveOrder } from '@/lib/bff/orders/types';
import { getSession } from '@/lib/bff/session/client';
import { DeliverToAction } from '@/features/delivery/DeliverToAction';
import { WishlistHeaderAction } from '@/features/wishlist/WishlistHeaderAction';
import { CartHeaderAction } from '@/features/cart/CartHeaderAction';
import { AccountMenu } from './AccountMenu';
import { CategoryNav } from './CategoryNav';
import { SearchBar } from './SearchBar';

export async function Header() {
  let categoryTree: CategoryTreeNodeView[] = [];
  let offerTree: CategoryTreeNodeView[] = [];
  let momentTree: CategoryTreeNodeView[] = [];
  let momentHub: { name: string; path: string } | null = null;
  try {
    const [categories, offers, moments] = await Promise.all([
      getCategoryTree(),
      getOfferTree(),
      getMomentTree(),
    ]);
    categoryTree = categories.items;
    offerTree = offers.items;
    momentTree = moments.items ?? [];
    momentHub = moments.hub ?? null;
  } catch {
    categoryTree = [];
    offerTree = [];
    momentTree = [];
  }

  let displayName: string | null = null;
  let activeOrder: ReturnType<typeof getActiveOrder> = null;
  try {
    const session = await getSession();
    if (session.authenticated && session.customer) {
      displayName = session.customer.displayName;
      try {
        const orders = await getOrders();
        activeOrder = getActiveOrder(orders.items);
      } catch {
        activeOrder = null;
      }
    }
  } catch {
    displayName = null;
    activeOrder = null;
  }

  return (
    <header className="sticky top-0 z-50">
      {/* Above CategoryNav (z-30) so account/search menus paint over the blue bar */}
      <div className="relative z-40 overflow-visible text-white">
        <div className="header-playful-row relative flex w-full items-center overflow-visible">
          <div className="header-playful-logo-zone flex h-full shrink-0 items-center overflow-visible pl-[var(--page-gutter)] pr-2 sm:pl-[var(--page-gutter-md)] sm:pr-3 xl:pl-[var(--page-gutter-lg)]">
            <div className="header-playful-logo-wash pointer-events-none absolute inset-0" aria-hidden />
            <div className="header-playful-logo-washes pointer-events-none absolute inset-0" aria-hidden />
            <LogoCartoonDecorations />
            <BrandLogo variant="default" className="header-playful-logo relative z-10 shrink-0" priority />
          </div>

          <div className="header-gradient-playful-tail relative flex h-full min-w-0 flex-1 items-center gap-2 pr-[var(--page-gutter)] sm:gap-3 sm:pr-[var(--page-gutter-md)] xl:gap-4 xl:pr-[var(--page-gutter-lg)]">
            <div className="header-playful-tail-washes pointer-events-none absolute inset-0" aria-hidden />
            <TailCartoonDecorations />
            <div className="relative z-10 shrink-0">
              <DeliverToAction />
            </div>

            <div className="header-playful-search relative z-10 min-w-0 flex-1">
              <Suspense fallback={<div className="h-full min-h-[2.5rem] rounded-md bg-white/90" aria-hidden />}>
                <SearchBar
                  compact
                  categories={categoryTree.map((node) => ({
                    id: node.id,
                    code: node.code,
                    name: node.name,
                    slug: node.slug,
                    path: node.path,
                  }))}
                />
              </Suspense>
            </div>

            <div className="relative z-20 flex shrink-0 items-center gap-0.5 sm:gap-1">
              <AccountMenu displayName={displayName} activeOrder={activeOrder} />
              <WishlistHeaderAction />
              <CartHeaderAction />
            </div>
          </div>
        </div>
      </div>

      <CategoryNav
        categoryTree={categoryTree}
        offerTree={offerTree}
        momentTree={momentTree}
        momentHub={momentHub}
      />
    </header>
  );
}

function LogoCartoonDecorations() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <span className="occasion-float absolute right-2 top-1/2 h-10 w-10 -translate-y-1/2 rounded-full bg-white/45 blur-[1px]" />
      <span className="occasion-float-delay absolute right-6 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-amber-200/20" />
    </div>
  );
}

function TailCartoonDecorations() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <span className="occasion-float absolute left-[8%] top-2 h-2.5 w-2.5 rounded-full bg-rose-400/75" />
      <span className="occasion-float-delay absolute left-[18%] bottom-2 h-2 w-2 rounded-full bg-sky-400/80" />
      <span className="occasion-float absolute left-[34%] top-3 h-1.5 w-1.5 rounded-full bg-violet-400/70" />
      <span className="occasion-float-delay absolute left-[44%] bottom-3 text-sm text-amber-500/75">✦</span>
      <span className="occasion-float absolute left-[54%] top-2 h-2 w-2 rounded-full bg-rose-300/65" />
      <span className="occasion-float-delay absolute right-[28%] top-4 h-2.5 w-2.5 rounded-full bg-sky-300/70" />
      <span className="occasion-float absolute right-[16%] bottom-2 text-xs text-amber-400/65">★</span>
      <span className="occasion-float-delay absolute right-[8%] top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-violet-300/55" />
      <svg
        className="occasion-float absolute right-[42%] top-1 h-5 w-8 text-sky-400/40"
        viewBox="0 0 32 12"
        fill="none"
      >
        <path d="M2 8c6-6 10-6 14 0s10 6 14 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );
}


