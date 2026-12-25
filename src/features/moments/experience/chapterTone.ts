/** Visual tone for chapter tiles by manifest `kind`. */
export function chapterKindLabel(kind: string): string {
  if (kind === 'need') return 'Budget edit';
  if (kind === 'category') return 'Shop shelf';
  return 'Explore';
}

export function chapterKindTone(kind: string): { badgeBg: string; badgeText: string; tileRing: string } {
  if (kind === 'need') {
    return {
      badgeBg: 'bg-amber-100',
      badgeText: 'text-amber-900',
      tileRing: 'ring-amber-100/90',
    };
  }
  if (kind === 'category') {
    return {
      badgeBg: 'bg-sky-100',
      badgeText: 'text-sky-900',
      tileRing: 'ring-sky-100/90',
    };
  }
  return {
    badgeBg: 'bg-violet-100',
    badgeText: 'text-violet-900',
    tileRing: 'ring-violet-100/90',
  };
}
