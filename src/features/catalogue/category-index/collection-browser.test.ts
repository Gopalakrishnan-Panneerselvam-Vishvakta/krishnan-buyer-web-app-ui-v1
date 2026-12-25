import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { browseCollections, buildDepartmentChips } from './collection-browser.ts';

type Collection = Parameters<typeof browseCollections>[0][number];

function coll(partial: Pick<Collection, 'code' | 'name'> & Partial<Collection>): Collection {
  return {
    id: partial.code,
    slug: partial.code,
    path: `/categories/x/${partial.code}`,
    thumbnailUrl: '',
    bannerUrl: '',
    departmentCode: 'furniture',
    departmentName: 'Furniture',
    departmentPath: '/categories/furniture',
    childCount: 0,
    ...partial,
  };
}

const collections = [
  coll({ code: 'sofas', name: 'Sofas', childCount: 4 }),
  coll({ code: 'tables', name: 'Tables', childCount: 9 }),
  coll({
    code: 'cookware',
    name: 'Cookware',
    departmentCode: 'kitchen',
    departmentName: 'Kitchen & Dining',
    childCount: 2,
  }),
];

describe('buildDepartmentChips', () => {
  it('derives chips with counts in API order', () => {
    assert.deepEqual(buildDepartmentChips(collections), [
      { code: 'furniture', name: 'Furniture', count: 2 },
      { code: 'kitchen', name: 'Kitchen & Dining', count: 1 },
    ]);
  });
});

describe('browseCollections', () => {
  it('returns everything for the default browse state', () => {
    const result = browseCollections(collections, {
      departmentCode: '',
      query: '',
      sort: 'featured',
    });
    assert.equal(result.length, 3);
    assert.equal(result[0]?.code, 'sofas');
  });

  it('filters by department chip', () => {
    const result = browseCollections(collections, {
      departmentCode: 'kitchen',
      query: '',
      sort: 'featured',
    });
    assert.deepEqual(
      result.map((c) => c.code),
      ['cookware'],
    );
  });

  it('matches query against collection and department names', () => {
    const byName = browseCollections(collections, {
      departmentCode: '',
      query: 'sofa',
      sort: 'featured',
    });
    assert.deepEqual(byName.map((c) => c.code), ['sofas']);

    const byDepartment = browseCollections(collections, {
      departmentCode: '',
      query: 'dining',
      sort: 'featured',
    });
    assert.deepEqual(byDepartment.map((c) => c.code), ['cookware']);
  });

  it('sorts by name and by most sub-collections', () => {
    const alpha = browseCollections(collections, {
      departmentCode: '',
      query: '',
      sort: 'name_asc',
    });
    assert.deepEqual(
      alpha.map((c) => c.code),
      ['cookware', 'sofas', 'tables'],
    );

    const most = browseCollections(collections, {
      departmentCode: '',
      query: '',
      sort: 'most_items',
    });
    assert.deepEqual(
      most.map((c) => c.code),
      ['tables', 'sofas', 'cookware'],
    );
  });
});
