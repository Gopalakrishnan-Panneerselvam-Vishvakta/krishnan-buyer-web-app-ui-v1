import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DependencyErrorState } from '@/components/common/DependencyErrorState';
import { CategoryPageJsonLd } from '@/features/catalogue/category-experience/CategoryPageJsonLd';
import { CategoryPageView } from '@/features/catalogue/category-experience/CategoryPageView';
import { CategoryDiscoveryView } from '@/features/catalogue/category-experience/CategoryDiscoveryView';
import { discoveryPageToCategoryPage } from '@/features/catalogue/category-experience/discovery-adapters';
import { parseFacetSearchParams } from '@/features/catalogue/category-experience/category-url';
import type { CategoryQueryState } from '@/features/catalogue/category-experience/category-url';
import { isCategoryDiscoveryPageEnabled } from '@/config/category-discovery-features';
import { parseCategorySections } from '@/features/catalogue/category-experience/parse-section';
import {
  CategoryChapterTemplate,
  DepartmentHubView,
  collectionsForDepartment,
  departmentL1Label,
  getDepartmentExperienceTheme,
  isExperienceDepartmentHub,
} from '@/features/catalogue/department-experience';
import { CategoryExperiencePlpReturnBar } from '@/features/catalogue/department-experience/CategoryExperiencePlpReturnBar';
import { collectionsFromExperiencePage } from '@/features/catalogue/department-experience/categoryExperiencePageMappers';
import { getCategoryExperiencePage, getCategoryPage, getCategoryDiscoveryPage } from '@/lib/bff/catalogue/client';
import { BffError } from '@/lib/bff/errors';
import type { CategoryDiscoveryPageResponse, CategoryPageResponse, PlpSort } from '@/lib/bff/catalogue/types';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { isIndexableSite } from '@/lib/seo/indexing';

type PageProps = {
  params: Promise<{ slug: string[] }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function parsePage(value: string | undefined): number {
  const n = Number.parseInt(value ?? '1', 10);
  return Number.isFinite(n) && n > 0 ? n : 1;
}

function parseSort(value: string | undefined): PlpSort {
  if (value === 'title_asc' || value === 'title_desc' || value === 'relevance') {
    return value;
  }
  return 'relevance';
}

function wantsClassicPlp(searchParams: Record<string, string | string[] | undefined>): boolean {
  return searchParams.plp === '1' || searchParams.plp === 'true';
}

function normalizeCategoryPage(raw: CategoryPageResponse): CategoryPageResponse {
  return {
    ...raw,
    sections: parseCategorySections(raw.sections),
  };
}

async function loadCategoryPage(
  slug: string[],
  searchParams: Record<string, string | string[] | undefined>,
): Promise<CategoryPageResponse> {
  const path = `/categories/${slug.join('/')}`;
  const page = await getCategoryPage({
    path,
    page: parsePage(typeof searchParams.page === 'string' ? searchParams.page : undefined),
    pageSize: 24,
    sort: parseSort(typeof searchParams.sort === 'string' ? searchParams.sort : undefined),
    preview: searchParams.preview === 'true' || searchParams.preview === '1',
    facets: parseFacetSearchParams(searchParams),
  });
  return normalizeCategoryPage(page);
}

function categoryQueryStateFromSearchParams(
  searchParams: Record<string, string | string[] | undefined>,
): CategoryQueryState {
  return {
    page: parsePage(typeof searchParams.page === 'string' ? searchParams.page : undefined),
    sort: parseSort(typeof searchParams.sort === 'string' ? searchParams.sort : undefined),
    facets: parseFacetSearchParams(searchParams),
  };
}

async function loadCategoryDiscoveryPage(
  slug: string[],
  searchParams: Record<string, string | string[] | undefined>,
): Promise<CategoryDiscoveryPageResponse> {
  const path = `/categories/${slug.join('/')}`;
  const raw = await getCategoryDiscoveryPage({
    path,
    page: parsePage(typeof searchParams.page === 'string' ? searchParams.page : undefined),
    pageSize: 24,
    sort: parseSort(typeof searchParams.sort === 'string' ? searchParams.sort : undefined),
    preview: searchParams.preview === 'true' || searchParams.preview === '1',
    facets: parseFacetSearchParams(searchParams),
  });
  return {
    ...raw,
    sections: parseCategorySections(raw.sections),
  };
}

async function loadClassicCategoryPayload(
  slug: string[],
  searchParams: Record<string, string | string[] | undefined>,
): Promise<
  | { mode: 'legacy'; page: CategoryPageResponse }
  | { mode: 'discovery'; page: CategoryDiscoveryPageResponse; queryState: CategoryQueryState }
> {
  if (isCategoryDiscoveryPageEnabled()) {
    const page = await loadCategoryDiscoveryPage(slug, searchParams);
    return { mode: 'discovery', page, queryState: categoryQueryStateFromSearchParams(searchParams) };
  }
  return { mode: 'legacy', page: await loadCategoryPage(slug, searchParams) };
}

/**
 * CX3+ — departments with a registered experience theme render the themed
 * hub (hero → 10-collection mosaic → signature rail) instead of the classic
 * department landing. Canonical URL and L3 routes are untouched.
 */
function experienceHubTheme(slug: string[]) {
  if (slug.length !== 1) return null;
  return getDepartmentExperienceTheme(slug[0]!);
}

/**
 * CX16 — 2-segment paths under a registered experience department render the
 * mood chapter template. `?plp=1` keeps the classic GuidedCategoryView escape.
 */
function experienceChapterCodes(slug: string[]): { l1Code: string; l2Slug: string } | null {
  if (slug.length !== 2) return null;
  const l1Code = slug[0]!;
  const l2Slug = slug[1]!;
  if (!isExperienceDepartmentHub(l1Code)) return null;
  return { l1Code, l2Slug };
}

export async function generateMetadata({ params, searchParams }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const query = await searchParams;

  if (!slug?.length) {
    return buildPageMetadata({ title: 'Category not found', description: 'Category not found.', path: '/categories' });
  }

  const hubTheme = experienceHubTheme(slug);
  if (hubTheme) {
    const name = departmentL1Label(hubTheme.l1Code);
    try {
      const page = await getCategoryExperiencePage(hubTheme.l1Code);
      return buildPageMetadata({
        title: page.seo.title || `${name} · Shop by category`,
        description:
          page.seo.description ||
          hubTheme.hubSubtitle ||
          `Ten curated collections in ${name.toLowerCase()} — pick a mood-matched shelf.`,
        path: page.seo.canonicalPath || `/categories/${hubTheme.l1Code}`,
        noIndex: !isIndexableSite() || !page.seo.indexable,
      });
    } catch {
      return buildPageMetadata({
        title: `${name} · Shop by category`,
        description:
          hubTheme.hubSubtitle ??
          `Ten curated collections in ${name.toLowerCase()} — pick a mood-matched shelf.`,
        path: `/categories/${hubTheme.l1Code}`,
        noIndex: !isIndexableSite(),
      });
    }
  }

  const chapter = experienceChapterCodes(slug);
  if (chapter && !wantsClassicPlp(query)) {
    try {
      const page = await getCategoryExperiencePage(chapter.l1Code, chapter.l2Slug);
      return buildPageMetadata({
        title: page.seo.title || `${page.context.name} · ${page.context.l1Name}`,
        description: page.seo.description || page.hero.subtitle,
        path: page.seo.canonicalPath || `/categories/${chapter.l1Code}/${chapter.l2Slug}`,
        image: page.hero.imageUrl || undefined,
        noIndex: !isIndexableSite() || !page.seo.indexable,
      });
    } catch {
      return buildPageMetadata({
        title: `${chapter.l2Slug} · ${departmentL1Label(chapter.l1Code)}`,
        description: 'Browse this collection on Eythal.',
        path: `/categories/${chapter.l1Code}/${chapter.l2Slug}`,
      });
    }
  }

  try {
    const payload = await loadClassicCategoryPayload(slug, query);
    const pageForMeta =
      payload.mode === 'discovery' ? discoveryPageToCategoryPage(payload.page) : payload.page;
    const indexable = isIndexableSite() && pageForMeta.seo.indexable;
    return buildPageMetadata({
      title: pageForMeta.seo.title || pageForMeta.category.name,
      description: pageForMeta.seo.description || pageForMeta.intro.shortDescription,
      path: pageForMeta.seo.canonicalPath || pageForMeta.category.path,
      image: pageForMeta.hero.imageUrl || undefined,
      noIndex: !indexable,
    });
  } catch {
    return buildPageMetadata({
      title: 'Category',
      description: 'Browse categories on Eythal.',
      path: `/categories/${slug.join('/')}`,
    });
  }
}

export default async function CategorySlugPage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const query = await searchParams;

  if (!slug?.length) {
    notFound();
  }

  const hubTheme = experienceHubTheme(slug);
  if (hubTheme) {
    const manifestCollections = collectionsForDepartment(hubTheme.l1Code);
    let experiencePage = null;
    try {
      experiencePage = await getCategoryExperiencePage(hubTheme.l1Code);
    } catch (error) {
      if (error instanceof BffError && error.status === 404) {
        notFound();
      }
    }
    const collections = collectionsFromExperiencePage(experiencePage, manifestCollections);
    if (collections.length === 0) {
      notFound();
    }
    return (
      <DepartmentHubView
        theme={hubTheme}
        collections={collections}
        heroImageUrl={experiencePage?.hero?.imageUrl}
        rails={experiencePage?.rails ?? []}
      />
    );
  }

  const chapter = experienceChapterCodes(slug);
  if (chapter && !wantsClassicPlp(query)) {
    try {
      const page = await getCategoryExperiencePage(chapter.l1Code, chapter.l2Slug);
      return <CategoryChapterTemplate page={page} />;
    } catch (error) {
      if (error instanceof BffError && error.status === 404) {
        notFound();
      }
      return (
        <main className="mx-auto w-full max-w-[1600px] px-[var(--page-gutter)] py-6 sm:px-[var(--page-gutter-md)] lg:py-8 xl:px-[var(--page-gutter-lg)]">
          <DependencyErrorState
            title="This collection isn't loading right now"
            detail="Please refresh in a moment while we reconnect to the catalogue."
            retryHref={`/categories/${chapter.l1Code}/${chapter.l2Slug}`}
          />
        </main>
      );
    }
  }

  try {
    const payload = await loadClassicCategoryPayload(slug, query);
    const jsonLdPage =
      payload.mode === 'discovery' ? discoveryPageToCategoryPage(payload.page) : payload.page;
    const chapterCodes = experienceChapterCodes(slug);
    const hubTheme = chapterCodes ? getDepartmentExperienceTheme(chapterCodes.l1Code) : null;
    const chapterHref =
      chapterCodes && wantsClassicPlp(query)
        ? `/categories/${chapterCodes.l1Code}/${chapterCodes.l2Slug}`
        : null;

    return (
      <>
        <CategoryPageJsonLd page={jsonLdPage} />
        {hubTheme?.premiumHub && chapterHref ? (
          <CategoryExperiencePlpReturnBar
            chapterHref={chapterHref}
            collectionName={jsonLdPage.category.name}
            l1Code={hubTheme.l1Code}
            accent={hubTheme.accent}
          />
        ) : null}
        <div
          className={hubTheme?.premiumHub && chapterHref ? 'department-plp-from-chapter' : undefined}
          data-department-plp-from-chapter={hubTheme?.premiumHub && chapterHref ? hubTheme.l1Code : undefined}
          style={
            hubTheme?.premiumHub && chapterHref
              ? { ['--department-accent' as string]: hubTheme.accent }
              : undefined
          }
        >
          {payload.mode === 'discovery' ? (
            <CategoryDiscoveryView page={payload.page} queryState={payload.queryState} />
          ) : (
            <CategoryPageView page={payload.page} />
          )}
        </div>
      </>
    );
  } catch (error) {
    if (error instanceof BffError && error.status === 404) {
      notFound();
    }
    // Dependency failure — distinct from a legitimate zero-result page, which
    // CategoryProductListView renders as its own friendly empty state.
    return (
      <main className="mx-auto w-full max-w-[1600px] px-[var(--page-gutter)] py-6 sm:px-[var(--page-gutter-md)] lg:py-8 xl:px-[var(--page-gutter-lg)]">
        <DependencyErrorState
          title="This category isn't loading right now"
          detail="Please refresh in a moment while we reconnect to the catalogue."
          retryHref={`/categories/${slug.join('/')}`}
        />
      </main>
    );
  }
}
