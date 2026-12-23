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

function ProductCardSkeleton({
  imageRatio = "aspect-square",
}: {
  imageRatio?: string;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-100 bg-white p-2 shadow-sm">
      <Skeleton className={`${imageRatio} w-full rounded-lg`} />

      <div className="flex min-h-[145px] flex-col px-1 pt-3">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="mt-2 h-4 w-2/3" />
        <Skeleton className="mt-3 h-4 w-20" />
        <Skeleton className="mt-auto h-9 w-full rounded-full" />
      </div>
    </div>
  );
}

function SectionHeading({ centered = false }: { centered?: boolean }) {
  return (
    <div className={centered ? "text-center" : ""}>
      <Skeleton className={`h-7 w-48 ${centered ? "mx-auto" : ""}`} />
      <Skeleton
        className={`mt-3 h-3 w-64 max-w-full ${centered ? "mx-auto" : ""}`}
      />
    </div>
  );
}

/* ==========================================
   UPDATED HERO SKELETON
========================================== */

function HeroSkeleton() {
  return (
    <>
      <section className="overflow-hidden bg-gradient-to-br from-[#eef8f2] via-[#edf7f1] to-[#f1f4d9] pt-[60px] md:pt-0">
        <div className="mx-auto grid w-full max-w-[1220px] grid-cols-1 px-4 sm:px-5 lg:grid-cols-2">
          {/* LEFT HERO CONTENT */}
          <div className="min-w-0 self-center py-10 lg:py-14 lg:pr-8">
            {/* Top Badge */}
            <Skeleton className="h-7 w-48 rounded-full border border-[#a5d9bd] bg-white/80" />

            {/* Restaurant Heading */}
            <Skeleton className="mt-5 h-10 w-full max-w-[440px] rounded-md bg-[#dce9df] sm:h-12" />

            <Skeleton className="mt-3 h-10 w-full max-w-[350px] rounded-md bg-[#dce9df] sm:h-12" />

            {/* Description */}
            <div className="mt-5 max-w-[500px] space-y-3">
              <Skeleton className="h-3 w-full bg-[#dce9df]" />
              <Skeleton className="h-3 w-[90%] bg-[#dce9df]" />
              <Skeleton className="h-3 w-[72%] bg-[#dce9df]" />
            </div>

            {/* Action Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3 max-sm:flex-col max-sm:items-stretch">
              <Skeleton className="h-[50px] w-36 rounded-full bg-[#ffcc00]/40" />

              <Skeleton className="h-[50px] w-40 rounded-full border border-[#08613f]/20 bg-white/40" />
            </div>

            {/* Hero Stats */}
            <div className="mt-8 grid w-3/4 grid-cols-3 border-t border-[#d8d1c2] pt-4 text-center">
              {/* Stat 1 */}
              <div className="min-w-0 space-y-2 sm:text-left">
                <Skeleton className="mx-auto h-8 w-12 bg-[#dce9df] sm:mx-0 sm:h-9" />
                <Skeleton className="mx-auto h-3 w-16 bg-[#dce9df] sm:mx-0" />
              </div>

              {/* Stat 2 */}
              <div className="min-w-0 space-y-2">
                <Skeleton className="mx-auto h-8 w-12 bg-[#dce9df] sm:h-9" />
                <Skeleton className="mx-auto h-3 w-16 bg-[#dce9df]" />
              </div>

              {/* Stat 3 */}
              <div className="min-w-0 space-y-2 sm:text-right">
                <Skeleton className="mx-auto h-8 w-14 bg-[#dce9df] sm:mx-0 sm:ml-auto sm:h-9" />
                <Skeleton className="mx-auto h-3 w-20 bg-[#dce9df] sm:ml-auto" />
              </div>
            </div>
          </div>

          {/* RIGHT FOOD SLIDER */}
          <div
            role="presentation"
            className="relative isolate grid min-w-0 items-center pb-6 pt-12 text-[#03291c] max-sm:ml-0 lg:ml-10 lg:py-8 lg:pl-16"
          >
            {/* Curved Green and Yellow Background */}
            <div
              aria-hidden="true"
              className="absolute -inset-x-16 inset-y-0 -z-10 rounded-[50%_50%_0_0/72px_72px] border-t-[7px] border-[#e8d95c] bg-[#eef8f2] lg:left-0 lg:-right-[50vw] lg:rounded-[160px_0_0_105px/65%_0_0_35%] lg:border-l-[8px] lg:border-t-0"
            />

            <div className="mx-auto ml-0 w-full min-w-0 max-w-[440px] lg:ml-18">
              {/* Featured Food Image */}
              <div className="relative mx-auto grid aspect-[33/23] w-full max-w-[330px] place-items-center sm:max-w-[440px]">
                {/* Food Image Glow */}
                <div
                  aria-hidden="true"
                  className="absolute inset-3 -z-10 rounded-full bg-[#8fda85]/35 blur-2xl"
                />

                {/* Transparent Food Image Placeholder */}
                <Skeleton className="h-[75%] w-[75%] rounded-[45%] bg-[#dce9df]/80" />

                {/* Most Loved Badge */}
                <div className="absolute left-0 top-2 inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 shadow-md sm:-left-5">
                  <Skeleton className="h-4 w-4 rounded-full bg-orange-200" />
                  <Skeleton className="h-3 w-16" />
                </div>
              </div>

              {/* Featured Food Information */}
              <div className="mx-auto mt-4 flex w-full max-w-[390px] items-center justify-between gap-3 max-sm:flex-col max-sm:items-stretch">
                {/* Food Name and Price */}
                <div className="min-w-0 space-y-2">
                  <Skeleton className="h-3 w-28 bg-[#075b3d]/15" />

                  <Skeleton className="h-7 w-44 bg-[#dce9df]" />

                  <Skeleton className="h-5 w-24 bg-[#dce9df]" />
                </div>

                {/* Food Order Button */}
                <Skeleton className="h-12 w-full shrink-0 rounded-full bg-[#ffcc00]/50 sm:w-32" />
              </div>

              {/* Slider Navigation */}
              <div className="mx-auto mt-4 flex w-full max-w-[390px] items-center gap-2 border-t border-[#a5d9bd] pt-3">
                {/* Previous */}
                <Skeleton className="h-10 w-10 rounded-full border border-[#56816b]/30 bg-white" />

                {/* Next */}
                <Skeleton className="h-10 w-10 rounded-full border border-[#56816b]/30 bg-white" />

                {/* Pagination Dots */}
                <div className="ml-auto flex items-center gap-2 px-2">
                  <Skeleton className="h-2 w-5 rounded-full bg-[#075b3d]" />
                  <Skeleton className="h-2 w-2 rounded-full bg-[#56816b]" />
                  <Skeleton className="h-2 w-2 rounded-full bg-[#56816b]" />
                  <Skeleton className="h-2 w-2 rounded-full bg-[#56816b]" />
                </div>

                {/* Play / Pause */}
                <Skeleton className="h-10 w-10 rounded-full border border-[#56816b]/30 bg-white" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RESTAURANT FEATURE STRIP */}
      <section className="border-b border-gray-100 bg-white">
        <div className="mx-auto grid max-w-[1220px] divide-y divide-gray-100 px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-5">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="py-5 text-center">
              <Skeleton className="mx-auto h-4 w-40" />
              <Skeleton className="mx-auto mt-2 h-3 w-36" />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

/* ==========================================
   TODAY'S AVAILABLE SKELETON
========================================== */

function TodayAvailableSkeleton() {
  return (
    <section className="bg-white px-5 py-14">
      <div className="mx-auto max-w-[1155px]">
        <div className="mb-8 text-center">
          <SectionHeading centered />
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <ProductCardSkeleton key={index} imageRatio="aspect-[4/3]" />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ==========================================
   PRE-ORDER EVENT SKELETON
========================================== */

function PreOrderSkeleton() {
  return (
    <section className="bg-[#f7f5ed] px-4 py-16 sm:px-6 lg:py-20">
      <div className="mx-auto max-w-[1220px]">
        {/* Heading */}
        <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <Skeleton className="h-8 w-36 rounded-full bg-[#e8f4ed]" />

            <Skeleton className="mt-4 h-10 w-64 bg-[#e7efe9]" />

            <Skeleton className="mt-3 h-3 w-full max-w-[580px] bg-[#e7efe9]" />
            <Skeleton className="mt-2 h-3 w-4/5 bg-[#e7efe9]" />
          </div>

          <Skeleton className="h-11 w-36 rounded-full" />
        </div>

        {/* Event Card */}
        <div className="grid w-full gap-6 overflow-hidden rounded-[24px] border border-[#dce8e0] bg-white p-3 shadow-sm lg:grid-cols-[1.15fr_1fr]">
          {/* Event Image */}
          <Skeleton className="min-h-[260px] rounded-[18px] sm:min-h-[340px] lg:min-h-[460px]" />

          {/* Event Content */}
          <div className="flex flex-col justify-center p-4 sm:p-8 lg:p-10">
            <Skeleton className="h-8 w-3/4" />

            <Skeleton className="mt-4 h-3 w-full" />
            <Skeleton className="mt-2 h-3 w-5/6" />

            {/* Included Items */}
            <div className="mt-6">
              <Skeleton className="h-3 w-32" />

              <div className="mt-4 grid grid-cols-2 gap-3">
                {Array.from({ length: 6 }).map((_, index) => (
                  <Skeleton key={index} className="h-4 w-full" />
                ))}
              </div>
            </div>

            {/* Price and Booking */}
            <div className="mt-8 flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-2">
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-8 w-28" />
              </div>

              <Skeleton className="h-12 w-36 rounded-full bg-[#ffcc00]/40" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ==========================================
   CATEGORY SKELETON
========================================== */

function CategorySkeleton() {
  return (
    <section id="menu-categories" className="bg-[#faf7f0] px-5 py-14">
      <div className="mx-auto max-w-[1155px]">
        <div className="mb-8 text-center">
          <SectionHeading centered />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="relative aspect-[2.25] overflow-hidden rounded-2xl bg-[#d3e8db] shadow-sm"
            >
              <Skeleton className="absolute inset-0 rounded-none" />

              <div className="absolute bottom-0 flex w-full items-center justify-between p-5">
                <Skeleton className="h-5 w-32" light />
                <Skeleton className="h-10 w-10 rounded-full bg-[#ffcc00]/50" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ==========================================
   FEATURED FOODS SKELETON
========================================== */

function FeaturedFoodsSkeleton() {
  return (
    <section className="bg-white px-5 py-14">
      <div className="mx-auto max-w-[1155px]">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3 sm:flex-nowrap">
          <div>
            <Skeleton className="h-7 w-52" />
            <Skeleton className="mt-2 h-3 w-56" />
          </div>

          <Skeleton className="h-10 w-32 rounded-full" />
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <ProductCardSkeleton key={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ==========================================
   ORDER TICKET RAIL SKELETON
========================================== */

function OrderTicketRailSkeleton() {
  return (
    <section className="relative overflow-hidden bg-[#f0ebdf] py-12 text-[#052b24] md:py-16 lg:py-20">
      <div className="mx-auto grid max-w-[1248px] items-end gap-6 px-5 md:grid-cols-[1.15fr_0.85fr] md:gap-12">
        <div>
          <Skeleton className="mb-4 h-3 w-40 bg-[#a65339]/20" />
          <Skeleton className="h-10 w-full max-w-[440px] bg-[#dce9df]" />
          <Skeleton className="mt-3 h-10 w-4/5 max-w-[350px] bg-[#dce9df]" />
        </div>

        <div className="space-y-3">
          <Skeleton className="h-3 w-full bg-[#dce9df]" />
          <Skeleton className="h-3 w-5/6 bg-[#dce9df]" />
          <Skeleton className="h-3 w-4/5 bg-[#dce9df]" />
        </div>
      </div>

      <div className="relative mx-auto mt-10 max-w-[1536px] px-4 md:mt-14 md:px-8">
        <div className="absolute left-4 right-4 top-0 z-20 h-[12px] rounded-full bg-gradient-to-b from-[#d3d3c8] via-[#a7a99d] to-[#777c71] shadow-md md:left-8 md:right-8" />

        <div className="mx-auto grid max-w-[1248px] grid-cols-2 items-start gap-x-4 gap-y-10 px-1 pb-5 pt-3 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-6 lg:gap-x-5">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="relative min-w-0">
              <div className="absolute -top-[10px] left-1/2 z-30 h-[24px] w-[36px] -translate-x-1/2 rounded-b-[7px] bg-[#92968a]" />

              <div className="rotate-1 bg-[#fffdf5] px-4 pb-5 pt-7 shadow-md sm:px-5">
                <div className="mb-6 flex justify-between">
                  <Skeleton className="h-3 w-12" />
                  <Skeleton className="h-5 w-8 rounded-sm" />
                </div>

                <Skeleton className="h-6 w-4/5" />
                <Skeleton className="mt-4 h-3 w-full" />
                <Skeleton className="mt-2 h-3 w-4/5" />
                <Skeleton className="mt-2 h-3 w-full" />

                <div className="my-5 border-t border-dotted border-[#9b9c8e]" />

                <Skeleton className="h-3 w-3/4 bg-[#a65339]/15" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ==========================================
   HOW IT WORKS
========================================== */

function HowItWorksSkeleton() {
  return (
    <section className="bg-[#faf7f0] px-5 py-14">
      <div className="mx-auto max-w-[1155px]">
        <div className="mb-8 text-center">
          <SectionHeading centered />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="rounded-xl border border-gray-100 bg-white px-6 py-7 text-center shadow-sm"
            >
              <Skeleton className="mx-auto h-10 w-10 rounded-full bg-[#08613f]/20" />

              <Skeleton className="mx-auto mt-4 h-5 w-40" />

              <Skeleton className="mx-auto mt-3 h-3 w-full" />
              <Skeleton className="mx-auto mt-2 h-3 w-4/5" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ==========================================
   WHY CHOOSE US
========================================== */

function WhyChooseUsSkeleton() {
  return (
    <section className="bg-[#edf7f1] px-5 py-14">
      <div className="mx-auto max-w-[1155px]">
        <div className="mb-8 flex justify-center">
          <Skeleton className="h-7 w-48" />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="rounded-xl border border-gray-100 bg-white px-5 py-7 text-center shadow-sm"
            >
              <Skeleton className="mx-auto h-12 w-12 rounded-xl bg-[#08613f]/20" />

              <Skeleton className="mx-auto mt-4 h-4 w-36" />

              <Skeleton className="mx-auto mt-3 h-3 w-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ==========================================
   FIND US
========================================== */

function FindUsSkeleton() {
  return (
    <section className="bg-[#faf7f0] px-5 py-14">
      <div className="mx-auto max-w-[1155px]">
        <div className="grid overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm md:grid-cols-2">
          {/* Restaurant Information */}
          <div className="p-7 sm:p-10">
            <Skeleton className="h-7 w-28" />

            <div className="mt-5 space-y-5">
              <div className="space-y-2">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-3 w-4/5" />
              </div>

              <div className="space-y-2">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-3 w-36" />
              </div>

              <div className="space-y-2">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-3 w-40" />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              <Skeleton className="h-10 w-24 rounded-full" />
              <Skeleton className="h-10 w-28 rounded-full" />
              <Skeleton className="h-10 w-28 rounded-full" />
            </div>
          </div>

          {/* Order Now Panel */}
          <div className="flex min-h-[280px] flex-col items-center justify-center bg-gradient-to-br from-[#03291c] to-[#08613f] p-8 text-center">
            <Skeleton className="h-9 w-36" light />

            <Skeleton className="mt-3 h-8 w-48 bg-[#ffcc00]/30" />

            <Skeleton className="mt-6 h-12 w-32 rounded-full bg-[#ffcc00]/50" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ==========================================
   MAIN PUBLIC LOADING PAGE
========================================== */

export default function PublicLoading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="min-w-0 overflow-hidden bg-[#faf7f0]"
    >
      <span className="sr-only">Loading Side Kitchen Café website...</span>

      {/* FOOD CATEGORY NAVIGATION */}
      <div className="sticky top-[111px] z-40 hidden border-b border-[#dce8e0] bg-white lg:block">
        <div className="mx-auto flex min-h-[45px] max-w-[1210px] items-center justify-between gap-6 px-4">
          <div className="flex items-center gap-7">
            {Array.from({ length: 6 }).map((_, index) => (
              <Skeleton key={index} className="h-3 w-16" />
            ))}
          </div>

          <div className="flex items-center gap-6">
            <Skeleton className="h-3 w-16" />
            <Skeleton className="h-3 w-16" />
          </div>
        </div>
      </div>

      {/* 1. HERO + FEATURE STRIP */}
      <HeroSkeleton />

      {/* 2. TODAY'S AVAILABLE */}
      <TodayAvailableSkeleton />

      {/* 3. PRE-ORDER EVENTS */}
      <PreOrderSkeleton />

      {/* 4. EXPLORE CATEGORY */}
      <CategorySkeleton />

      {/* 5. FEATURED FOODS */}
      <FeaturedFoodsSkeleton />

      {/* 6. ORDER TICKET RAIL */}
      <OrderTicketRailSkeleton />

      {/* 7. HOW IT WORKS */}
      <HowItWorksSkeleton />

      {/* 8. WHY CHOOSE US */}
      <WhyChooseUsSkeleton />

      {/* 9. FIND US */}
      <FindUsSkeleton />

      {/* LOADING FOOTER */}
      <div className="flex items-center justify-center gap-3 bg-[#faf7f0] py-8">
        <span className="h-2 w-2 animate-ping rounded-full bg-[#08613f] motion-reduce:animate-none" />

        <p className="text-sm font-medium text-[#73817b]">
          Preparing something delicious...
        </p>
      </div>
    </div>
  );
}
