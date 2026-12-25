import { redirect } from 'next/navigation';
import { WISHLIST_HREF } from '@/features/account/config/accountViews';

/** Legacy standalone wishlist — now embedded in the account hub. */
export default function WishlistRedirectPage() {
  redirect(WISHLIST_HREF);
}
