'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

/** Routes rendered full-bleed without the site header/footer. */
const BARE_ROUTES = new Set(['/login', '/reset-password']);

type SiteChromeProps = {
  header: ReactNode;
  footer: ReactNode;
  children: ReactNode;
};

/**
 * Client shell that decides whether to show the header/footer based on the
 * current pathname. Using usePathname keeps the decision correct across
 * client-side navigations (the root layout does not re-run on soft nav).
 */
export function SiteChrome({ header, footer, children }: SiteChromeProps) {
  const pathname = usePathname();

  if (BARE_ROUTES.has(pathname)) {
    return <>{children}</>;
  }

  const isAccountHub = pathname === '/account' || pathname.startsWith('/account/');
  const isContactFlow = pathname === '/contact' || pathname.startsWith('/contact/');
  const isHelpCentre = pathname === '/help' || pathname.startsWith('/help/');
  const isLegalDocument = pathname === '/terms' || pathname === '/privacy';
  const isSearchPage = pathname === '/search';
  const isMomentsProgramHub = pathname === '/moments';

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:shadow-md"
      >
        Skip to main content
      </a>
      {header}
      {/* Horizontal gutters come from .page-shell — do not strip with -mx-* in pages */}
      <main
        id="main-content"
        className={`page-shell flex-1${
          isSearchPage ? ' page-shell--search' : ''
        } ${
          isSearchPage
            ? 'py-4'
            : isMomentsProgramHub
              ? 'pb-6 pt-0'
              : isAccountHub || isContactFlow || isHelpCentre || isLegalDocument
                ? 'pb-6 pt-3'
                : 'py-6'
        }`}
      >
        {children}
      </main>
      {footer}
    </div>
  );
}
