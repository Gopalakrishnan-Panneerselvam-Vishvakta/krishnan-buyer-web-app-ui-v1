import { redirect } from 'next/navigation';
import { accountViewHref } from '@/features/account/config/accountViews';
import { buildPageMetadata } from '@/lib/seo/metadata';

export const metadata = buildPageMetadata({
  title: 'Profile',
  description: 'Update your Eythal account profile.',
  path: '/account/profile',
  noIndex: true,
});

export default function Page() {
  redirect(accountViewHref('profile'));
}
