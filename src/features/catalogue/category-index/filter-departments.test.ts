import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { departmentAnchorId, filterDepartments } from './filter-departments.ts';

type Dept = Parameters<typeof filterDepartments>[0][number];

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

describe('filterDepartments', () => {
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
      ],
      childCount: 1,
    }),
    dept({ id: '2', code: 'kids', name: 'Kids Exclusive' }),
    dept({ id: '3', code: 'lighting', name: 'Lighting' }),
  ];

  it('returns all departments when query is empty', () => {
    assert.equal(filterDepartments(departments, '').length, 3);
    assert.equal(filterDepartments(departments, '   ').length, 3);
  });

  it('never truncates the unfiltered list', () => {
    const ten = Array.from({ length: 10 }, (_, i) =>
      dept({ id: String(i), code: `d-${i}`, name: `Dept ${i}` }),
    );
    assert.equal(filterDepartments(ten, '').length, 10);
  });

  it('matches department names case-insensitively', () => {
    const result = filterDepartments(departments, 'KIDS');
    assert.deepEqual(
      result.map((d) => d.code),
      ['kids'],
    );
  });

  it('matches child collection names', () => {
    const result = filterDepartments(departments, 'sofa');
    assert.deepEqual(
      result.map((d) => d.code),
      ['furniture'],
    );
  });

  it('returns empty when nothing matches', () => {
    assert.equal(filterDepartments(departments, 'xyz-nope').length, 0);
  });
});

describe('departmentAnchorId', () => {
  it('builds a stable template anchor from id', () => {
    assert.equal(departmentAnchorId('abc'), 'department-abc');
  });
});
