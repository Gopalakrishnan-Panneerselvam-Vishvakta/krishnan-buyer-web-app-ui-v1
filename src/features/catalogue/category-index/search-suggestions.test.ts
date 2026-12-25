import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { buildSearchSuggestions } from './search-suggestions.ts';

type Dept = Parameters<typeof buildSearchSuggestions>[0][number];

function dept(partial: Pick<Dept, 'id' | 'code' | 'name'> & Partial<Dept>): Dept {
  return {
    slug: partial.code,
    path: `/categories/${partial.code}`,
    thumbnailUrl: '',
    bannerUrl: '',
    level: 1,
    childCount: partial.children?.length ?? 0,
    emphasis: 'standard',
    children: [],
    ...partial,
  };
}

const departments = [
  dept({
    id: '1',
    code: 'furniture',
    name: 'Furniture - Home & Office',
    children: [
      {
        id: '1a',
        code: 'sofas',
        slug: 'sofas',
        name: 'Sofas',
        path: '/categories/furniture/sofas',
        thumbnailUrl: '',
        bannerUrl: '',
      },
      {
        id: '1b',
        code: 'seating',
        slug: 'seating',
        name: 'Seating',
        path: '/categories/furniture/seating',
        thumbnailUrl: '',
        bannerUrl: '',
      },
    ],
    childCount: 2,
  }),
  dept({ id: '2', code: 'sports', name: 'Sports & Fitness' }),
];

describe('buildSearchSuggestions', () => {
  it('returns nothing for empty query', () => {
    assert.deepEqual(buildSearchSuggestions(departments, ''), []);
    assert.deepEqual(buildSearchSuggestions(departments, '  '), []);
  });

  it('deep-links collections with department context', () => {
    const results = buildSearchSuggestions(departments, 'sofa');
    assert.equal(results.length, 1);
    assert.equal(results[0]!.kind, 'collection');
    assert.equal(results[0]!.path, '/categories/furniture/sofas');
    assert.equal(results[0]!.context, 'Furniture - Home & Office');
  });

  it('ranks departments before collections', () => {
    const results = buildSearchSuggestions(departments, 's');
    assert.equal(results[0]!.kind, 'department');
    assert.ok(results.some((r) => r.kind === 'collection'));
  });

  it('ranks prefix matches before mid-word matches', () => {
    const results = buildSearchSuggestions(departments, 'sea');
    assert.equal(results[0]!.name, 'Seating');
  });

  it('respects the limit', () => {
    const results = buildSearchSuggestions(departments, 's', 2);
    assert.equal(results.length, 2);
  });
});
