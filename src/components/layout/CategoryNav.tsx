import type { CategoryTreeNodeView, MomentTreeHubView } from '@/lib/bff/catalogue/types';
import { FIND_YOUR_MOMENTS_LABEL } from '@/features/moments/labels';
import { CategoryNavMenus, type CategoryDrillNode, type NavMenuPanel } from './CategoryNavMenus';
import { buildDepartmentNavQuickLinks } from './departmentNavQuickLinks';

type CategoryNavProps = {
  categoryTree: CategoryTreeNodeView[];
  offerTree: CategoryTreeNodeView[];
  momentTree: CategoryTreeNodeView[];
  momentHub: MomentTreeHubView | null;
};

function toDrillNodes(nodes: CategoryTreeNodeView[]): CategoryDrillNode[] {
  return nodes.map((node) => ({
    id: node.id,
    label: node.name,
    href: node.path,
    children: toDrillNodes(node.children ?? []),
  }));
}

/**
 * Category navigation row — three pill menus with Best Buy–style flyouts.
 * Shop By Categories, Offers, and Find Your Moments all load from Mongo via BFF trees.
 */
export function CategoryNav({
  categoryTree,
  offerTree,
  momentTree,
  momentHub,
}: CategoryNavProps) {
  const categoryNodes = toDrillNodes(categoryTree);
  const offerNodes = toDrillNodes(offerTree);
  const momentNodes = toDrillNodes(momentTree);
  const momentHubNode: CategoryDrillNode | null = momentHub?.path
    ? {
        id: 'moments-program-hub',
        label: momentHub.name || FIND_YOUR_MOMENTS_LABEL,
        href: momentHub.path,
        children: [],
      }
    : null;
  const momentNavNodes = momentHubNode ? [momentHubNode, ...momentNodes] : momentNodes;

  const panels: NavMenuPanel[] = [
    {
      id: 'categories',
      label: 'Shop By Categories',
      title: 'Shop By Categories',
      items: [
        { id: 'all-categories', label: 'Browse all categories', href: '/categories' },
        ...categoryNodes.map((node) => ({
          id: node.id,
          label: node.label,
          href: node.href,
        })),
      ],
      tree: [
        { id: 'all-categories', label: 'Browse all categories', href: '/categories', children: [] },
        ...categoryNodes,
      ],
    },
    {
      id: 'offers',
      label: 'Offers',
      title: 'Offers',
      items: offerNodes.map((node) => ({
        id: node.id,
        label: node.label,
        href: node.href,
      })),
      tree: offerNodes.length > 0 ? offerNodes : undefined,
    },
    {
      id: 'moments',
      label: FIND_YOUR_MOMENTS_LABEL,
      title: FIND_YOUR_MOMENTS_LABEL,
      items: momentNavNodes.map((node) => ({
        id: node.id,
        label: node.label,
        href: node.href,
      })),
      tree: momentNavNodes.length > 0 ? momentNavNodes : undefined,
    },
  ];

  const departmentQuickLinks =
    categoryTree.length > 0 ? buildDepartmentNavQuickLinks(categoryTree) : undefined;

  return <CategoryNavMenus panels={panels} departmentQuickLinks={departmentQuickLinks} />;
}
