import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { accountOrdersHref } from '@/features/account/config/accountViews';
import { buildPrivatePageMetadata } from '@/lib/seo/metadata';

export async function generateMetadata(): Promise<Metadata> {
  return buildPrivatePageMetadata('Your returns', {
    description: 'Track return pickups and refund status.',
    path: '/account/returns',
  });
}

export default function ReturnsPage() {
  redirect(accountOrdersHref('returns'));
}
