import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  addRecentProduct,
  parseRecentProducts,
  RECENT_PRODUCTS_LIMIT,
  type RecentProduct,
} from './recent-products.ts';

function product(id: string, viewedAt = 1): RecentProduct {
  return {
    id,
    title: `Product ${id}`,
    brand: 'Eythal Home',
    href: `/products/${id}`,
    imageUrl: '',
    priceLabel: '₹999',
    viewedAt,
  };
}

test('parseRecentProducts rejects malformed payloads', () => {
  assert.deepEqual(parseRecentProducts(null), []);
  assert.deepEqual(parseRecentProducts('not-json'), []);
  assert.deepEqual(parseRecentProducts('{"a":1}'), []);
  assert.deepEqual(
    parseRecentProducts(JSON.stringify([{ id: 'x', href: '/categories/nope' }])),
    [],
  );
});

test('parseRecentProducts keeps valid entries and enforces the limit', () => {
  const items = Array.from({ length: RECENT_PRODUCTS_LIMIT + 3 }, (_, i) =>
    product(`p${i}`),
  );
  const parsed = parseRecentProducts(JSON.stringify(items));
  assert.equal(parsed.length, RECENT_PRODUCTS_LIMIT);
  assert.equal(parsed[0]?.id, 'p0');
});

test('addRecentProduct dedupes by href and puts the newest first', () => {
  const list = [product('a'), product('b')];
  const next = addRecentProduct(list, product('b', 99));
  assert.deepEqual(
    next.map((item) => item.id),
    ['b', 'a'],
  );
  assert.equal(next[0]?.viewedAt, 99);
});
