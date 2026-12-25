import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { accountViewHref } from '@/features/account/config/accountViews';
import { getSession } from '@/lib/bff/session/client';
import { buildPrivatePageMetadata } from '@/lib/seo/metadata';

export async function generateMetadata(): Promise<Metadata> {
  return buildPrivatePageMetadata('Your orders', {
    description: 'View your Eythal order history and track active deliveries.',
    path: '/account/orders',
  });
}

/** Order list lives in the account hub; detail routes stay on /account/orders/[id]. */
export default async function Page() {
  const session = await getSession().catch(() => null);
  if (!session?.authenticated) {
    redirect('/login?returnUrl=%2Faccount%3Fview%3Dorders');
  }
  redirect(accountViewHref('orders'));
}
