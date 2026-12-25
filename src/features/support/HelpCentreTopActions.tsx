import Link from 'next/link';

/** Primary escalation actions — top of help centre surface. */
export function HelpCentreTopActions() {
  return (
    <div className="help-centre-page__top-actions">
      <Link href="/contact" className="help-centre__contact-btn help-centre__contact-btn--primary">
        Contact Eythal
      </Link>
      <Link href="/contact/seller" className="help-centre__contact-btn help-centre__contact-btn--ghost">
        Ask the seller
      </Link>
    </div>
  );
}
