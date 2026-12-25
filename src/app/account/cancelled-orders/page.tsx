import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { accountOrdersHref } from '@/features/account/config/accountViews';
import { buildPrivatePageMetadata } from '@/lib/seo/metadata';

export async function generateMetadata(): Promise<Metadata> {
  return buildPrivatePageMetadata('Cancelled orders', {
    description: 'Review orders you cancelled before delivery.',
    path: '/account/cancelled-orders',
  });
}

export default function CancelledOrdersPage() {
  redirect(accountOrdersHref('cancelled'));
}
