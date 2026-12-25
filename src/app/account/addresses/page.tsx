import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { accountViewHref } from '@/features/account/config/accountViews';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Your addresses',
  robots: { index: false, follow: false },
};

export default function AddressesPage() {
  redirect(accountViewHref('addresses'));
}
