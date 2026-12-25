import { redirect } from 'next/navigation';
import { CART_HREF } from '@/features/account/config/accountViews';

/** Legacy standalone cart — now embedded in the account hub. */
export default function CartRedirectPage() {
  redirect(CART_HREF);
}
