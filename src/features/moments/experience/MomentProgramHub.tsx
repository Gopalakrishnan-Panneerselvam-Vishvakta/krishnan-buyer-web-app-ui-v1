import { MomentThemesBento } from './MomentThemesBento';
import { momentProgramSectionInset } from './momentProgramLayout';
import type { CategoryTreeNodeView } from '@/lib/bff/catalogue/types';

type MomentProgramHubProps = {
  hubs: CategoryTreeNodeView[];
};

export function MomentProgramHub({ hubs }: MomentProgramHubProps) {
  return (
    <div
      className={`moment-program-body ${momentProgramSectionInset} pb-12 pt-6 sm:pb-16`}
      data-moment-program-hub="find-your-moments"
    >
      <MomentThemesBento hubs={hubs} />
    </div>
  );
}
