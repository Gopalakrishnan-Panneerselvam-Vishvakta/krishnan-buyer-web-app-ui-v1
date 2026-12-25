import type { CategoryTreeNodeView } from '@/lib/bff/catalogue/types';
import { ceTokens } from '@/features/catalogue/category-experience/tokens';
import { MomentThemeTile } from './MomentThemeTile';
import { programBentoSpanClass } from './programBento';
import { getMomentTheme } from './themes/registry';

type MomentThemesBentoProps = {
  hubs: CategoryTreeNodeView[];
};

export function MomentThemesBento({ hubs }: MomentThemesBentoProps) {
  return (
    <section
      id="moment-life-themes"
      aria-labelledby="moment-life-themes-heading"
      className="moment-themes-bento space-y-6"
      data-moment-themes-bento=""
    >
      <div className="moment-themes-bento__lead max-w-3xl">
        <h2 id="moment-life-themes-heading" className={ceTokens.sectionHeading}>
          Life moments
        </h2>
        <p className={ceTokens.sectionSubtitle}>
          Each theme is a curated world — pick the chapter that matches how life feels right now.
        </p>
      </div>

      <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
        {hubs.map((hub, index) => {
          const theme = getMomentTheme(hub.code);
          return (
            <li key={hub.code} className={`min-h-0 ${programBentoSpanClass(index)}`}>
              <MomentThemeTile hub={hub} theme={theme} index={index} />
            </li>
          );
        })}
      </ul>
    </section>
  );
}
