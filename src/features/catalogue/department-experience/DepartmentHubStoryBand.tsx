import type { ReactNode } from 'react';

type DepartmentHubStoryBandProps = {
  l1Code: string;
  l1Name: string;
  accent: string;
};

type HubPromise = {
  title: string;
  body: string;
  icon: ReactNode;
};

const PROMISES: HubPromise[] = [
  {
    title: 'Free, tracked delivery',
    body: 'Doorstep delivery with live tracking on every order across India.',
    icon: (
      <path d="M3 7h11v8H3zM14 10h4l3 3v2h-7zM7 18a2 2 0 100-4 2 2 0 000 4zM18 18a2 2 0 100-4 2 2 0 000 4z" />
    ),
  },
  {
    title: 'Quality you can trust',
    body: 'Curated brands and quality-checked pieces built for everyday Indian homes.',
    icon: <path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z M9 12l2 2 4-4" />,
  },
  {
    title: 'Easy 7-day returns',
    body: 'Changed your mind? Return eligible items within 7 days, hassle-free.',
    icon: <path d="M4 12a8 8 0 108-8 8 8 0 00-6 2.7M4 4v4h4" />,
  },
  {
    title: 'Secure checkout',
    body: 'Protected payments and buyer support from cart to delivery.',
    icon: <path d="M6 10V8a6 6 0 1112 0v2M5 10h14v10H5z M12 14v3" />,
  },
];

/** Closing trust band — home `EythalStoryBand` feel, generic across departments. */
export function DepartmentHubStoryBand({ l1Code, l1Name, accent }: DepartmentHubStoryBandProps) {
  return (
    <section
      className="department-hub-story overflow-hidden rounded-2xl border border-slate-200/70 bg-white p-5 sm:p-7"
      data-department-hub-story={l1Code}
      aria-labelledby={`department-hub-story-${l1Code}`}
      style={{ ['--department-accent' as string]: accent }}
    >
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-bold uppercase tracking-[0.16em]" style={{ color: accent }}>
          The Eythal promise
        </p>
        <h2
          id={`department-hub-story-${l1Code}`}
          className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
        >
          Why shop {l1Name.toLowerCase()} on Eythal
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
          Thoughtfully curated shelves, honest pricing, and a delivery experience built to make setting up your
          space feel effortless.
        </p>
      </div>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {PROMISES.map((promise) => (
          <li
            key={promise.title}
            className="flex flex-col items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-5"
          >
            <span
              className="flex h-11 w-11 items-center justify-center rounded-full"
              style={{ backgroundColor: `color-mix(in srgb, ${accent} 14%, #fff)`, color: accent }}
              aria-hidden
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {promise.icon}
              </svg>
            </span>
            <div>
              <p className="text-sm font-bold text-slate-900">{promise.title}</p>
              <p className="mt-1 text-sm leading-snug text-slate-600">{promise.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
