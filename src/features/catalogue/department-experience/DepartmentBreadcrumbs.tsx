import Link from 'next/link';
import { SHOP_BY_CATEGORIES_INDEX_PATH } from './departmentLabels';

type DepartmentBreadcrumbsProps = {
  l1Name: string;
  l1Href: string;
  collectionName?: string;
};

export function DepartmentBreadcrumbs({ l1Name, l1Href, collectionName }: DepartmentBreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-slate-600">
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link
            href={SHOP_BY_CATEGORIES_INDEX_PATH}
            className="font-semibold text-[var(--brand-link)] hover:underline"
          >
            Shop By Categories
          </Link>
        </li>
        <li aria-hidden className="text-slate-400">
          /
        </li>
        <li>
          {collectionName ? (
            <Link href={l1Href} className="font-semibold text-[var(--brand-link)] hover:underline">
              {l1Name}
            </Link>
          ) : (
            <span className="font-semibold text-slate-900">{l1Name}</span>
          )}
        </li>
        {collectionName ? (
          <>
            <li aria-hidden className="text-slate-400">
              /
            </li>
            <li>
              <span className="font-semibold text-slate-900">{collectionName}</span>
            </li>
          </>
        ) : null}
      </ol>
    </nav>
  );
}
