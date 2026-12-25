import { getHomeFeed } from '@/lib/bff/catalogue/client';
import { getWishlist } from '@/lib/bff/customer/client';
import { getOrders } from '@/lib/bff/orders/client';
import { getActiveOrder } from '@/lib/bff/orders/types';
import { getSession } from '@/lib/bff/session/client';
import { resolveMediaUrl } from '@/lib/assets';
import {
  DealCardsRow,
  DepartmentStrip,
  HeroSection,
  NewArrivalsRow,
  EythalStoryBand,
  SavingsBand,
  ShopCardsGrid,
} from '@/features/home/components/HomeSections';
import {
  CategorySpotlightPair,
  HelpQuickLinks,
  NewOnEythalRow,
  ShopByOccasion,
  ShopByRoom,
  TrendingRow,
} from '@/features/home/components/HomeExtraWidgets';
import { OneRowOneMood } from '@/features/home/components/OneRowOneMood';
import { ShopTheLook } from '@/features/home/components/ShopTheLook';
import { ForSomeoneYouLove } from '@/features/home/components/ForSomeoneYouLove';
import type { HomeMemberContext } from '@/features/home/types';

async function loadMemberContext(): Promise<HomeMemberContext | null> {
  try {
    const session = await getSession();
    if (!session.authenticated || !session.customer) {
      return null;
    }

    let wishlistCount = 0;
    let hasActiveOrder = false;
    let orderCount = 0;

    try {
      const wishlist = await getWishlist();
      wishlistCount = wishlist.items.length;
    } catch {
      wishlistCount = 0;
    }

    try {
      const orders = await getOrders();
      orderCount = orders.items.length;
      hasActiveOrder = getActiveOrder(orders.items) !== null;
    } catch {
      orderCount = 0;
      hasActiveOrder = false;
    }

    return {
      displayName: session.customer.displayName,
      wishlistCount,
      orderCount,
      hasActiveOrder,
    };
  } catch {
    return null;
  }
}

export async function HomePageContent() {
  try {
    const [home, member] = await Promise.all([getHomeFeed(), loadMemberContext()]);

    // Resolve all media on the server — client components receive final URLs only.
    const heroSlides = home.heroSlides.map((slide) => ({
      id: slide.id,
      eyebrow: slide.eyebrow,
      title: slide.title,
      subtitle: slide.subtitle,
      ctaLabel: slide.ctaLabel,
      ctaHref: slide.ctaHref,
      imageSrc: resolveMediaUrl(slide.imageUrl),
    }));

    const dealCards = home.dealCards.map((deal) => ({
      ...deal,
      imageSrc: resolveMediaUrl(deal.imageUrl),
    }));

    const featuredCategories = home.featuredCategories.map((category) => ({
      ...category,
      imageSrc: resolveMediaUrl(category.imageUrl),
    }));

    const newArrivals = home.newArrivals.map((product) => ({
      ...product,
      imageSrc: resolveMediaUrl(product.imageUrl),
    }));

    const giftGuide =
      home.giftGuide && home.giftGuide.themes.length > 0
        ? {
            eyebrow: home.giftGuide.eyebrow,
            title: home.giftGuide.title,
            subtitle: home.giftGuide.subtitle,
            ctaLabel: home.giftGuide.ctaLabel,
            ctaHref: home.giftGuide.ctaHref,
            themes: home.giftGuide.themes.map((theme) => ({
              id: theme.id,
              label: theme.label,
              description: theme.description,
              href: theme.href,
              imageSrc: resolveMediaUrl(theme.imageUrl),
              groupLabels: theme.groupLabels,
              products: theme.products.map((product) => ({
                id: product.id,
                title: product.title,
                brand: product.brand,
                href: product.href,
                priceLabel: product.priceLabel,
                imageSrc: resolveMediaUrl(product.imageUrl),
              })),
            })),
          }
        : null;

    return (
      <div className="-mt-6 flex flex-col bg-[var(--surface-muted)]">
        <HeroSection slides={heroSlides} sideDeals={dealCards} />
        <ShopCardsGrid categories={featuredCategories} deals={dealCards} member={member} />
        <ShopByRoom />
        <DealCardsRow deals={dealCards} />
        <OneRowOneMood />
         <TrendingRow categories={featuredCategories} products={newArrivals} />
        <NewArrivalsRow products={newArrivals} />
        {giftGuide ? <ForSomeoneYouLove guide={giftGuide} /> : null}
        <CategorySpotlightPair />
        <DepartmentStrip />
        <ShopByOccasion />
        <ShopTheLook
          sceneSrc={resolveMediaUrl('/assets/home/shop-the-look/living-room-scene.svg')}
          products={newArrivals}
        />
        <NewOnEythalRow products={newArrivals} />
        <HelpQuickLinks />
        <SavingsBand member={member} />
        <EythalStoryBand />
      </div>
    );
  } catch {
    return (
      <div className="mx-auto max-w-[1600px] rounded-xl border border-amber-200 bg-amber-50 p-8 text-slate-800">
        <h1 className="text-xl font-semibold">Storefront data is temporarily unavailable</h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Start the Buyer BFF on port 8091 and the local mock on 8092, then refresh this page.
        </p>
      </div>
    );
  }
}
