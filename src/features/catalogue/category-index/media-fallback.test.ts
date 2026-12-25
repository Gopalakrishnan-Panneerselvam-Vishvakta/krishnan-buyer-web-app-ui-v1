import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import {
  departmentFallbackGradient,
  departmentMediaUrl,
  departmentMonogram,
  mosaicSpanClass,
} from './media-fallback.ts';

const __dirname = dirname(fileURLToPath(import.meta.url));

describe('category index media-fallback helpers', () => {
  it('prefers banner over thumbnail', () => {
    assert.equal(departmentMediaUrl('/banner.svg', '/thumb.svg'), '/banner.svg');
    assert.equal(departmentMediaUrl('', '/thumb.svg'), '/thumb.svg');
    assert.equal(departmentMediaUrl('', ''), '');
  });

  it('falls back to conventional generated banner path from code', () => {
    assert.equal(
      departmentMediaUrl('', '', 'some-dept'),
      '/assets/categories/tiles/dept-some-dept.svg',
    );
    assert.equal(departmentMediaUrl('/banner.svg', '', 'some-dept'), '/banner.svg');
    assert.equal(departmentMediaUrl('', '', ''), '');
  });

  it('derives monogram without hardcoding category identity', () => {
    assert.equal(departmentMonogram('Furniture - Home'), 'FH');
    assert.equal(departmentMonogram('Kids'), 'KI');
  });

  it('picks stable gradient from code hash', () => {
    const a = departmentFallbackGradient('furniture-home-and-office');
    const b = departmentFallbackGradient('furniture-home-and-office');
    assert.equal(a, b);
    assert.match(a, /from-/);
  });

  it('assigns mosaic spans from position, not category names', () => {
    assert.match(mosaicSpanClass(0, 'standard'), /lg:col-span-7/);
    assert.match(mosaicSpanClass(1, 'standard'), /lg:col-span-5/);
    assert.match(mosaicSpanClass(2, 'standard'), /lg:col-span-4/);
    assert.match(mosaicSpanClass(3, 'spotlight'), /lg:col-span-7/);
  });

  it('source helpers do not contain hardcoded category paths', () => {
    const source = readFileSync(join(__dirname, 'media-fallback.ts'), 'utf8');
    assert.doesNotMatch(source, /furniture-home-and-office/);
    assert.doesNotMatch(source, /\/categories\/kids/);
  });
});
