function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-xl bg-[#e9eee9] motion-reduce:animate-none ${className}`}
    />
  );
}

export default function AdminLoading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="min-h-[60vh] space-y-6"
    >
      <span className="sr-only">Loading admin dashboard...</span>

      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-3">
          <Skeleton className="h-3 w-36" />

          <Skeleton className="h-8 w-56 max-w-full" />

          <Skeleton className="h-3 w-64 max-w-full" />
        </div>

        <Skeleton className="h-11 w-32 rounded-full" />
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 9 }).map((_, index) => (
          <div
            key={index}
            className="rounded-[22px] border border-[#e9eee9] bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <Skeleton className="h-3 w-24" />

              <Skeleton className="h-11 w-11 rounded-xl" />
            </div>

            <Skeleton className="mt-5 h-8 w-20" />

            <Skeleton className="mt-3 h-2 w-28" />
          </div>
        ))}
      </div>

      {/* Reports */}
      <div className="grid gap-6 xl:grid-cols-2">
        {Array.from({ length: 2 }).map((_, index) => (
          <section
            key={index}
            className="rounded-[22px] border border-[#e9eee9] bg-white p-5 shadow-sm sm:p-6"
          >
            <Skeleton className="h-6 w-44" />

            <Skeleton className="mt-3 h-3 w-56 max-w-full" />

            <div className="mt-7 space-y-5">
              {Array.from({ length: 4 }).map((_, row) => (
                <div key={row}>
                  <div className="mb-2 flex justify-between">
                    <Skeleton className="h-3 w-24" />
                    <Skeleton className="h-3 w-10" />
                  </div>

                  <Skeleton className="h-2 w-full rounded-full" />
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Payment Overview */}
      <section className="rounded-[22px] border border-[#e9eee9] bg-white p-5 shadow-sm sm:p-6">
        <Skeleton className="h-6 w-48" />

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {Array.from({ length: 2 }).map((_, index) => (
            <div key={index} className="rounded-2xl bg-[#f8faf7] p-5">
              <Skeleton className="h-3 w-40 max-w-full" />

              <Skeleton className="mt-4 h-8 w-32" />
            </div>
          ))}
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="rounded-xl border border-[#edf0ec] p-4">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="mt-3 h-6 w-14" />
            </div>
          ))}
        </div>
      </section>

      {/* Latest Orders Table */}
      <section className="overflow-hidden rounded-[22px] border border-[#e9eee9] bg-white shadow-sm">
        <div className="flex items-center justify-between p-5">
          <Skeleton className="h-6 w-36" />
          <Skeleton className="h-4 w-20" />
        </div>

        <div className="space-y-4 p-5">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="grid grid-cols-4 items-center gap-4 border-b border-[#edf0ec] pb-4 last:border-0"
            >
              <Skeleton className="h-4 w-full max-w-28" />
              <Skeleton className="h-4 w-full max-w-32" />
              <Skeleton className="h-4 w-full max-w-20" />
              <Skeleton className="h-7 w-16 rounded-full" />
            </div>
          ))}
        </div>
      </section>

      {/* Recent Products & Users */}
      <div className="grid gap-6 xl:grid-cols-2">
        {Array.from({ length: 2 }).map((_, index) => (
          <section
            key={index}
            className="rounded-[22px] border border-[#e9eee9] bg-white p-5 shadow-sm"
          >
            <Skeleton className="h-6 w-40" />

            <div className="mt-5 space-y-5">
              {Array.from({ length: 4 }).map((_, row) => (
                <div key={row} className="flex items-center gap-3">
                  <Skeleton className="h-11 w-11 shrink-0 rounded-xl" />

                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-3 w-36 max-w-full" />
                    <Skeleton className="h-2 w-24 max-w-full" />
                  </div>

                  <Skeleton className="h-4 w-16" />
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Loading Footer */}
      <div className="flex items-center justify-center gap-3 py-4">
        <span className="h-2 w-2 animate-ping rounded-full bg-[#08613f] motion-reduce:animate-none" />

        <p className="text-sm font-medium text-[#73817b]">
          Preparing your admin workspace...
        </p>
      </div>
    </div>
  );
}
