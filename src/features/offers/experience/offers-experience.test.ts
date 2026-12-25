import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  applyMoodDesignToTheme,
  deriveOfferMood,
  moodProfileToMood,
} from './mood/deriveOfferMood.ts';
import { OFFER_L1_CODES, getOfferTheme, listOfferThemes } from './themes/registry.ts';
import { offerL1Label } from './offerLabels.ts';

describe('offers experience OP1', () => {
  it('registers six L1 themes matching OP0 codes', () => {
    assert.equal(listOfferThemes().length, 6);
    assert.deepEqual([...OFFER_L1_CODES].sort(), [
      'best-sellers',
      'bundle-save',
      'clearance',
      'member-offers',
      'new-on-eythal',
      'todays-deals',
    ]);
  });

  it('returns stable theme tokens per l1Code', () => {
    const theme = getOfferTheme('todays-deals');
    assert.equal(theme.accent, '#e11d48');
    assert.ok(theme.heroGradient.includes('from-'));
  });

  it('derives fallback mood from subsection kind', () => {
    const mood = deriveOfferMood({
      l1Code: 'clearance',
      offerCode: 'clearance--off-50',
      slug: 'off-50',
      name: '50% off and more',
      kind: 'mechanic',
    });
    assert.equal(mood.moodId, 'clearance--off-50');
    assert.equal(mood.tone, 'value');
  });

  it('maps display labels for nav rails', () => {
    assert.equal(offerL1Label('todays-deals'), "Today's Deals");
  });
});

describe('offers experience OP12', () => {
  it('maps BFF moodProfile to chapter mood', () => {
    const mood = moodProfileToMood(
      {
        moodId: 'todays-deals--under-999',
        tone: 'value',
        primaryQueryType: 'mechanic',
        primaryQuerySummary: 'Under ₹999 deals',
        railsOrigin: 'mood_catalog',
        design: {
          accent: '#be123c',
          heroGradient: 'from-rose-100 via-white to-amber-50',
          accentSoft: '#ffe4e6',
        },
        railLabels: { primary: 'Under ₹999', secondary: 'More deals' },
      },
      'Under ₹999',
    );
    assert.equal(mood.tone, 'value');
    assert.equal(mood.headline, 'Under ₹999');
  });

  it('merges mood design tokens into L1 theme', () => {
    const base = getOfferTheme('clearance');
    const merged = applyMoodDesignToTheme(base, {
      moodId: 'clearance--explore',
      tone: 'urgent',
      primaryQueryType: 'deals',
      primaryQuerySummary: 'Clearance',
      railsOrigin: 'mood_catalog',
      design: {
        accent: '#ea580c',
        heroGradient: 'from-orange-50 via-white to-stone-100',
        accentSoft: '#ffedd5',
      },
    });
    assert.equal(merged.accent, '#ea580c');
    assert.equal(merged.heroGradient, 'from-orange-50 via-white to-stone-100');
  });
});
