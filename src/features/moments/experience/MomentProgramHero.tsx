import Link from 'next/link';
import { FIND_YOUR_MOMENTS_LABEL } from '@/features/moments/labels';
import { momentProgramHeroBgUrl } from './momentAssets';
import { momentProgramSectionInset } from './momentProgramLayout';

type MomentProgramHeroProps = {
  l1Count: number;
  chapterCount: number;
};

/** Dark veil over the art keeps left-side copy readable at AA contrast. */
const HERO_VEIL =
  'linear-gradient(90deg, rgba(7,29,56,0.88) 0%, rgba(7,29,56,0.62) 46%, rgba(7,29,56,0.18) 100%)';

export function MomentProgramHero({ l1Count, chapterCount }: MomentProgramHeroProps) {
  const heroBg = momentProgramHeroBgUrl();

  return (
    <section
      aria-labelledby="moment-program-hero-heading"
      className="moment-program-hero moment-program-hero--premium"
      data-moment-program-hero=""
    >
      <div
        className="moment-program-hero__bg"
        aria-hidden
        style={{ backgroundImage: `${HERO_VEIL}, url("${heroBg}")` }}
      />

      <div
        className={`moment-program-hero__content ${momentProgramSectionInset} pb-10 pt-[0.5cm] sm:pb-12 lg:pb-14`}
      >
        <div className="moment-program-hero__copy">
          <p className="moment-program-hero__eyebrow">{FIND_YOUR_MOMENTS_LABEL}</p>
          <h1 id="moment-program-hero-heading" className="moment-program-hero__title mt-3">
            Shop the moment you&apos;re in
          </h1>
          <p className="moment-program-hero__sub mt-4">
            Life moves fast — your home can keep up. Browse {l1Count} curated life themes and{' '}
            {chapterCount} chapters shaped around how you actually live, with warm picks that feel
            right for today.
          </p>

          <ul className="moment-program-hero__stat-list mt-7" aria-label="Program highlights">
            <li className="moment-program-hero__stat-pill">
              <strong>{l1Count}</strong>
              <span>life themes</span>
            </li>
            <li className="moment-program-hero__stat-pill">
              <strong>{chapterCount}</strong>
              <span>curated chapters</span>
            </li>
            <li className="moment-program-hero__stat-pill">
              <span>Editorial rails on every chapter</span>
            </li>
          </ul>

          <div className="moment-program-hero__actions">
            <a href="#moment-life-themes" className="moment-program-hero__cta-primary">
              Browse life themes
            </a>
            <Link href="/categories" className="moment-program-hero__cta-secondary">
              Shop all categories
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
