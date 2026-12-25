import { LegalDocumentPage } from '@/features/content/LegalDocumentPage';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { BRAND_NAME } from '@/config/brand';

export const metadata = buildPageMetadata({
  title: 'Privacy Policy',
  description:
    'How Eythal collects, uses, shares, and protects your personal data when you shop on our marketplace in India.',
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <LegalDocumentPage
      slug="privacy"
      breadcrumbLabel="Privacy Policy"
      lede={`This Privacy Policy describes how ${BRAND_NAME} and Vishvakta handle personal data for marketplace accounts, orders, payments, delivery, support, and marketing—aligned with how large ecommerce platforms operate in India.`}
      relatedLinks={[
        { href: '/terms', label: 'Terms of Service' },
        { href: '/help?policy=returns-policy', label: 'Returns & refund policy' },
        { href: '/account/settings', label: 'Notification settings' },
      ]}
    />
  );
}
