import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { OrderDetailView } from '@/features/orders/components/OrderDetailView';
import { BffError } from '@/lib/bff/errors';
import { getAddresses } from '@/lib/bff/customer/client';
import { getDefaultAddress } from '@/lib/bff/customer/types';
import { getOrder } from '@/lib/bff/orders/client';
import { formatOrderShortId } from '@/lib/bff/orders/types';
import { getSession } from '@/lib/bff/session/client';
import { buildPrivatePageMetadata } from '@/lib/seo/metadata';

type PageProps = {
  params: Promise<{ orderId: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { orderId } = await params;
  return buildPrivatePageMetadata(`Order #${formatOrderShortId(orderId)}`, {
    description: 'View order details, items, and delivery status.',
    path: `/account/orders/${orderId}`,
  });
}

export default async function Page({ params }: PageProps) {
  const { orderId } = await params;
  const session = await getSession().catch(() => null);
  if (!session?.authenticated) {
    redirect(`/login?returnUrl=${encodeURIComponent(`/account/orders/${orderId}`)}`);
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

  const addresses = await getAddresses().catch(() => ({ items: [] }));
  const shippingAddress = getDefaultAddress(addresses.items);

  return (
    <section className="account-order-detail-page">
      <OrderDetailView order={order} shippingAddress={shippingAddress} />
    </section>
  );
}
