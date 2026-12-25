import Link from 'next/link';
import type { CollectionTileInput } from './SubsectionMosaic';

type DepartmentHubQuickJumpProps = {
  l1Code: string;
  collections: CollectionTileInput[];
  accent: string;
  label?: string;
  /** Render as a compact single-line scroll rail (used inside the hero banner). */
  inHero?: boolean;
};

/**
 * Home-style wayfinding pill rail — one chip per collection.
 * Standalone above the mosaic, or `inHero` as a compact row at the hero's base.
 */
export function DepartmentHubQuickJump({
  l1Code,
  collections,
  accent,
  label = 'Jump to',
  inHero = false,
}: DepartmentHubQuickJumpProps) {
  if (collections.length === 0) return null;

  return (
    <nav
      className={`department-quick-jump${inHero ? ' department-quick-jump--hero' : ''}`}
      data-department-quick-jump={l1Code}
      aria-label="Jump to a collection"
      style={{ ['--department-accent' as string]: accent }}
    >
      {label ? <p className="department-quick-jump__label">{label}</p> : null}
      <ul className="department-quick-jump__list">
        {collections.map((collection) => (
          <li key={collection.slug}>
            <Link href={`/categories/${l1Code}/${collection.slug}`} className="department-quick-jump__chip">
              {collection.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
