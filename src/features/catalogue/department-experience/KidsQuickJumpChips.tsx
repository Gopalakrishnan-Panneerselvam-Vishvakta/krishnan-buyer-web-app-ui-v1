import Link from 'next/link';
import { KIDS_PREMIUM_COLLECTIONS } from './kids/kidsPremiumLock';
import { kidsChapterGlyph } from './kids/kidsChapterGlyphs';
import type { CollectionTileInput } from './SubsectionMosaic';

const SHORT_LABELS = new Map(
  KIDS_PREMIUM_COLLECTIONS.map((c) => {
    const short =
      c.slug === 'kids-clothing-accessories'
        ? 'Accessories'
        : c.slug === 'learning-and-play'
          ? 'Learning'
          : c.slug === 'kids-room-decor'
            ? 'Room decor'
            : c.manifestName.replace(/^Kids\s+/i, '');
    return [c.slug, short] as const;
  }),
);

type KidsQuickJumpChipsProps = {
  l1Code: string;
  collections: CollectionTileInput[];
  /** Compact horizontal rail pinned inside the storybook hero banner. */
  inHero?: boolean;
};

/** Soft chapter tabs for the storybook hub. */
export function KidsQuickJumpChips({ l1Code, collections, inHero = false }: KidsQuickJumpChipsProps) {
  if (collections.length === 0) return null;

  return (
    <nav
      className={`kids-quick-jump kids-chapter-tabs${inHero ? ' kids-quick-jump--hero' : ''}`}
      data-kids-quick-jump={l1Code}
      data-kids-chapter-tabs={l1Code}
      aria-label="Browse kids story chapters"
    >
      {inHero ? null : <p className="kids-quick-jump__label">Chapters</p>}
      <ul className="kids-quick-jump__list">
        {collections.map((collection, index) => {
          const label = SHORT_LABELS.get(collection.slug) ?? collection.name;
          const glyph = kidsChapterGlyph(collection.slug);
          return (
            <li key={collection.slug}>
              <Link
                href={`/categories/${l1Code}/${collection.slug}`}
                className={`kids-quick-jump__chip kids-quick-jump__chip--story kids-quick-jump__chip--tone-${index % 3}`}
              >
                <span className="kids-quick-jump__glyph" aria-hidden>
                  {glyph}
                </span>
                <span className="kids-quick-jump__name">{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
