'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useId, useRef, useState, type CSSProperties } from 'react';
import type { DepartmentNavQuickLink } from './departmentNavQuickLinks';

export type NavMenuItem = {
  id: string;
  label: string;
  href: string;
};

export type CategoryDrillNode = {
  id: string;
  label: string;
  href: string;
  children: CategoryDrillNode[];
};

export type NavMenuPanel = {
  id: 'categories' | 'offers' | 'moments';
  label: string;
  title: string;
  items: NavMenuItem[];
  /** When set (Shop By Categories), uses L1 → L2|L3 split drill-down. */
  tree?: CategoryDrillNode[];
};

type CategoryNavMenusProps = {
  panels: NavMenuPanel[];
  departmentQuickLinks?: DepartmentNavQuickLink[];
};

/**
 * Best Buy–style secondary nav.
 * Categories: L1 single column → L2 left rail + L3 right panel (side-by-side).
 * Offers / Find Your Moments: flat list.
 * Optional department quick links (L1 hubs only, no flyouts).
 */
export function CategoryNavMenus({ panels, departmentQuickLinks }: CategoryNavMenusProps) {
  const pathname = usePathname();
  const [openId, setOpenId] = useState<NavMenuPanel['id'] | null>(null);
  const [overlayTop, setOverlayTop] = useState(0);
  const [activeL1, setActiveL1] = useState<CategoryDrillNode | null>(null);
  const [activeL2, setActiveL2] = useState<CategoryDrillNode | null>(null);
  const barRef = useRef<HTMLElement>(null);
  const titleId = useId();
  const openPanel = panels.find((panel) => panel.id === openId) ?? null;
  const usesDrillDown = Boolean(openPanel?.tree?.length);
  const showingSplit = usesDrillDown && activeL1 !== null;
  const showingL3 = showingSplit && activeL2 !== null && activeL2.children.length > 0;

  const close = useCallback(() => {
    setOpenId(null);
    setActiveL1(null);
    setActiveL2(null);
  }, []);

  const measureOverlayTop = useCallback(() => {
    const bar = barRef.current;
    if (!bar) return;
    setOverlayTop(bar.getBoundingClientRect().bottom);
  }, []);

  useEffect(() => {
    if (!openId) return;

    measureOverlayTop();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        if (activeL2) {
          setActiveL2(null);
          return;
        }
        if (activeL1) {
          setActiveL1(null);
          return;
        }
        close();
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', measureOverlayTop);
    window.addEventListener('scroll', measureOverlayTop, true);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', measureOverlayTop);
      window.removeEventListener('scroll', measureOverlayTop, true);
    };
  }, [openId, close, measureOverlayTop, activeL1, activeL2]);

  useEffect(() => {
    setActiveL1(null);
    setActiveL2(null);
  }, [openId]);

  function openPanelById(panelId: NavMenuPanel['id']) {
    if (openId === panelId) {
      close();
      return;
    }
    measureOverlayTop();
    setOpenId(panelId);
  }

  function selectL1(node: CategoryDrillNode) {
    if (!node.children.length) return;
    setActiveL1(node);
    setActiveL2(null);
  }

  function selectL2(node: CategoryDrillNode) {
    if (!node.children.length) return;
    setActiveL2(node);
  }

  function backFromL2() {
    setActiveL2(null);
    setActiveL1(null);
  }

  function backFromL3() {
    setActiveL2(null);
  }

  const flyoutWidthClass = showingL3
    ? 'w-[min(calc(100%-2rem),42rem)] sm:w-[min(calc(100%-3rem),46rem)]'
    : 'w-[min(calc(100%-2rem),20.5rem)] sm:w-[22rem]';

  return (
    <div className="relative z-30">
      <nav ref={barRef} aria-label="Shop menus" className="bg-[var(--header-bg-dark)] text-white">
        <div className="category-nav-bar">
          <div className="category-nav-bar__programs">
            {panels.map((panel) => {
              const isOpen = openId === panel.id;
              return (
                <button
                  key={panel.id}
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="dialog"
                  onClick={() => openPanelById(panel.id)}
                  className={`category-nav-program-pill${isOpen ? ' is-open' : ''}`}
                >
                  {panel.label}
                  <ChevronIcon direction={isOpen ? 'up' : 'down'} />
                </button>
              );
            })}
          </div>

          {departmentQuickLinks && departmentQuickLinks.length > 0 ? (
            <>
              <span className="category-nav-bar__divider" aria-hidden />
              <div className="category-nav-bar__departments-scroll">
                <div
                  className="category-nav-bar__departments"
                  aria-label="Department shortcuts"
                >
                {departmentQuickLinks.map((link) => {
                  const active =
                    pathname === link.href || pathname.startsWith(`${link.href}/`);
                  const iconSrc = link.iconUrl || '';
                  return (
                    <Link
                      key={link.id}
                      href={link.href}
                      title={link.ariaLabel}
                      aria-label={link.ariaLabel}
                      aria-current={active ? 'page' : undefined}
                      className={`category-nav-dept-link${active ? ' is-active' : ''}`}
                      style={
                        {
                          '--dept-accent': link.accent,
                          '--dept-accent-soft': link.accentSoft,
                        } as CSSProperties
                      }
                    >
                      <span className="category-nav-dept-link__icon" aria-hidden>
                        {iconSrc ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={iconSrc}
                            alt=""
                            width={24}
                            height={24}
                            className="category-nav-dept-link__icon-img"
                          />
                        ) : (
                          <span className="category-nav-dept-link__glyph">{link.iconGlyph}</span>
                        )}
                      </span>
                      <span className="category-nav-dept-link__label">{link.shortLabel}</span>
                    </Link>
                  );
                })}
                </div>
              </div>
            </>
          ) : null}
        </div>
      </nav>

      {openPanel ? (
        <>
          <button
            type="button"
            aria-label="Close menu"
            className="fixed inset-x-0 bottom-0 z-40 bg-black/50"
            style={{ top: overlayTop }}
            onClick={close}
          />

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className={`absolute left-[var(--page-gutter)] top-full z-50 flex max-h-[min(72vh,36rem)] flex-col overflow-hidden rounded-b-lg bg-white shadow-[0_12px_28px_rgba(0,0,0,0.28)] transition-[width] duration-200 sm:left-[var(--page-gutter-md)] xl:left-[var(--page-gutter-lg)] ${flyoutWidthClass}`}
          >
            {usesDrillDown && openPanel.tree ? (
              showingSplit && activeL1 ? (
                <div className="flex min-h-0 flex-1">
                  {/* L2 rail — stays visible while L3 is open */}
                  <div
                    className={`flex min-h-0 flex-col border-slate-200 ${
                      showingL3 ? 'w-[42%] shrink-0 border-r' : 'w-full'
                    }`}
                  >
                    <PanelHeader
                      titleId={showingL3 ? undefined : titleId}
                      title={activeL1.label}
                      onBack={backFromL2}
                      onClose={showingL3 ? undefined : close}
                      closeLabel={`Close ${openPanel.title}`}
                    />
                    <ul className="min-h-0 flex-1 overflow-y-auto pb-2">
                      <li>
                        <Link
                          href={activeL1.href}
                          onClick={close}
                          className="flex items-center justify-between gap-3 px-5 py-[0.85rem] text-[0.95rem] font-semibold text-slate-900 transition hover:bg-slate-50 hover:underline"
                        >
                          <span>Explore {activeL1.label}</span>
                          <ChevronRightIcon />
                        </Link>
                      </li>
                      {activeL1.children.map((node) => {
                        const hasChildren = node.children.length > 0;
                        const isSelected = activeL2?.id === node.id;
                        if (hasChildren) {
                          return (
                            <li key={node.id}>
                              <button
                                type="button"
                                onClick={() => selectL2(node)}
                                aria-current={isSelected ? 'true' : undefined}
                                className={`flex w-full items-center justify-between gap-3 px-5 py-[0.85rem] text-left text-[0.95rem] transition ${
                                  isSelected
                                    ? 'bg-slate-100 font-semibold text-slate-900'
                                    : 'text-slate-900 hover:bg-slate-50'
                                }`}
                              >
                                <span>{node.label}</span>
                                <ChevronRightIcon />
                              </button>
                            </li>
                          );
                        }
                        return (
                          <li key={node.id}>
                            <Link
                              href={node.href}
                              onClick={close}
                              className="flex items-center justify-between gap-3 px-5 py-[0.85rem] text-[0.95rem] text-slate-900 transition hover:bg-slate-50 hover:underline"
                            >
                              <span>{node.label}</span>
                              <ChevronRightIcon />
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  {/* L3 panel — opens to the right of L2 */}
                  {showingL3 && activeL2 ? (
                    <div className="nav-l3-panel flex min-h-0 min-w-0 flex-1 flex-col bg-white">
                      <PanelHeader
                        titleId={titleId}
                        title={activeL2.label}
                        onBack={backFromL3}
                        onClose={close}
                        closeLabel={`Close ${openPanel.title}`}
                      />
                      <ul className="min-h-0 flex-1 overflow-y-auto pb-3">
                        <li>
                          <Link
                            href={activeL2.href}
                            onClick={close}
                            className="flex items-center gap-3 px-5 py-[0.85rem] text-[0.95rem] font-semibold text-slate-900 transition hover:bg-slate-50 hover:underline"
                          >
                            All {activeL2.label}
                          </Link>
                        </li>
                        {activeL2.children.map((node) => (
                          <li key={node.id}>
                            <Link
                              href={node.href}
                              onClick={close}
                              className="flex items-center gap-3 px-5 py-[0.85rem] text-[0.95rem] text-slate-900 transition hover:bg-slate-50 hover:underline"
                            >
                              {node.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              ) : (
                <>
                  <PanelHeader
                    titleId={titleId}
                    title={openPanel.title}
                    onClose={close}
                    closeLabel={`Close ${openPanel.title}`}
                  />
                  <ul className="nav-drill-forward min-h-0 flex-1 overflow-y-auto pb-2">
                    {openPanel.tree.map((node) => {
                      const hasChildren = node.children.length > 0;
                      if (hasChildren) {
                        return (
                          <li key={node.id}>
                            <button
                              type="button"
                              onClick={() => selectL1(node)}
                              className="flex w-full items-center justify-between gap-3 px-5 py-[0.85rem] text-left text-[0.95rem] text-slate-900 transition hover:bg-slate-50"
                            >
                              <span>{node.label}</span>
                              <ChevronRightIcon />
                            </button>
                          </li>
                        );
                      }
                      return (
                        <li key={node.id}>
                          <Link
                            href={node.href}
                            onClick={close}
                            className="flex items-center justify-between gap-3 px-5 py-[0.85rem] text-[0.95rem] text-slate-900 transition hover:bg-slate-50 hover:underline"
                          >
                            <span>{node.label}</span>
                            <ChevronRightIcon />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </>
              )
            ) : (
              <>
                <PanelHeader
                  titleId={titleId}
                  title={openPanel.title}
                  onClose={close}
                  closeLabel={`Close ${openPanel.title}`}
                />
                <ul className="min-h-0 flex-1 overflow-y-auto pb-2">
                  {openPanel.items.map((item) => (
                    <li key={item.id}>
                      <Link
                        href={item.href}
                        onClick={close}
                        className="flex items-center justify-between gap-3 px-5 py-[0.85rem] text-[0.95rem] text-slate-900 transition hover:bg-slate-50 hover:underline"
                      >
                        <span>{item.label}</span>
                        <ChevronRightIcon />
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </>
      ) : null}
    </div>
  );
}

function PanelHeader({
  titleId,
  title,
  onBack,
  onClose,
  closeLabel,
}: {
  titleId?: string;
  title: string;
  onBack?: () => void;
  onClose?: () => void;
  closeLabel?: string;
}) {
  return (
    <div className="flex shrink-0 items-center gap-1 border-b border-slate-100 px-2 pb-2 pt-3 sm:px-3 sm:pt-3.5">
      {onBack ? (
        <button
          type="button"
          onClick={onBack}
          aria-label="Back"
          className="rounded-md p-1.5 text-slate-700 transition hover:bg-slate-100"
        >
          <ChevronLeftIcon />
        </button>
      ) : (
        <span className="w-8" aria-hidden />
      )}
      <h2
        id={titleId}
        className="min-w-0 flex-1 truncate text-center text-[1.05rem] font-bold leading-tight text-slate-900"
      >
        {title}
      </h2>
      {onClose ? (
        <button
          type="button"
          onClick={onClose}
          aria-label={closeLabel ?? 'Close'}
          className="rounded-md p-1.5 text-slate-700 transition hover:bg-slate-100"
        >
          <CloseIcon />
        </button>
      ) : (
        <span className="w-8" aria-hidden />
      )}
    </div>
  );
}

function ChevronIcon({ direction }: { direction: 'up' | 'down' }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      className={direction === 'up' ? 'rotate-180' : undefined}
    >
      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden className="shrink-0 text-slate-400">
      <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function ChevronLeftIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden className="text-slate-700">
      <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
