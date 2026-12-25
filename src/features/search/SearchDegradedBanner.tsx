type SearchDegradedBannerProps = {
  reason?: string | null;
};

export function SearchDegradedBanner({ reason }: SearchDegradedBannerProps) {
  return (
    <div
      className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950"
      role="status"
    >
      <p className="font-semibold">Showing basic search results</p>
      <p className="mt-1 text-amber-900/90">
        {reason ??
          'Sponsored placements and smart filters are temporarily unavailable. Product results below are still accurate.'}
      </p>
    </div>
  );
}
