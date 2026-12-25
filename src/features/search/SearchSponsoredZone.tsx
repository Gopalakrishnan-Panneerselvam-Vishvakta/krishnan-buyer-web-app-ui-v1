'use client';

import { useEffect } from 'react';
import { ProductCard } from '@/features/catalogue/components/ProductCard';
import { toPlpCard } from '@/features/marketplace/product-hit';
import type { SearchExperimentView, SponsoredZoneView } from '@/lib/bff/search/types';

type SearchSponsoredZoneProps = {
  zone: SponsoredZoneView;
  experiment?: SearchExperimentView | null;
};

export function SearchSponsoredZone({ zone, experiment }: SearchSponsoredZoneProps) {
  const stripOnly = zone.layout === 'products_strip';

  useEffect(() => {
    const token = zone.tracking?.impressionToken;
    if (!token) return;
    void fetch('/bff/v1/ads/events', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: 'impression',
        token,
        experimentId: experiment?.experimentId,
        variant: experiment?.variant,
        campaignId: zone.campaignId,
      }),
      keepalive: true,
    }).catch(() => undefined);
  }, [zone.tracking?.impressionToken, zone.campaignId, experiment?.experimentId, experiment?.variant]);

  const disclosureId = `search-sponsored-disclosure-${zone.campaignId}`;

  return (
    <section
      className={`search-sponsored${stripOnly ? ' search-sponsored--strip-only' : ''}`}
      aria-labelledby={stripOnly ? disclosureId : undefined}
      aria-label={stripOnly ? undefined : 'Sponsored products'}
      data-campaign-id={zone.campaignId}
      data-experiment-variant={experiment?.variant ?? zone.layout ?? 'hero_full'}
    >
      <div className="search-sponsored__inner">
        {!stripOnly ? (
          <div className="search-sponsored__story">
            {zone.mediaUrl ? (
              <div className="search-sponsored__media" aria-hidden>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={zone.mediaUrl} alt="" className="search-sponsored__media-img" />
              </div>
            ) : (
              <div className="search-sponsored__media search-sponsored__media--placeholder" aria-hidden>
                <span className="search-sponsored__media-badge">{zone.advertiser.name}</span>
              </div>
            )}
            <div className="search-sponsored__copy">
              <p className="search-sponsored__kicker">{zone.advertiser.name}</p>
              <h2 className="search-sponsored__headline">{zone.headline}</h2>
              {zone.subcopy ? <p className="search-sponsored__subcopy">{zone.subcopy}</p> : null}
            </div>
          </div>
        ) : (
          <div className="search-sponsored__strip-head">
            <h2 className="search-sponsored__headline" id={disclosureId}>
              {zone.headline}
            </h2>
            <p className="search-sponsored__kicker">{zone.advertiser.name}</p>
          </div>
        )}
        <div className="search-sponsored__products">
          <ul className="search-sponsored__product-list" aria-label="Sponsored product picks">
            {zone.products.map((product) => (
              <li key={product.id} className="search-sponsored__product-item">
                <ProductCard product={toPlpCard(product)} />
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="search-sponsored__disclosure" id={stripOnly ? undefined : disclosureId}>
        {zone.disclosure}
      </p>
    </section>
  );
}
