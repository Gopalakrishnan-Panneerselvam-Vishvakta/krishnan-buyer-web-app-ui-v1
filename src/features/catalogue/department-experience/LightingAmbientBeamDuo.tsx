'use client';

import Link from 'next/link';
import { LIGHTING_AMBIENT_BEAM_DUO, LIGHTING_L1_CODE } from './lighting/lightingPremiumLock';
import { lightingHubHeroSpotUrl } from './departmentAssets';

type LightingAmbientBeamDuoProps = {
  l1Code: string;
};

/** Home editorial pair rhythm — two wide mood beams below switch-on hero. */
export function LightingAmbientBeamDuo({ l1Code }: LightingAmbientBeamDuoProps) {
  if (l1Code !== LIGHTING_L1_CODE) return null;

  return (
    <section
      className="department-lighting-ambient-beam-duo"
      data-lighting-ambient-beam-duo
      data-lighting-feel-good-section="ambient-beam-duo"
      aria-labelledby="lighting-ambient-beam-heading"
    >
      <h2 id="lighting-ambient-beam-heading" className="sr-only">
        Featured lighting moods
      </h2>
      <div className="department-lighting-ambient-beam-duo__grid grid gap-3 sm:grid-cols-2">
        {LIGHTING_AMBIENT_BEAM_DUO.map((beam) => {
          const href = `/categories/${l1Code}/${beam.hrefSlug}`;
          const artSrc = lightingHubHeroSpotUrl(beam.artAsset);
          return (
            <Link
              key={beam.slug}
              href={href}
              className="department-lighting-ambient-beam-duo__card group relative min-h-[168px] overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md motion-reduce:transform-none sm:min-h-[200px]"
              data-lighting-ambient-beam={beam.slug}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={artSrc}
                alt=""
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03] motion-reduce:transform-none"
              />
              <div className="department-lighting-ambient-beam-duo__veil absolute inset-0" aria-hidden />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <span className="inline-flex rounded-full bg-[var(--brand-accent)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                  {beam.pillLabel}
                </span>
                <h3 className="mt-2 text-lg font-bold leading-tight text-white sm:text-xl">{beam.title}</h3>
                <p className="mt-1 line-clamp-2 text-sm text-white/90">{beam.blurb}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
