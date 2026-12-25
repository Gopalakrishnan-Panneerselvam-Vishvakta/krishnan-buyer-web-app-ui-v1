'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

type ScrollCarouselProps = {
  children: ReactNode;
  ariaLabel: string;
  className?: string;
  /** Flush track to container edges; arrows sit on the far left/right. */
  edgeToEdge?: boolean;
};

export function ScrollCarousel({
  children,
  ariaLabel,
  className = '',
  edgeToEdge = false,
}: ScrollCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  function updateScrollState() {
    const track = trackRef.current;
    if (!track) return;
    const maxScroll = track.scrollWidth - track.clientWidth;
    setCanScrollLeft(track.scrollLeft > 8);
    setCanScrollRight(maxScroll > 8 && track.scrollLeft < maxScroll - 8);
  }

  useEffect(() => {
    updateScrollState();
    const track = trackRef.current;
    if (!track || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => updateScrollState());
    observer.observe(track);
    return () => observer.disconnect();
  }, [children]);

  function scrollByPage(direction: 'left' | 'right') {
    const track = trackRef.current;
    if (!track) return;
    const amount = Math.max(track.clientWidth * 0.8, 240);
    track.scrollBy({ left: direction === 'left' ? -amount : amount, behavior: 'smooth' });
    window.setTimeout(updateScrollState, 280);
  }

  const arrowBase =
    'absolute top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-800 shadow-md transition hover:bg-slate-50 md:flex';

  return (
    <div className={`group relative ${className}`}>
      {canScrollLeft ? (
        <button
          type="button"
          aria-label={`Scroll ${ariaLabel} left`}
          onClick={() => scrollByPage('left')}
          className={`${arrowBase} ${edgeToEdge ? 'left-2' : 'left-1'}`}
        >
          <ChevronIcon direction="left" />
        </button>
      ) : null}
      {canScrollRight ? (
        <button
          type="button"
          aria-label={`Scroll ${ariaLabel} right`}
          onClick={() => scrollByPage('right')}
          className={`${arrowBase} ${edgeToEdge ? 'right-2' : 'right-1'}`}
        >
          <ChevronIcon direction="right" />
        </button>
      ) : null}
      <div
        ref={trackRef}
        onScroll={updateScrollState}
        className={`flex gap-3 overflow-x-auto scroll-smooth pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-4 ${
          edgeToEdge ? 'px-0' : ''
        }`}
        role="list"
        aria-label={ariaLabel}
      >
        {children}
      </div>
    </div>
  );
}

function ChevronIcon({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {direction === 'left' ? <path d="M15 18l-6-6 6-6" /> : <path d="M9 18l6-6-6-6" />}
    </svg>
  );
}
