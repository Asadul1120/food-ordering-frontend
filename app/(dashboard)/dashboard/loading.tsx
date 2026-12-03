
function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-xl bg-[#e9eee9] motion-reduce:animate-none ${className}`}
    />
  );
}

export default function DashboardLoading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="min-h-[60vh] space-y-7 bg-[#faf7f0]"
    >
      <span className="sr-only">
        Loading dashboard...
      </span>

      {/* Dashboard Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-3">
          <Skeleton className="h-3 w-32" />

          <Skeleton className="h-8 w-52 max-w-full" />

          <Skeleton className="h-3 w-64 max-w-full" />
        </div>

        <div className="flex gap-3">
          <Skeleton className="h-10 w-24 rounded-full" />

          <Skeleton className="h-10 w-28 rounded-full" />
        </div>
      </div>

      {/* Summary Cards */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="rounded-[22px] border border-[#e9eee9] bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <Skeleton className="h-4 w-24" />

              <Skeleton className="h-11 w-11 rounded-xl" />
            </div>

            <Skeleton className="mt-5 h-8 w-20" />

            <Skeleton className="mt-3 h-3 w-28" />
          </div>
        ))}
      </section>

      {/* Analytics & Activity */}
      <section className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        {/* Analytics Chart */}
        <div className="rounded-[22px] border border-[#e9eee9] bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-3">
              <Skeleton className="h-5 w-36" />

              <Skeleton className="h-3 w-48" />
            </div>

            <Skeleton className="h-9 w-28 rounded-lg" />
          </div>

          {/* Chart Bars */}
          <div className="mt-8 flex h-48 items-end justify-around gap-3 border-b border-[#edf0ec] pb-2">
            {["h-20", "h-28", "h-16", "h-36", "h-24", "h-40", "h-28"].map(
              (height, index) => (
                <Skeleton
                  key={index}
                  className={`w-full max-w-10 rounded-t-lg rounded-b-none ${height}`}
                />
              ),
            )}
          </div>

          <div className="mt-4 flex justify-between gap-2">
            {Array.from({ length: 7 }).map((_, index) => (
              <Skeleton
                key={index}
                className="h-3 w-8"
              />
            ))}
          </div>
        </div>

        {/* Activity Overview */}
        <div className="rounded-[22px] border border-[#e9eee9] bg-white p-5 shadow-sm sm:p-6">
          <Skeleton className="h-5 w-36" />

          <Skeleton className="mt-3 h-3 w-44" />

          <div className="mt-7 space-y-6">
            {Array.from({ length: 5 }).map((_, index) => (
              <div key={index} className="flex items-center gap-3">
                <Skeleton className="h-10 w-10 shrink-0 rounded-full" />

                <div className="min-w-0 flex-1 space-y-2">
                  <Skeleton className="h-3 w-full max-w-32" />

                  <Skeleton className="h-3 w-full max-w-24" />
                </div>

                <Skeleton className="h-3 w-10" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Data Table */}
      <section className="overflow-hidden rounded-[22px] border border-[#e9eee9] bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 p-5 sm:p-6">
          <div className="space-y-3">
            <Skeleton className="h-5 w-40" />

            <Skeleton className="h-3 w-52" />
          </div>

          <Skeleton className="h-9 w-24 rounded-full" />
        </div>

        {/* Table Header */}
        <div className="overflow-x-auto">
          <div className="min-w-[650px]">
            <div className="grid grid-cols-4 gap-4 bg-[#f8faf7] px-5 py-4">
              {Array.from({ length: 4 }).map((_, index) => (
                <Skeleton
                  key={index}
                  className="h-3 w-20"
                />
              ))}
            </div>

            {/* Table Rows */}
            <div className="divide-y divide-[#edf0ec] px-5">
              {Array.from({ length: 5 }).map((_, index) => (
                <div
                  key={index}
                  className="grid grid-cols-4 items-center gap-4 py-5"
                >
                  <Skeleton className="h-4 w-28" />

                  <Skeleton className="h-4 w-32" />

                  <Skeleton className="h-4 w-20" />

                  <Skeleton className="h-7 w-20 rounded-full" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Loading Footer */}
      <div className="flex items-center justify-center gap-3 py-4">
        <span className="h-2 w-2 animate-ping rounded-full bg-[#08613f] motion-reduce:animate-none" />

        <p className="text-sm font-medium text-[#73817b]">
          Preparing your dashboard...
        </p>
      </div>
    </div>
  );
}
