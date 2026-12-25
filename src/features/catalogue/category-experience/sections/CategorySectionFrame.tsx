import type { ReactNode } from 'react';
import {
  categorySectionAnchorId,
  categorySectionHeadingId,
} from '../category-section-ids';
import { useCategorySectionVariant } from '../category-section-variant';

type CategorySectionFrameProps = {
  sectionId: string;
  children: ReactNode;
  /** Extra classes on the outer `<section>` (default variant only). */
  className?: string;
};

export function CategorySectionFrame({ sectionId, children, className = '' }: CategorySectionFrameProps) {
  const variant = useCategorySectionVariant();
  const isFooter = variant === 'plp-footer';

  const anchorId = categorySectionAnchorId(sectionId);
  const headingId = categorySectionHeadingId(sectionId);

  if (isFooter) {
    return (
      <section
        id={anchorId}
        aria-labelledby={headingId}
        className="category-section-panel category-section-anchor"
      >
        {children}
      </section>
    );
  }

  return (
    <section
      id={anchorId}
      aria-labelledby={headingId}
      className={[className, 'category-section-anchor'].filter(Boolean).join(' ') || undefined}
    >
      {children}
    </section>
  );
}
