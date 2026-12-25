'use client';

import Link from 'next/link';
import { useCategoryPlpFooterMeta } from '../category-plp-footer-meta';
import { useCategorySectionVariant } from '../category-section-variant';
import { trimCategoryProse } from '../plp-footer-sections';
import { CategorySectionFrame } from './CategorySectionFrame';
import { CategorySectionHeader } from './CategorySectionHeader';

type Props = { section: import('@/lib/bff/catalogue/types').EditorialSection };

export function EditorialSectionView({ section }: Props) {
  const variant = useCategorySectionVariant();
  const footerMeta = useCategoryPlpFooterMeta();
  if (!section.body?.trim()) return null;

  const isFooter = variant === 'plp-footer';
  const useFallbackCopy = footerMeta.usedFallbackSections || footerMeta.usedFallbackIntro;
  const displayBody = isFooter && useFallbackCopy ? trimCategoryProse(section.body) : section.body;

  const bodyBlock = (
    <p className="category-section-prose mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-600 sm:text-base">
      {displayBody}
    </p>
  );

  if (isFooter && useFallbackCopy) {
    return (
      <CategorySectionFrame sectionId={section.id}>
        <details className="category-about-disclosure group">
          <summary className="category-interactive-focus cursor-pointer list-none outline-none marker:content-none [&::-webkit-details-marker]:hidden">
            <CategorySectionHeader sectionId={section.id} title="About this category" />
            <span className="mt-2 inline-flex text-xs font-semibold text-[var(--brand-blue)] group-open:hidden">
              Read more
            </span>
          </summary>
          {bodyBlock}
        </details>
      </CategorySectionFrame>
    );
  }

  if (isFooter) {
    return (
      <CategorySectionFrame sectionId={section.id}>
        <CategorySectionHeader sectionId={section.id} title={section.title} subtitle={section.subtitle} />
        {bodyBlock}
      </CategorySectionFrame>
    );
  }

  return (
    <CategorySectionFrame
      sectionId={section.id}
      className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-black/5"
    >
      <CategorySectionHeader sectionId={section.id} title={section.title} subtitle={section.subtitle} />
      {bodyBlock}
    </CategorySectionFrame>
  );
}

export function BuyingGuideSectionView({
  section,
}: {
  section: import('@/lib/bff/catalogue/types').BuyingGuideSection;
}) {
  const variant = useCategorySectionVariant();
  if (variant === 'plp-footer') {
    return null;
  }

  const content = (
    <>
      <CategorySectionHeader sectionId={section.id} title={section.title} subtitle={section.subtitle} />
      <p className="category-section-prose mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
        {section.body}
      </p>
      {section.href && section.ctaLabel ? (
        <Link
          href={section.href}
          className="mt-4 inline-flex rounded-md bg-[var(--brand-blue)] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[var(--brand-blue-dark)]"
        >
          {section.ctaLabel}
        </Link>
      ) : null}
    </>
  );

  return (
    <CategorySectionFrame
      sectionId={section.id}
      className="rounded-xl bg-gradient-to-br from-slate-50 to-white p-6 shadow-sm ring-1 ring-black/5"
    >
      {content}
    </CategorySectionFrame>
  );
}
