import { categorySectionHeadingId } from '../category-section-ids';
import { ceTokens } from '../tokens';
import { useCategorySectionVariant } from '../category-section-variant';

type CategorySectionHeaderProps = {
  sectionId: string;
  title: string;
  subtitle?: string;
};

export function CategorySectionHeader({ sectionId, title, subtitle }: CategorySectionHeaderProps) {
  const variant = useCategorySectionVariant();
  const isFooter = variant === 'plp-footer';

  return (
    <header className={isFooter ? 'category-section-header category-section-header--footer' : undefined}>
      <h2
        id={categorySectionHeadingId(sectionId)}
        className={
          isFooter
            ? 'ce-section-lead text-lg font-bold tracking-tight text-slate-900 sm:text-xl'
            : `${ceTokens.sectionHeading} ce-section-lead`
        }
      >
        {title}
      </h2>
      {subtitle ? (
        <p
          className={
            isFooter
              ? 'category-section-header__subtitle mt-1 text-xs font-medium text-slate-500 sm:text-sm'
              : ceTokens.sectionSubtitle
          }
        >
          {subtitle}
        </p>
      ) : null}
    </header>
  );
}
