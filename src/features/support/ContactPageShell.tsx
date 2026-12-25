import Link from 'next/link';
import type { ReactNode } from 'react';

export type ContactPageMetaItem = {
  label: string;
  value: string;
};

type ContactPageShellProps = {
  eyebrow: string;
  title: string;
  lede: ReactNode;
  alternate?: { href: string; label: string };
  backLink?: { href: string; label: string };
  metaItems?: ContactPageMetaItem[];
  channels?: ReactNode;
  children: ReactNode;
};

export function ContactPageShell({
  eyebrow,
  title,
  lede,
  alternate,
  backLink,
  metaItems,
  channels,
  children,
}: ContactPageShellProps) {
  return (
    <section className="contact-flow-page">
      <div className="contact-flow-page__surface">
        <nav className="contact-flow-page__crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">›</span>
          <Link href="/help">Help</Link>
          <span aria-hidden="true">›</span>
          <span>{title}</span>
        </nav>

        {backLink ? (
          <Link href={backLink.href} className="contact-flow-page__back">
            ← {backLink.label}
          </Link>
        ) : null}

        <header className="contact-flow-page__hero">
          <p className="contact-flow-page__eyebrow">{eyebrow}</p>
          <h1 className="contact-flow-page__title">{title}</h1>
          <p className="contact-flow-page__lede">{lede}</p>
          {alternate ? (
            <p className="contact-flow-page__alternate">
              Need a different channel?{' '}
              <Link href={alternate.href}>{alternate.label}</Link>
            </p>
          ) : null}
        </header>

        {metaItems && metaItems.length > 0 ? (
          <dl className="contact-flow-page__meta">
            {metaItems.map((item) => (
              <div key={item.label} className="contact-flow-page__meta-item">
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}

        {channels}

        {children}
      </div>
    </section>
  );
}
