import { LegalDocumentPage } from '@/features/content/LegalDocumentPage';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { BRAND_NAME } from '@/config/brand';

export const metadata = buildPageMetadata({
  title: 'Terms of Service',
  description:
    'Terms governing your use of the Eythal marketplace, including accounts, orders, payments, sellers, and support.',
  path: '/terms',
});

export default function TermsPage() {
  return (
    <LegalDocumentPage
      slug="terms"
      breadcrumbLabel="Terms of Service"
      lede={`These Terms of Service govern your access to ${BRAND_NAME}, our marketplace apps, and related services operated in India. They explain how accounts, orders, payments, seller listings, and support work on the platform.`}
      relatedLinks={[
        { href: '/privacy', label: 'Privacy Policy' },
        { href: '/help?policy=returns-policy', label: 'Returns & refund policy' },
        { href: '/help?policy=shipping-policy', label: 'Shipping policy' },
      ]}
    />
  );
}
