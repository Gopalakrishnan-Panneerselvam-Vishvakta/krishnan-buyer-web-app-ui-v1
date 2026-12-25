import '@/features/catalogue/category-experience/category-tokens.css';
import { CategoryIndexJsonLd } from '@/features/catalogue/category-index/CategoryIndexJsonLd';
import { loadBestsellersRows } from '@/features/catalogue/category-index/loadBestsellersRail';
import { CategoryIndexView } from '@/features/catalogue/components/CategoryIndexView';
import { getCategoryIndex } from '@/lib/bff/catalogue/client';
import type { CategoryIndexResponse } from '@/lib/bff/catalogue/types';
import { buildPageMetadata } from '@/lib/seo/metadata';

export async function generateMetadata() {
  try {
    const index = await getCategoryIndex();
    return buildPageMetadata({
      title: index.seo.title || 'Shop by category',
      description: index.seo.description || index.intro.shortDescription,
      path: index.seo.canonicalPath || '/categories',
      noIndex: !index.seo.indexable,
    });
  } catch {
    return buildPageMetadata({
      title: 'Shop by category',
      description: 'Explore departments and collections across Eythal.',
      path: '/categories',
    });
  }
}

function emptyIndex(): CategoryIndexResponse {
  return {
    seo: {
      title: 'Shop by category',
      description: 'Explore departments and collections across Eythal.',
      canonicalPath: '/categories',
      indexable: true,
    },
    intro: {
      eyebrow: 'Departments',
      heading: 'Shop by category',
      shortDescription: 'Explore curated departments across Eythal.',
      longDescription: '',
    },
    stats: { departmentCount: 0, collectionCount: 0 },
    theme: { accentColor: '', backgroundImageUrl: '' },
    departments: [],
    collections: [],
    discoverySections: [],
    fallback: {
      usedFallbackIntro: true,
      usedFallbackDepartments: true,
      usedFallbackDiscovery: true,
      authoredDepartmentCount: 0,
    },
  };
}

export default async function CategoriesPage() {
  const [indexResult, bestsellers] = await Promise.all([
    getCategoryIndex().catch(() => null),
    loadBestsellersRows(),
  ]);

  const index: CategoryIndexResponse = indexResult ?? emptyIndex();

  return (
    <>
      <CategoryIndexJsonLd index={index} />
      <CategoryIndexView index={index} bestsellers={bestsellers} />
    </>
  );
}
