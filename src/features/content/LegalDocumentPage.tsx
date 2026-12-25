import Link from 'next/link';
import { getPolicy } from '@/lib/bff/support/client';
import { renderSimpleMarkdown } from '@/lib/content/markdown';
import { COMPANY_LEGAL_NAME, SUPPORT_EMAIL } from '@/config/brand';

type RelatedLink = { href: string; label: string };

type LegalDocumentPageProps = {
  slug: string;
  eyebrow?: string;
  lede: string;
  breadcrumbLabel: string;
  relatedLinks?: RelatedLink[];
};

export async function LegalDocumentPage({
  slug,
  eyebrow = 'Legal',
  lede,
  breadcrumbLabel,
  relatedLinks = [],
}: LegalDocumentPageProps) {
  const result = await getPolicy(slug).catch(() => null);
  if (!result) {
    return (
      <section className="legal-document-page">
        <div className="legal-document-page__surface">
          <nav className="legal-document-page__crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">›</span>
            <span>{breadcrumbLabel}</span>
          </nav>
          <h1 className="legal-document-page__title">{breadcrumbLabel}</h1>
          <p className="legal-document-page__banner legal-document-page__banner--warn">
            This document is temporarily unavailable. Email{' '}
            <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> or{' '}
            <Link href="/contact">Contact Eythal</Link> for assistance.
          </p>
        </div>
      </section>
    );
  }

  const { policy } = result;
  const effective = new Date(policy.effectiveAt).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <section className="legal-document-page">
      <div className="legal-document-page__surface">
        <nav className="legal-document-page__crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">›</span>
          <span>{breadcrumbLabel}</span>
        </nav>

        <header className="legal-document-page__header">
          <p className="legal-document-page__eyebrow">{eyebrow}</p>
          <h1 className="legal-document-page__title">{policy.title}</h1>
          <p className="legal-document-page__lede">{lede}</p>
        </header>

        <dl className="legal-document-page__meta">
          <div className="legal-document-page__meta-item">
            <dt>Operator</dt>
            <dd>{COMPANY_LEGAL_NAME}</dd>
          </div>
          <div className="legal-document-page__meta-item">
            <dt>Effective</dt>
            <dd>{effective}</dd>
          </div>
          <div className="legal-document-page__meta-item">
            <dt>Version</dt>
            <dd>{policy.version}</dd>
          </div>
          <div className="legal-document-page__meta-item">
            <dt>Marketplace</dt>
            <dd>India (INR)</dd>
          </div>
        </dl>

        <article
          className="legal-document-page__body"
          dangerouslySetInnerHTML={{
            __html: renderSimpleMarkdown(policy.bodyMarkdown),
          }}
        />

        {relatedLinks.length > 0 ? (
          <aside className="legal-document-page__related" aria-label="Related policies">
            <p className="legal-document-page__related-label">Related</p>
            <ul className="legal-document-page__related-list">
              {relatedLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </aside>
        ) : null}

        <p className="legal-document-page__footer-note">
          Questions about these terms?{' '}
          <Link href="/contact">Contact Eythal</Link>
          {' · '}
          <Link href="/help">Help centre</Link>
        </p>
      </div>
    </section>
  );
}
