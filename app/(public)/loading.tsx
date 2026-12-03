
function Skeleton({
  className = "",
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  const background = light ? "bg-white/20" : "bg-[#e9eee9]";

  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-xl ${background} motion-reduce:animate-none ${className}`}
    />
  );
}

export default function PublicLoading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="min-w-0 bg-[#faf7f0]"
    >
      <span className="sr-only">
        Loading Side Kitchen Café website...
      </span>

      {/* Food Category Navigation */}
      <div className="sticky top-[111px] z-40 hidden border-b border-[#dce8e0] bg-white lg:block">
        <div className="mx-auto flex min-h-[45px] max-w-[1210px] items-center justify-between gap-6 px-4">
          <div className="flex items-center gap-7">
            {Array.from({ length: 6 }).map((_, index) => (
              <Skeleton
                key={index}
                className="h-3 w-16"
              />
            ))}
          </div>

          <div className="flex items-center gap-6">
            <Skeleton className="h-3 w-16" />

            <Skeleton className="h-3 w-16" />
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="overflow-hidden bg-gradient-to-br from-[#eef8f2] via-[#edf7f1] to-[#f1f4d9]">
        <div className="mx-auto grid max-w-[1155px] items-center gap-12 px-5 py-14 lg:grid-cols-2 lg:gap-16 lg:py-[62px]">
          {/* Hero Content */}
          <div>
            <Skeleton className="h-7 w-48 rounded-full bg-white/80" />

            <Skeleton className="mt-6 h-10 w-full max-w-[440px] bg-[#dce9df]" />

            <Skeleton className="mt-3 h-10 w-full max-w-[350px] bg-[#dce9df]" />

            <div className="mt-6 space-y-3">
              <Skeleton className="h-3 w-full max-w-[430px] bg-[#dce9df]" />

              <Skeleton className="h-3 w-full max-w-[380px] bg-[#dce9df]" />
            </div>

            {/* Hero Buttons */}
            <div className="mt-8 flex flex-wrap gap-3">
              <Skeleton className="h-12 w-32 rounded-full bg-[#08613f]/20" />

              <Skeleton className="h-12 w-36 rounded-full bg-[#08613f]/10" />
            </div>

            {/* Restaurant Information */}
            <div className="mt-8 flex flex-wrap gap-4">
              <Skeleton className="h-4 w-24 bg-[#dce9df]" />

              <Skeleton className="h-4 w-28 bg-[#dce9df]" />

              <Skeleton className="h-4 w-32 bg-[#dce9df]" />
            </div>
          </div>

          {/* Featured Food Image */}
          <div className="relative mx-auto w-full max-w-[575px] pt-4">
            <div className="absolute -inset-2 rotate-[5deg] rounded-[35px] bg-[#e8d95c]" />

            <div className="absolute -inset-2 -rotate-[3deg] rounded-[35px] bg-[#287c59]" />

            <div className="absolute -left-5 top-0 z-20">
              <Skeleton className="h-9 w-28 rounded-full" />
            </div>

            <div className="relative aspect-[1.42] min-h-[260px] overflow-hidden rounded-[30px] border-[4px] border-white bg-[#dce9df] shadow-2xl sm:min-h-0">
              <Skeleton className="absolute inset-0 rounded-none" />

              <div className="absolute bottom-8 left-6 space-y-3">
                <Skeleton className="h-3 w-24" light />

                <Skeleton className="h-7 w-44" light />

                <Skeleton className="h-5 w-20" light />

                <Skeleton className="h-10 w-28 rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Restaurant Features */}
      <section className="border-b border-gray-100 bg-white">
        <div className="mx-auto grid max-w-[1155px] grid-cols-1 divide-y divide-gray-100 px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="space-y-3 py-6 text-center">
              <Skeleton className="mx-auto h-4 w-36" />

              <Skeleton className="mx-auto h-3 w-44" />
            </div>
          ))}
        </div>
      </section>

      {/* Explore the Menu */}
      <section className="bg-[#faf7f0] px-5 py-14">
        <div className="mx-auto max-w-[1155px]">
          <div className="mb-8 space-y-3 text-center">
            <Skeleton className="mx-auto h-7 w-48" />

            <Skeleton className="mx-auto h-3 w-64 max-w-full" />
          </div>

          {/* Category Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {Array.from({ length: 3 }).map((_, index) => (
              <Skeleton
                key={index}
                className="aspect-[2.25] w-full rounded-2xl bg-[#d3e8db]"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Foods */}
      <section className="bg-white px-5 py-14">
        <div className="mx-auto max-w-[1155px]">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-3">
              <Skeleton className="h-7 w-48" />

              <Skeleton className="h-3 w-56" />
            </div>

            <Skeleton className="h-10 w-32 rounded-full" />
          </div>

          {/* Product Cards */}
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-xl border border-gray-100 bg-white p-2 shadow-sm"
              >
                {/* Product Image */}
                <Skeleton className="aspect-square w-full rounded-lg" />

                {/* Product Information */}
                <div className="flex min-h-[145px] flex-col px-1 pt-3">
                  <Skeleton className="h-4 w-full" />

                  <Skeleton className="mt-2 h-4 w-2/3" />

                  <Skeleton className="mt-3 h-4 w-20" />

                  <Skeleton className="mt-auto h-9 w-full rounded-full" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Loading Footer */}
      <div className="flex items-center justify-center gap-3 bg-[#faf7f0] py-8">
        <span className="h-2 w-2 animate-ping rounded-full bg-[#08613f] motion-reduce:animate-none" />

        <p className="text-sm font-medium text-[#73817b]">
          Preparing something delicious...
        </p>
      </div>
    </div>
  );
}
