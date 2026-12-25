import { Footer } from './Footer';
import { Header } from './Header';
import { SiteChrome } from './SiteChrome';
import { WishlistProvider } from '@/features/wishlist/WishlistProvider';
import { CartProvider } from '@/features/cart/CartProvider';
import { CheckoutProvider } from '@/features/checkout/CheckoutProvider';

/**
 * Renders the server Header/Footer once and hands them to a client shell that
 * toggles their visibility per route. Bare routes (login, reset-password) are
 * shown full-bleed. The visibility decision lives in SiteChrome (client) so it
 * stays correct across client-side navigations.
 */
export function ConditionalSiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <WishlistProvider>
      <CartProvider>
        <CheckoutProvider>
          <SiteChrome header={<Header />} footer={<Footer />}>
            {children}
          </SiteChrome>
        </CheckoutProvider>
      </CartProvider>
    </WishlistProvider>
  );
}
