import type { OfferKind } from './mood/types';

export function offerKindLabel(kind: OfferKind | string): string {
  if (kind === 'explore') return 'Explore';
  if (kind === 'mechanic') return 'Deal type';
  return 'Category';
}

export function offerKindTone(kind: OfferKind | string): {
  badgeBg: string;
  badgeText: string;
} {
  if (kind === 'explore') {
    return { badgeBg: 'bg-[var(--brand-blue)]/10', badgeText: 'text-[var(--brand-blue)]' };
  }
  if (kind === 'mechanic') {
    return { badgeBg: 'bg-rose-100', badgeText: 'text-rose-800' };
  }
  return { badgeBg: 'bg-slate-100', badgeText: 'text-slate-700' };
}
