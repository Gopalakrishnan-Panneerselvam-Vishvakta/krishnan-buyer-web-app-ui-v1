import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildAccountGreeting,
  buildAccountStatus,
  type AccountStatusInput,
} from './buildAccountStatus.ts';

function input(partial: Partial<AccountStatusInput> = {}): AccountStatusInput {
  return {
    activeOrder: null,
    openReturns: [],
    priceDropTitles: [],
    wishlistCount: 0,
    awaitingCancellationCount: 0,
    cancelledOrderCount: 0,
    ...partial,
  };
}

describe('buildAccountStatus', () => {
  it('always returns four stable all-clear lanes when empty', () => {
    const status = buildAccountStatus(input());
    assert.equal(status.lanes.length, 4);
    assert.deepEqual(
      status.lanes.map((lane) => lane.id),
      ['shipment', 'returns', 'priceDrops', 'needsAction'],
    );
    assert.ok(status.lanes.every((lane) => lane.tone === 'clear'));
    assert.equal(status.needsAttentionCount, 0);
    assert.equal(status.summaryLine, 'Everything looks settled — nice work');
  });

  it('surfaces active shipment with order deep-link', () => {
    const status = buildAccountStatus(
      input({
        activeOrder: {
          id: 'ord_ship',
          statusLabel: 'Shipped',
          deliveryMessage: 'Arriving by 22 Jul 2026',
          title: 'Oak desk',
        },
      }),
    );
    const shipment = status.lanes[0];
    assert.equal(shipment.tone, 'attention');
    assert.equal(shipment.orderId, 'ord_ship');
    assert.equal(shipment.href, '/account/orders/ord_ship');
    assert.equal(shipment.detail, 'Arriving by 22 Jul 2026');
    assert.equal(status.needsAttentionCount, 1);
    assert.match(status.summaryLine, /shipment/i);
  });

  it('counts open returns and keeps clear lanes present', () => {
    const status = buildAccountStatus(
      input({
        openReturns: [{ productTitle: 'Oak desk' }],
      }),
    );
    assert.equal(status.lanes[1].count, 1);
    assert.equal(status.lanes[1].tone, 'attention');
    assert.equal(status.lanes[1].href, '/account?view=orders&segment=returns');
    assert.equal(status.lanes[1].detail, 'Oak desk');
    assert.equal(status.lanes[0].tone, 'clear');
    assert.equal(status.lanes[3].tone, 'clear');
  });

  it('marks price drops as positive without counting as attention', () => {
    const status = buildAccountStatus(
      input({
        priceDropTitles: ['Lamp'],
        wishlistCount: 2,
      }),
    );
    assert.equal(status.lanes[2].tone, 'positive');
    assert.equal(status.lanes[2].count, 1);
    assert.equal(status.needsAttentionCount, 0);
    assert.match(status.summaryLine, /price drop/i);
  });

  it('tracks awaiting-cancellation separately from returns', () => {
    const status = buildAccountStatus(
      input({
        openReturns: [{ productTitle: 'Oak desk' }],
        awaitingCancellationCount: 1,
      }),
    );
    assert.equal(status.lanes[1].tone, 'attention');
    assert.equal(status.lanes[3].tone, 'attention');
    assert.equal(status.lanes[3].count, 1);
    assert.equal(status.lanes[3].href, '/account?view=orders&segment=awaiting-cancellation');
    assert.equal(status.needsAttentionCount, 2);
    assert.match(status.summaryLine, /return/i);
    assert.match(status.summaryLine, /cancellation/i);
  });
});

describe('buildAccountGreeting', () => {
  it('uses first name and morning salutation', () => {
    const morning = buildAccountGreeting('Maya Sharma', new Date(2026, 6, 20, 9, 0, 0));
    assert.equal(morning.firstName, 'Maya');
    assert.equal(morning.salutation, 'Good morning');
    assert.equal(morning.headline, 'Good morning, Maya');
  });

  it('covers afternoon and evening', () => {
    assert.equal(
      buildAccountGreeting('Alex', new Date(2026, 6, 20, 14, 0, 0)).salutation,
      'Good afternoon',
    );
    assert.equal(
      buildAccountGreeting('Alex', new Date(2026, 6, 20, 20, 0, 0)).salutation,
      'Good evening',
    );
  });

  it('falls back when name is blank', () => {
    const greeting = buildAccountGreeting('   ', new Date(2026, 6, 20, 10, 0, 0));
    assert.equal(greeting.firstName, 'there');
    assert.equal(greeting.headline, 'Good morning, there');
  });
});
