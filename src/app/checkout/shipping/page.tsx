import type { Metadata } from 'next';
import { ShippingPageContent } from '@/features/checkout/ShippingPageContent';

export const metadata: Metadata = {
  title: 'Checkout shipping',
  robots: { index: false, follow: false },
};

export default function CheckoutShippingPage() {
  return (
    <main className="checkout-feel-good-page checkout-shipping-page mx-auto w-full max-w-[1600px] px-[var(--page-gutter)] py-6 sm:px-[var(--page-gutter-md)] lg:py-8 xl:px-[var(--page-gutter-lg)]">
      <ShippingPageContent />
    </main>
  );
}
