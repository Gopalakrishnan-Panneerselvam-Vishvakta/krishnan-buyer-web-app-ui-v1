import type { Metadata } from 'next';
import { CheckoutEntryContent } from '@/features/checkout/CheckoutEntryContent';

export const metadata: Metadata = {
  title: 'Checkout',
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <main className="checkout-feel-good-page mx-auto w-full max-w-[1600px] px-[var(--page-gutter)] py-6 sm:px-[var(--page-gutter-md)] lg:py-8 xl:px-[var(--page-gutter-lg)]">
      <CheckoutEntryContent />
    </main>
  );
}
