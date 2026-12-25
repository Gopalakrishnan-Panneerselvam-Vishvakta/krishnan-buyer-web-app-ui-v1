import Link from 'next/link';
import { FIND_YOUR_MOMENTS_HUB_PATH, FIND_YOUR_MOMENTS_LABEL } from './labels';

type MomentBreadcrumbsProps = {
  l1Name: string;
  l1Code: string;
  chapterName?: string;
};

export function MomentBreadcrumbs({ l1Name, l1Code, chapterName }: MomentBreadcrumbsProps) {
  const hubHref = `/moments/${l1Code}`;
  const isHub = !chapterName;

  return (
    <nav aria-label="Breadcrumb" className="text-sm text-slate-600">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <Link href="/" className="font-medium text-[var(--brand-link)] hover:underline">
            Home
          </Link>
        </li>
        <li className="flex items-center gap-1.5">
          <span aria-hidden className="text-slate-300">
            /
          </span>
          {isHub ? (
            <Link
              href={FIND_YOUR_MOMENTS_HUB_PATH}
              className="font-medium text-[var(--brand-link)] hover:underline"
            >
              {FIND_YOUR_MOMENTS_LABEL}
            </Link>
          ) : (
            <Link
              href={FIND_YOUR_MOMENTS_HUB_PATH}
              className="font-medium text-[var(--brand-link)] hover:underline"
            >
              {FIND_YOUR_MOMENTS_LABEL}
            </Link>
          )}
        </li>
        <li className="flex items-center gap-1.5">
          <span aria-hidden className="text-slate-300">
            /
          </span>
          {isHub ? (
            <span className="font-semibold text-slate-900" aria-current="page">
              {l1Name}
            </span>
          ) : (
            <Link href={hubHref} className="font-medium text-[var(--brand-link)] hover:underline">
              {l1Name}
            </Link>
          )}
        </li>
        {chapterName ? (
          <li className="flex items-center gap-1.5">
            <span aria-hidden className="text-slate-300">
              /
            </span>
            <span className="font-semibold text-slate-900" aria-current="page">
              {chapterName}
            </span>
          </li>
        ) : null}
      </ol>
    </nav>
  );
}
