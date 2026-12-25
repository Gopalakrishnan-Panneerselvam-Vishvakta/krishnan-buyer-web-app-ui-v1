import { Suspense } from 'react';
import { ContactForm } from '@/features/support/ContactForm';
import { ContactPageShell } from '@/features/support/ContactPageShell';
import { accountViewHref } from '@/features/account/config/accountViews';
import { buildPageMetadata } from '@/lib/seo/metadata';

export const metadata = buildPageMetadata({
  title: 'Ask the seller',
  description: 'Message the seller about your order item.',
  path: '/contact/seller',
});

export default function SellerContactPage() {
  return (
    <ContactPageShell
      eyebrow="Marketplace seller"
      title="Ask the seller"
      lede="Questions about the product, availability, or seller service go directly to the seller for this order — not Eythal customer service."
      backLink={{ href: accountViewHref('help'), label: 'Back to account help' }}
      alternate={{ href: '/contact', label: 'Contact Eythal customer service' }}
    >
      <Suspense fallback={<div className="contact-flow__skeleton" />}>
        <ContactForm destination="seller" />
      </Suspense>
    </ContactPageShell>
  );
}
