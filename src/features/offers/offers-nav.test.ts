import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { offerProgramHubStats, offerSubsectionsForL1 } from './navFromManifest.ts';

describe('offers nav manifest (OP0 sync)', () => {
  it('reports 6×10 program counts', () => {
    const stats = offerProgramHubStats();
    assert.equal(stats.l1Count, 6);
    assert.equal(stats.l2Count, 60);
  });

  it('returns ten L2 rows per L1 rail', () => {
    for (const l1Code of [
      'todays-deals',
      'best-sellers',
      'new-on-eythal',
      'member-offers',
      'clearance',
      'bundle-save',
    ]) {
      assert.equal(offerSubsectionsForL1(l1Code).length, 10, l1Code);
    }
  });
});
