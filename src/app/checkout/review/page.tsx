import type { Metadata } from 'next';
import { ReviewPageContent } from '@/features/checkout/ReviewPageContent';

export const metadata: Metadata = {
  title: 'Review order',
  robots: { index: false, follow: false },
};

export default function CheckoutReviewPage() {
  return (
    <main className="checkout-feel-good-page mx-auto w-full max-w-[1600px] px-[var(--page-gutter)] py-6 sm:px-[var(--page-gutter-md)] lg:py-8 xl:px-[var(--page-gutter-lg)]">
      <ReviewPageContent />
    </main>
  );
}
