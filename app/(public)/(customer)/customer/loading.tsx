function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-xl bg-[#e9eee9] motion-reduce:animate-none ${className}`}
    />
  );
}

const panel =
  "rounded-[17px] border border-[#edf0ec] bg-white shadow-[0_1px_2px_rgba(15,45,30,0.10)]";

export default function CustomerLoading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="space-y-6"
    >
      <span className="sr-only">Loading customer dashboard...</span>

      {/* Welcome Banner */}
      <section className="min-h-[186px] rounded-[24px] bg-[radial-gradient(ellipse_at_top_right,#f1efc8_0%,#eaf5ee_42%)] p-6 sm:p-8">
        <Skeleton className="h-4 w-24 bg-[#dce9df]" />

        <Skeleton className="mt-4 h-8 w-full max-w-[390px] bg-[#dce9df]" />

        <Skeleton className="mt-3 h-3 w-full max-w-[330px] bg-[#dce9df]" />

        <div className="mt-6 flex flex-wrap gap-3">
          <Skeleton className="h-11 w-36 rounded-full bg-[#08613f]/20" />

          <Skeleton className="h-11 w-32 rounded-full bg-[#08613f]/10" />
        </div>
      </section>

      {/* Dashboard Statistics */}
      <section className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className={`${panel} min-h-[90px] p-4`}>
            <Skeleton className="h-7 w-16" />

            <Skeleton className="mt-3 h-3 w-24" />
          </div>
        ))}
      </section>

      {/* Current Order */}
      <section className={`${panel} p-5 sm:p-6`}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0 flex-1 space-y-3">
            <Skeleton className="h-3 w-36" />

            <Skeleton className="h-5 w-32" />

            <Skeleton className="h-3 w-full max-w-[280px]" />
          </div>

          <Skeleton className="h-10 w-28 rounded-full" />
        </div>

        {/* Order Progress */}
        <div className="mt-7 grid grid-cols-4 gap-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="space-y-3">
              <Skeleton className="h-[6px] w-full rounded-full" />

              <Skeleton className="mx-auto h-3 w-full max-w-20" />
            </div>
          ))}
        </div>
      </section>

      {/* Recent Orders */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <Skeleton className="h-6 w-32" />

          <Skeleton className="h-4 w-16" />
        </div>

        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className={`${panel} flex min-h-20 items-center gap-4 p-4`}
          >
            {/* Order Icon */}
            <Skeleton className="h-11 w-11 shrink-0 rounded-xl" />

            {/* Order Information */}
            <div className="min-w-0 flex-1 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <Skeleton className="h-4 w-24" />

                <Skeleton className="h-5 w-20 rounded-full" />
              </div>

              <Skeleton className="h-3 w-full max-w-[240px]" />
            </div>

            {/* Order Amount */}
            <div className="hidden shrink-0 space-y-3 sm:block">
              <Skeleton className="h-4 w-20" />

              <Skeleton className="ml-auto h-3 w-5" />
            </div>
          </div>
        ))}
      </section>

      {/* Loading Footer */}
      <div className="flex items-center justify-center gap-3 py-4">
        <span className="h-2 w-2 animate-ping rounded-full bg-[#08613f] motion-reduce:animate-none" />

        <p className="text-sm font-medium text-[#73817b]">
          Preparing your account...
        </p>
      </div>
    </div>
  );
}
