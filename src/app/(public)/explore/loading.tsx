export default function ExploreLoading() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="h-9 w-64 animate-pulse rounded-lg bg-muted" />
      <div className="mt-5 h-11 max-w-2xl animate-pulse rounded-xl bg-muted" />
      <div className="mt-8 grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-8">
        <div className="h-80 animate-pulse rounded-xl bg-muted" />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }, (_, index) => (
            <div
              key={index}
              className="h-80 animate-pulse rounded-2xl bg-muted"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
