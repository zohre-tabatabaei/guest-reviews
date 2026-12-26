const block = "animate-pulse rounded-lg bg-surface-2";

export function ReviewsSkeleton() {
  return (
    <div aria-busy="true" aria-label="در حال بارگذاری دیدگاه‌ها" className="grid gap-8 lg:grid-cols-[384px_minmax(0,1fr)]">
      <div className="space-y-6">
        <div className={`h-12 w-2/3 ${block}`} />
        <div className={`h-115 rounded-2xl ${block}`} />
      </div>
      <div className="space-y-6">
        <div className={`h-9 w-3/4 ${block}`} />
        {[0, 1, 2].map((key) => (
          <div key={key} className="space-y-3 rounded-2xl border border-line p-4 sm:p-6">
            <div className="flex items-center gap-3">
              <div className={`size-11 rounded-full ${block}`} />
              <div className={`h-4 w-40 ${block}`} />
            </div>
            <div className={`h-4 w-full ${block}`} />
            <div className={`h-4 w-5/6 ${block}`} />
          </div>
        ))}
      </div>
    </div>
  );
}
