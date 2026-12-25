import Link from 'next/link';

type CategoryExperiencePlpReturnBarProps = {
  chapterHref: string;
  collectionName: string;
  l1Code: string;
  accent: string;
};

/** Shown on `?plp=1` when entering filter PLP from a premium experience chapter (Phase 6). */
export function CategoryExperiencePlpReturnBar({
  chapterHref,
  collectionName,
  l1Code,
  accent,
}: CategoryExperiencePlpReturnBarProps) {
  return (
    <div
      className="department-plp-return-bar mx-auto w-full max-w-[1600px] px-4 pt-6 sm:px-6"
      data-department-plp-chapter-return={l1Code}
      style={{ ['--department-accent' as string]: accent }}
    >
      <div className="department-plp-return-bar__inner flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200/90 bg-white px-4 py-3 sm:px-5">
        <p className="text-sm text-slate-600">
          Filter view for <span className="font-semibold text-slate-900">{collectionName}</span>
        </p>
        <Link
          href={chapterHref}
          className="department-plp-return-bar__link inline-flex min-h-9 items-center text-sm font-semibold transition hover:underline"
          style={{ color: accent }}
        >
          ← Back to collection mood page
        </Link>
      </div>
    </div>
  );
}
