import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  departmentAccentStyle,
  departmentIndexTheme,
  departmentThemedTileUrl,
} from './departmentTheming.ts';

describe('category index department theming (CX2)', () => {
  it('marks the ten locked departments as themed with their accent', () => {
    const kids = departmentIndexTheme('kids-exclusive');
    assert.equal(kids.themed, true);
    assert.equal(kids.accent, '#e8590c');
    assert.ok(kids.tagline.length > 0);
  });

  it('falls back to unthemed for unknown codes', () => {
    const unknown = departmentIndexTheme('not-a-department');
    assert.equal(unknown.themed, false);
    assert.deepEqual(departmentAccentStyle('not-a-department'), {});
    assert.equal(departmentThemedTileUrl('not-a-department'), '');
  });

  it('returns experience tile art path for locked departments', () => {
    assert.equal(
      departmentThemedTileUrl('lighting'),
      '/assets/categories-experience/lighting/tile-bg.svg',
    );
  });

  it('exposes the accent as --index-accent custom property', () => {
    const style = departmentAccentStyle('home-decor') as Record<string, string>;
    assert.equal(style['--index-accent'], '#be123c');
  });
});
