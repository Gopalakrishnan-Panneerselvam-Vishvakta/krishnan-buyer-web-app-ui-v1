import Link from 'next/link';
import { FIND_YOUR_OFFERS_HUB_PATH } from '@/features/offers/labels';

type OfferBreadcrumbsProps = {
  l1Name: string;
  l1Href: string;
  subsectionName?: string;
};

export function OfferBreadcrumbs({ l1Name, l1Href, subsectionName }: OfferBreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-slate-600">
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link href={FIND_YOUR_OFFERS_HUB_PATH} className="font-semibold text-[var(--brand-link)] hover:underline">
            Offers
          </Link>
        </li>
        <li aria-hidden className="text-slate-400">
          /
        </li>
        <li>
          {subsectionName ? (
            <Link href={l1Href} className="font-semibold text-[var(--brand-link)] hover:underline">
              {l1Name}
            </Link>
          ) : (
            <span className="font-semibold text-slate-900">{l1Name}</span>
          )}
        </li>
        {subsectionName ? (
          <>
            <li aria-hidden className="text-slate-400">
              /
            </li>
            <li>
              <span className="font-semibold text-slate-900">{subsectionName}</span>
            </li>
          </>
        ) : null}
      </ol>
    </nav>
  );
}
