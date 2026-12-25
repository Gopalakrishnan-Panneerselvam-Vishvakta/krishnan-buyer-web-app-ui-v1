import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { OrderTrackPackageView } from '@/features/orders/components/OrderTrackPackageView';
import { loadOrderTrackRecommendationProducts } from '@/features/orders/loadOrderTrackRecommendationProducts';
import { getOrderTrackRecommendationsCopy } from '@/features/orders/orderTrackRecommendationsCopy';
import { BffError } from '@/lib/bff/errors';
import { getOrder } from '@/lib/bff/orders/client';
import { formatOrderShortId, isCancelledOrder } from '@/lib/bff/orders/types';
import { getSession } from '@/lib/bff/session/client';
import { buildPrivatePageMetadata } from '@/lib/seo/metadata';

type PageProps = {
  params: Promise<{ orderId: string }>;
  searchParams: Promise<{ itemId?: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { orderId } = await params;
  return buildPrivatePageMetadata(`Track package · ${formatOrderShortId(orderId)}`, {
    description: 'Track your Eythal package and delivery status.',
    path: `/account/orders/${orderId}/track`,
  });
}

export default async function Page({ params, searchParams }: PageProps) {
  const { orderId } = await params;
  const { itemId } = await searchParams;
  const session = await getSession().catch(() => null);
  if (!session?.authenticated) {
    redirect(`/login?returnUrl=${encodeURIComponent(`/account/orders/${orderId}/track`)}`);
  }

  let order = null;
  try {
    order = await getOrder(orderId);
  } catch (error) {
    if (error instanceof BffError && error.status === 404) {
      notFound();
    }
    notFound();
  }

  const item =
    (itemId ? order.items.find((entry) => entry.id === itemId) : null) ?? order.items[0] ?? null;

  let recommendations: {
    copy: NonNullable<ReturnType<typeof getOrderTrackRecommendationsCopy>>;
    products: Awaited<ReturnType<typeof loadOrderTrackRecommendationProducts>>;
  } | null = null;

  if (item && !isCancelledOrder(order)) {
    const copy = getOrderTrackRecommendationsCopy(order, item.productTitle);
    if (copy) {
      const products = await loadOrderTrackRecommendationProducts(order, item, 16);
      if (products.length > 0) {
        recommendations = { copy, products };
      }
    }
  }

  return (
    <section className="account-order-track-page">
      <OrderTrackPackageView order={order} item={item} recommendations={recommendations} />
    </section>
  );
}
