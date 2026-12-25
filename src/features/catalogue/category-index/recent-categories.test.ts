import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  addRecentCategory,
  parseRecentCategories,
  RECENT_CATEGORIES_LIMIT,
  type RecentCategory,
} from './recent-categories.ts';

function recent(id: string, viewedAt = 1): RecentCategory {
  return {
    id,
    name: `Category ${id}`,
    path: `/categories/${id}`,
    imageUrl: `/assets/${id}.webp`,
    viewedAt,
  };
}

describe('recent category storage', () => {
  it('returns an empty list for missing or malformed storage', () => {
    assert.deepEqual(parseRecentCategories(null), []);
    assert.deepEqual(parseRecentCategories('{broken'), []);
  });

  it('drops malformed and non-category entries', () => {
    const stored = JSON.stringify([
      recent('valid'),
      { ...recent('outside'), path: '/account' },
      { name: 'Missing fields' },
    ]);
    assert.deepEqual(parseRecentCategories(stored), [recent('valid')]);
  });

  it('moves a revisited category to the front without duplicates', () => {
    const updated = addRecentCategory(
      [recent('one', 1), recent('two', 2)],
      recent('two', 3),
    );
    assert.deepEqual(
      updated.map((item) => [item.id, item.viewedAt]),
      [
        ['two', 3],
        ['one', 1],
      ],
    );
  });

  it('keeps only the configured number of recent categories', () => {
    const existing = Array.from({ length: RECENT_CATEGORIES_LIMIT }, (_, index) =>
      recent(String(index)),
    );
    const updated = addRecentCategory(existing, recent('new'));
    assert.equal(updated.length, RECENT_CATEGORIES_LIMIT);
    assert.equal(updated[0]?.id, 'new');
    assert.equal(updated.some((item) => item.id === String(RECENT_CATEGORIES_LIMIT - 1)), false);
  });
});
