import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { listExperienceL1HubCodes } from './experience/l1Hubs.ts';

describe('offers L1 experience hubs (OP3–OP8)', () => {
  it('registers six themed L1 hubs', () => {
    const codes = listExperienceL1HubCodes().sort();
    assert.deepEqual(codes, [
      'best-sellers',
      'bundle-save',
      'clearance',
      'member-offers',
      'new-on-eythal',
      'todays-deals',
    ]);
  });
});
