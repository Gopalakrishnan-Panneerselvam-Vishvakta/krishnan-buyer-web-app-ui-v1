'use client';

import type { CategorySection } from '@/lib/bff/catalogue/types';
import { CategoryPlpFooterMetaProvider } from './category-plp-footer-meta';
import type { PlpFooterMeta } from './plp-footer-sections';
import { CategorySectionVariantProvider, type CategorySectionVariant } from './category-section-variant';
import { CategoryGridSectionView } from './sections/CategoryGridSection';
import { PromoTilesSectionView } from './sections/PromoTilesSection';
import { ProductRailSectionView } from './sections/ProductRailSection';
import { ShopLinksSectionView } from './sections/ShopLinksSection';
import { EditorialSectionView, BuyingGuideSectionView } from './sections/EditorialSection';
import { FaqSectionView } from './sections/FaqTrustSections';
import { RelatedCategoriesSectionView } from './sections/RelatedCategoriesSection';

type CategorySectionRendererProps = {
  sections: CategorySection[];
  variant?: CategorySectionVariant;
  plpFooterMeta?: PlpFooterMeta;
};

function renderSection(section: CategorySection) {
  switch (section.type) {
    case 'categoryGrid':
      return <CategoryGridSectionView key={section.id} section={section} />;
    case 'promoTiles':
      return <PromoTilesSectionView key={section.id} section={section} />;
    case 'productRail':
      return <ProductRailSectionView key={section.id} section={section} />;
    case 'shopByRoom':
    case 'shopByStyle':
      return <ShopLinksSectionView key={section.id} section={section} />;
    case 'editorial':
      return <EditorialSectionView key={section.id} section={section} />;
    case 'buyingGuide':
      return <BuyingGuideSectionView key={section.id} section={section} />;
    case 'faq':
      return <FaqSectionView key={section.id} section={section} />;
    case 'relatedCategories':
      return <RelatedCategoriesSectionView key={section.id} section={section} />;
    default:
      return null;
  }
}

export function CategorySectionRenderer({
  sections,
  variant = 'default',
  plpFooterMeta,
}: CategorySectionRendererProps) {
  if (sections.length === 0) return null;

  const stackClass =
    variant === 'plp-footer' ? 'category-section-stack category-section-stack--plp-footer' : 'category-section-stack';

  const tree = (
    <CategorySectionVariantProvider variant={variant}>
      <div className={stackClass}>{sections.map((section) => renderSection(section))}</div>
    </CategorySectionVariantProvider>
  );

  if (variant === 'plp-footer' && plpFooterMeta) {
    return <CategoryPlpFooterMetaProvider meta={plpFooterMeta}>{tree}</CategoryPlpFooterMetaProvider>;
  }

  return tree;
}

export type { CategorySectionVariant };
