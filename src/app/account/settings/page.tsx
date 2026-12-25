import { redirect } from 'next/navigation';
import { accountViewHref } from '@/features/account/config/accountViews';
import { buildPageMetadata } from '@/lib/seo/metadata';

export const metadata = buildPageMetadata({
  title: 'Settings',
  description: 'Notification preferences and security settings.',
  path: '/account/settings',
  noIndex: true,
});

export default function Page() {
  redirect(accountViewHref('settings'));
}
