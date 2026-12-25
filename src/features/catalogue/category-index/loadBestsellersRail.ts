import 'server-only';

import { resolveMediaUrl } from '@/lib/assets';
import { getCategoryPage } from '@/lib/bff/catalogue/client';
import type { PlpProductCardView } from '@/lib/bff/catalogue/types';
import { searchProducts } from '@/lib/bff/search/client';
import { toPlpCard } from '@/features/marketplace/product-hit';

/** Row 1 — Kitchen, Home, Furniture departments. */
const ROW_ONE_PATHS = [
  '/categories/kitchen-and-dining',
  '/categories/home-decor',
  '/categories/home-and-living-furnishings',
  '/categories/furniture-home-and-office',
] as const;

/** Row 2 — Gifts-adjacent, Lighting, Sports, Spiritual departments. */
const ROW_TWO_PATHS = [
  '/categories/kids-exclusive',
  '/categories/lighting',
  '/categories/sports-and-fitness',
  '/categories/spiritual-divine',
] as const;

const PER_DEPARTMENT = 3;
const ROW_LIMIT = 8;

export type BestsellersRows = {
  title: string;
  subtitle: string;
  /** Kitchen / Home / Furniture — loaded via its own department queries. */
  rowOne: PlpProductCardView[];
  /** Gifts / Lifestyle — loaded via a separate set of department queries. */
  rowTwo: PlpProductCardView[];
};

function withResolvedMedia(item: PlpProductCardView): PlpProductCardView {
  return {
    ...item,
    thumbnailUrl: resolveMediaUrl(item.thumbnailUrl),
  };
}

function bestsellersScore(item: PlpProductCardView): number {
  const rating = item.ratingAverage ?? 0;
  const count = item.ratingCount ?? 0;
  return rating * Math.log10(count + 10);
}

function interleave(pools: PlpProductCardView[][], limit: number): PlpProductCardView[] {
  const seen = new Set<string>();
  const out: PlpProductCardView[] = [];
  let depth = 0;
  let progressed = true;

  while (progressed && out.length < limit) {
    progressed = false;
    for (const pool of pools) {
      const item = pool[depth];
      if (!item || seen.has(item.id)) continue;
      seen.add(item.id);
      out.push(item);
      progressed = true;
      if (out.length >= limit) break;
    }
    depth += 1;
  }

  return out;
}

async function loadRowFromDepartments(
  paths: readonly string[],
): Promise<PlpProductCardView[]> {
  const pages = await Promise.all(
    paths.map((path) =>
      getCategoryPage({ path, page: 1, pageSize: PER_DEPARTMENT + 2 }).catch(() => null),
    ),
  );

  const pools = pages
    .map((page) =>
      (page?.products.items ?? [])
        .map(withResolvedMedia)
        .sort((a, b) => bestsellersScore(b) - bestsellersScore(a))
        .slice(0, PER_DEPARTMENT),
    )
    .filter((pool) => pool.length > 0);

  return interleave(pools, ROW_LIMIT);
}

/** Fallback when a department fan-out returns too few items. */
async function loadRowFromSearch(page: number): Promise<PlpProductCardView[]> {
  const result = await searchProducts({
    q: '',
    sort: 'rating_desc',
    page,
    pageSize: ROW_LIMIT,
  });

  return result.items.map((hit) => withResolvedMedia(toPlpCard(hit)));
}

function excludeIds(
  items: PlpProductCardView[],
  exclude: Set<string>,
): PlpProductCardView[] {
  return items.filter((item) => !exclude.has(item.id));
}

/**
 * Loads two independently queried bestsellers rows for `/categories`.
 * Row 1 and row 2 hit different department path sets (and different search
 * pages as fallback). Fail-soft: returns null when both rows are empty.
 */
export async function loadBestsellersRows(): Promise<BestsellersRows | null> {
  try {
    const [rowOneRaw, rowTwoRaw] = await Promise.all([
      loadRowFromDepartments(ROW_ONE_PATHS),
      loadRowFromDepartments(ROW_TWO_PATHS),
    ]);

    let rowOne = rowOneRaw;
    let rowTwo = rowTwoRaw;

    if (rowOne.length < 4) {
      const fallback = await loadRowFromSearch(1).catch(() => []);
      const seen = new Set(rowOne.map((item) => item.id));
      for (const item of fallback) {
        if (seen.has(item.id)) continue;
        seen.add(item.id);
        rowOne.push(item);
        if (rowOne.length >= ROW_LIMIT) break;
      }
    }

    if (rowTwo.length < 4) {
      const exclude = new Set(rowOne.map((item) => item.id));
      const fallback = excludeIds(await loadRowFromSearch(2).catch(() => []), exclude);
      const seen = new Set(rowTwo.map((item) => item.id));
      for (const item of fallback) {
        if (seen.has(item.id) || exclude.has(item.id)) continue;
        seen.add(item.id);
        rowTwo.push(item);
        if (rowTwo.length >= ROW_LIMIT) break;
      }
    }

    // Keep rows disjoint even when both department queries succeed.
    const rowOneIds = new Set(rowOne.map((item) => item.id));
    rowTwo = excludeIds(rowTwo, rowOneIds);

    if (rowOne.length === 0 && rowTwo.length === 0) return null;

    return {
      title: 'Bestsellers across departments',
      subtitle: 'Top-selling picks from Kitchen, Home, Gifts, and more',
      rowOne: rowOne.slice(0, ROW_LIMIT),
      rowTwo: rowTwo.slice(0, ROW_LIMIT),
    };
  } catch {
    return null;
  }
}
