import type { Metadata } from 'next';
import { PaymentPageContent } from '@/features/checkout/PaymentPageContent';

export const metadata: Metadata = {
  title: 'Checkout payment',
  robots: { index: false, follow: false },
};

export default function CheckoutPaymentPage() {
  return (
    <main className="checkout-feel-good-page checkout-payment-page mx-auto w-full max-w-[1600px] px-[var(--page-gutter)] py-6 sm:px-[var(--page-gutter-md)] lg:py-8 xl:px-[var(--page-gutter-lg)]">
      <PaymentPageContent />
    </main>
  );
}
