import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ConfirmationPageContent } from '@/features/checkout/ConfirmationPageContent';

export const metadata: Metadata = {
  title: 'Order confirmed',
  robots: { index: false, follow: false },
};

export default function CheckoutConfirmationPage() {
  return (
    <main className="checkout-feel-good-page checkout-confirmation-page mx-auto w-full max-w-[1600px] px-[var(--page-gutter)] py-6 sm:px-[var(--page-gutter-md)] lg:py-8 xl:px-[var(--page-gutter-lg)]">
      <Suspense fallback={<div className="checkout-feel-good-loading" aria-label="Loading confirmation" />}>
        <ConfirmationPageContent />
      </Suspense>
    </main>
  );
}
