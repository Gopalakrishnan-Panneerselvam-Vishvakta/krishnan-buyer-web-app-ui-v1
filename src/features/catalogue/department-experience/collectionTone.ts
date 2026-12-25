import type { CatxKind } from './mood/types';

export function collectionKindLabel(kind: CatxKind | string): string {
  if (kind === 'department') return 'Department';
  return 'Collection';
}

export function collectionKindTone(kind: CatxKind | string): {
  badgeBg: string;
  badgeText: string;
} {
  if (kind === 'department') {
    return { badgeBg: 'bg-[var(--brand-blue)]/10', badgeText: 'text-[var(--brand-blue)]' };
  }
  return { badgeBg: 'bg-slate-100', badgeText: 'text-slate-700' };
}
