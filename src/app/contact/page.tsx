import Link from 'next/link';
import { Suspense } from 'react';
import { ContactForm } from '@/features/support/ContactForm';
import { ContactPageShell } from '@/features/support/ContactPageShell';
import { accountViewHref } from '@/features/account/config/accountViews';
import { buildPageMetadata } from '@/lib/seo/metadata';

export const metadata = buildPageMetadata({
  title: 'Contact Eythal',
  description: 'Reach the Eythal customer service team.',
  path: '/contact',
});

function ContactChannels() {
  return (
    <div className="contact-flow-page__channels" role="list" aria-label="Support channels">
      <div className="contact-flow-page__channel contact-flow-page__channel--active" role="listitem">
        <span className="contact-flow-page__channel-kicker">Selected</span>
        <span className="contact-flow-page__channel-label">Submit a support case</span>
        <span className="contact-flow-page__channel-desc">
          Structured form with routing, reference number, and email follow-up.
        </span>
      </div>
      <Link href="/contact/seller" className="contact-flow-page__channel" role="listitem">
        <span className="contact-flow-page__channel-label">Ask the seller</span>
        <span className="contact-flow-page__channel-desc">Product or fulfilment questions for a specific order.</span>
      </Link>
    </div>
  );
}

export default function ContactPage() {
  return (
    <ContactPageShell
      eyebrow="Customer service"
      title="Contact Eythal support"
      lede="Complete the case form below so we can route your request to the right team. You will receive a reference number and email updates — no need to repeat your details on follow-up."
      backLink={{ href: accountViewHref('help'), label: 'Back to account help' }}
      alternate={{ href: '/contact/seller', label: 'Ask the seller instead' }}
      metaItems={[
        { label: 'Channel', value: 'Email & case management' },
        { label: 'Hours', value: 'Mon–Sat, 9:00–18:00 IST' },
        { label: 'First response', value: 'Within 1 business day' },
        { label: 'Urgent delivery', value: 'Prioritised same day when possible' },
      ]}
      channels={<ContactChannels />}
    >
      <Suspense fallback={<div className="contact-flow__skeleton" />}>
        <ContactForm destination="customer_service" />
      </Suspense>
    </ContactPageShell>
  );
}
