import type { Metadata } from 'next';
import { Suspense } from 'react';
import { CheckoutContinueContent } from '@/features/checkout/CheckoutContinueContent';

export const metadata: Metadata = {
  title: 'Need something else?',
  robots: { index: false, follow: false },
};

export default function CheckoutContinuePage() {
  return (
    <main className="checkout-feel-good-page checkout-continue-page mx-auto w-full max-w-[1600px] px-[var(--page-gutter)] py-6 sm:px-[var(--page-gutter-md)] lg:py-8 xl:px-[var(--page-gutter-lg)]">
      <Suspense fallback={<div className="checkout-feel-good-loading" aria-label="Loading checkout continue" />}>
        <CheckoutContinueContent />
      </Suspense>
    </main>
  );
}
