function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-xl bg-[#e9eee9] motion-reduce:animate-none ${className}`}
    />
  );
}

export default function StaffLoading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="space-y-7"
    >
      <span className="sr-only">Loading staff dashboard...</span>

      {/* Dashboard Heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-3">
          <Skeleton className="h-3 w-36" />

          <Skeleton className="h-8 w-56 max-w-full" />

          <Skeleton className="h-3 w-64 max-w-full" />
        </div>

        {/* Refresh Button */}
        <Skeleton className="h-11 w-28 rounded-full" />
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="rounded-[22px] border border-[#e9eee9] bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between gap-3">
              <Skeleton className="h-4 w-28" />

              <Skeleton className="h-11 w-11 rounded-xl" />
            </div>

            <Skeleton className="mt-5 h-8 w-20" />
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Manage Orders */}
        <div className="flex items-center justify-between gap-4 rounded-[22px] bg-[#08613f] p-6">
          <div className="flex-1 space-y-4">
            <Skeleton className="h-7 w-7 rounded-lg bg-white/20" />

            <Skeleton className="h-6 w-36 bg-white/20" />

            <Skeleton className="h-3 w-full max-w-56 bg-white/20" />
          </div>

          <Skeleton className="h-6 w-6 rounded-full bg-white/20" />
        </div>

        {/* Food Availability */}
        <div className="flex items-center justify-between gap-4 rounded-[22px] border border-[#e9eee9] bg-white p-6 shadow-sm">
          <div className="flex-1 space-y-4">
            <Skeleton className="h-7 w-7 rounded-lg" />

            <Skeleton className="h-6 w-40" />

            <Skeleton className="h-3 w-full max-w-56" />
          </div>

          <Skeleton className="h-6 w-6 rounded-full" />
        </div>
      </div>

      {/* Latest Orders */}
      <section className="overflow-hidden rounded-[22px] border border-[#e9eee9] bg-white shadow-sm">
        {/* Table Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-5 sm:p-6">
          <div className="space-y-3">
            <Skeleton className="h-6 w-36" />

            <Skeleton className="h-3 w-40" />
          </div>

          <Skeleton className="h-4 w-28" />
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto">
          <div className="min-w-[750px]">
            {/* Table Column Headings */}
            <div className="grid grid-cols-4 gap-4 bg-[#f8faf7] px-5 py-4">
              {Array.from({ length: 4 }).map((_, index) => (
                <Skeleton key={index} className="h-3 w-20" />
              ))}
            </div>

            {/* Table Rows */}
            <div className="divide-y divide-[#edf0ec] px-5">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="grid grid-cols-4 items-center gap-4 py-5"
                >
                  {/* Order Number */}
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-28" />

                    <Skeleton className="h-3 w-20" />
                  </div>

                  {/* Customer Information */}
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-28" />

                    <Skeleton className="h-3 w-24" />
                  </div>

                  {/* Amount */}
                  <Skeleton className="h-4 w-20" />

                  {/* Order Status */}
                  <Skeleton className="h-7 w-20 rounded-full" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard Footer */}
      <div className="flex justify-end">
        <Skeleton className="h-3 w-64 max-w-full" />
      </div>
    </div>
  );
}
