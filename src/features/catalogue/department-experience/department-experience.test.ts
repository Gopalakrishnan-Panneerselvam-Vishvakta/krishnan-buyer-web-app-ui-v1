import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  applyMoodDesignToTheme,
  deriveCategoryMood,
  moodProfileToMood,
} from './mood/deriveCategoryMood.ts';
import { DEPARTMENT_L1_CODES, getDepartmentTheme, listDepartmentThemes } from './themes/registry.ts';
import { departmentL1Label } from './departmentLabels.ts';
import {
  getDepartmentExperienceTheme,
  isExperienceDepartmentHub,
  listExperienceDepartmentHubCodes,
} from './l1Hubs.ts';
import {
  collectionsForDepartment,
  departmentIndexStats,
  listCollectionChapterStaticParams,
  listDepartmentHubStaticParams,
} from './manifestFromCatalog.ts';
import { collectionsFromExperiencePage } from './categoryExperiencePageMappers.ts';
import { representativeL3Leaf } from './chapterL3Links.ts';

describe('department experience CX1', () => {
  it('registers eleven department themes matching CX0 codes', () => {
    assert.equal(listDepartmentThemes().length, 11);
    assert.deepEqual([...DEPARTMENT_L1_CODES].sort(), [
      'beds-and-mattresses',
      'electronics',
      'furniture-home-and-office',
      'home-and-living-furnishings',
      'home-appliances',
      'home-decor',
      'kids-exclusive',
      'kitchen-and-dining',
      'lighting',
      'spiritual-divine',
      'sports-and-fitness',
    ]);
  });

  it('returns stable theme tokens per l1Code', () => {
    const theme = getDepartmentTheme('kids-exclusive');
    assert.equal(theme.accent, '#e8590c');
    assert.ok(theme.heroGradient.includes('from-'));
  });

  it('reads 10 collections per department from the CX0 manifest', () => {
    const stats = departmentIndexStats();
    assert.equal(stats.l1Count, 11);
    assert.equal(stats.l2Count, 110);
    for (const { l1Code } of listDepartmentHubStaticParams()) {
      assert.equal(collectionsForDepartment(l1Code).length, 10, l1Code);
    }
    assert.equal(listCollectionChapterStaticParams().length, 110);
  });

  it('derives fallback mood from the department tone map', () => {
    const mood = deriveCategoryMood({
      l1Code: 'kids-exclusive',
      categoryCode: 'kids-exclusive--soft-toys',
      slug: 'soft-toys',
      name: 'Soft Toys',
    });
    assert.equal(mood.moodId, 'kids-exclusive--soft-toys');
    assert.equal(mood.tone, 'playful');
  });

  it('maps BFF-shaped moodProfile to chapter mood', () => {
    const mood = moodProfileToMood(
      {
        moodId: 'lighting--table-lamps',
        tone: 'glow',
        primaryQueryType: 'category',
        primaryQuerySummary: 'Table lamps from 8 shelves',
        railsOrigin: 'mood_catalog',
        design: { accent: '#b45309', accentSoft: '#fef9c3' },
        railLabels: { primary: 'Table lamps to love' },
      },
      'Table Lamps',
    );
    assert.equal(mood.tone, 'glow');
    assert.equal(mood.headline, 'Table lamps to love');
  });

  it('merges mood design tokens into the department theme', () => {
    const base = getDepartmentTheme('home-decor');
    const merged = applyMoodDesignToTheme(base, {
      moodId: 'home-decor--wall-decor',
      tone: 'curated',
      primaryQueryType: 'category',
      primaryQuerySummary: 'Wall decor',
      railsOrigin: 'mood_catalog',
      design: {
        accent: '#9f1239',
        heroGradient: 'from-rose-50 via-white to-amber-50',
        accentSoft: '#fecdd3',
      },
    });
    assert.equal(merged.accent, '#9f1239');
    assert.equal(merged.heroGradient, 'from-rose-50 via-white to-amber-50');
  });

  it('maps display labels for departments', () => {
    assert.equal(departmentL1Label('spiritual-divine'), 'Spiritual | Divine');
  });

  it('maps experience page subsections to mosaic tiles (CX15)', () => {
    const fallback = collectionsForDepartment('kids-exclusive');
    assert.equal(fallback.length, 10);
    const mapped = collectionsFromExperiencePage(
      {
        subsections: [
          {
            slug: 'soft-toys',
            name: 'Soft Toys API',
            kind: 'collection',
          },
        ],
      },
      fallback,
    );
    assert.equal(mapped.length, 1);
    assert.equal(mapped[0]?.slug, 'soft-toys');
    assert.equal(mapped[0]?.name, 'Soft Toys API');
    assert.deepEqual(collectionsFromExperiencePage(null, fallback), fallback);
  });
});

describe('department L1 hubs (CX3–CX12)', () => {
  it('registers furniture-home-and-office with a full experience theme (CX3)', () => {
    assert.ok(isExperienceDepartmentHub('furniture-home-and-office'));
    const theme = getDepartmentExperienceTheme('furniture-home-and-office');
    assert.ok(theme);
    assert.equal(theme!.accent, getDepartmentTheme('furniture-home-and-office').accent);
    assert.ok(theme!.signatureMood.query.length > 0);
    assert.ok(theme!.hubSubtitle && theme!.hubSubtitle.length > 0);
  });

  it('registers kids-exclusive with a full experience theme (CX4)', () => {
    assert.ok(isExperienceDepartmentHub('kids-exclusive'));
    const theme = getDepartmentExperienceTheme('kids-exclusive');
    assert.ok(theme);
    assert.equal(theme!.accent, getDepartmentTheme('kids-exclusive').accent);
    assert.equal(theme!.signatureMood.query, 'kids');
  });

  it('registers beds-and-mattresses with a full experience theme (CX5)', () => {
    assert.ok(isExperienceDepartmentHub('beds-and-mattresses'));
    const theme = getDepartmentExperienceTheme('beds-and-mattresses');
    assert.ok(theme);
    assert.equal(theme!.accent, getDepartmentTheme('beds-and-mattresses').accent);
    assert.equal(theme!.signatureMood.query, 'sleep');
  });

  it('registers home-and-living-furnishings with a full experience theme (CX6)', () => {
    assert.ok(isExperienceDepartmentHub('home-and-living-furnishings'));
    const theme = getDepartmentExperienceTheme('home-and-living-furnishings');
    assert.ok(theme);
    assert.equal(theme!.accent, getDepartmentTheme('home-and-living-furnishings').accent);
    assert.equal(theme!.signatureMood.query, 'bath');
  });

  it('registers kitchen-and-dining with a full experience theme (CX7)', () => {
    assert.ok(isExperienceDepartmentHub('kitchen-and-dining'));
    const theme = getDepartmentExperienceTheme('kitchen-and-dining');
    assert.ok(theme);
    assert.equal(theme!.accent, getDepartmentTheme('kitchen-and-dining').accent);
    assert.equal(theme!.signatureMood.query, 'kitchen');
  });

  it('registers lighting with a full experience theme (CX8)', () => {
    assert.ok(isExperienceDepartmentHub('lighting'));
    const theme = getDepartmentExperienceTheme('lighting');
    assert.ok(theme);
    assert.equal(theme!.accent, getDepartmentTheme('lighting').accent);
    assert.equal(theme!.signatureMood.query, 'lamp');
  });

  it('registers home-decor with a full experience theme (CX9)', () => {
    assert.ok(isExperienceDepartmentHub('home-decor'));
    const theme = getDepartmentExperienceTheme('home-decor');
    assert.ok(theme);
    assert.equal(theme!.accent, getDepartmentTheme('home-decor').accent);
    assert.equal(theme!.signatureMood.query, 'decor');
  });

  it('registers sports-and-fitness with a full experience theme (CX10)', () => {
    assert.ok(isExperienceDepartmentHub('sports-and-fitness'));
    const theme = getDepartmentExperienceTheme('sports-and-fitness');
    assert.ok(theme);
    assert.equal(theme!.accent, getDepartmentTheme('sports-and-fitness').accent);
    assert.equal(theme!.signatureMood.query, 'badminton');
  });

  it('registers home-appliances with a full experience theme (CX11)', () => {
    assert.ok(isExperienceDepartmentHub('home-appliances'));
    const theme = getDepartmentExperienceTheme('home-appliances');
    assert.ok(theme);
    assert.equal(theme!.accent, getDepartmentTheme('home-appliances').accent);
    assert.equal(theme!.signatureMood.query, 'stabilizer');
  });

  it('registers spiritual-divine with a full experience theme (CX12)', () => {
    assert.ok(isExperienceDepartmentHub('spiritual-divine'));
    const theme = getDepartmentExperienceTheme('spiritual-divine');
    assert.ok(theme);
    assert.equal(theme!.accent, getDepartmentTheme('spiritual-divine').accent);
    assert.equal(theme!.signatureMood.query, 'incense');
  });

  it('registers electronics with a full experience theme', () => {
    assert.ok(isExperienceDepartmentHub('electronics'));
    const theme = getDepartmentExperienceTheme('electronics');
    assert.ok(theme);
    assert.equal(theme!.accent, getDepartmentTheme('electronics').accent);
    assert.equal(theme!.signatureMood.query, 'led tv');
    assert.equal(departmentL1Label('electronics'), 'Electronics');
  });

  it('registers all eleven department experience hubs', () => {
    assert.deepEqual(listExperienceDepartmentHubCodes().sort(), [
      'beds-and-mattresses',
      'electronics',
      'furniture-home-and-office',
      'home-and-living-furnishings',
      'home-appliances',
      'home-decor',
      'kids-exclusive',
      'kitchen-and-dining',
      'lighting',
      'spiritual-divine',
      'sports-and-fitness',
    ]);
  });

  it('picks first L3 leaf as representative shop CTA (Phase 6)', () => {
    const leaf = representativeL3Leaf([
      { code: 'a', name: 'Sectionals', path: '/categories/furniture-home-and-office/sofas/sectionals' },
      { code: 'b', name: 'Recliners', path: '/categories/furniture-home-and-office/sofas/recliners' },
    ]);
    assert.equal(leaf?.name, 'Sectionals');
    assert.equal(leaf?.path, '/categories/furniture-home-and-office/sofas/sectionals');
    assert.equal(representativeL3Leaf([]), null);
  });
});
