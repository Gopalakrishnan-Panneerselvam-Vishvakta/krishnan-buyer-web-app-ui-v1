import type { CategoryLeafChipView } from '@/lib/bff/catalogue/types';

/** First manifest-ordered L3 leaf — representative shop entry from an L2 chapter (Phase 6). */
export function representativeL3Leaf(
  l3Children: Pick<CategoryLeafChipView, 'path' | 'name'>[],
): Pick<CategoryLeafChipView, 'path' | 'name'> | null {
  return l3Children[0] ?? null;
}
