// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { ChevronLeft, ChevronRight, Flame, Pause, Play } from "lucide-react";
// import { useEffect, useState } from "react";

// import { useFeaturedProducts } from "@/hooks/product.hook";
// import { useRestaurantSetting } from "@/hooks/restaurant-setting.hook";

// const yellow =
//   "inline-flex items-center justify-center rounded-full bg-[#ffcc00] text-sm font-bold text-[#03291c] transition hover:bg-yellow-400";

// const arrow =
//   "grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#56816b] bg-white text-[#075b3d] transition hover:bg-[#075b3d] hover:text-white";

// export default function Hero() {
//   const setting = useRestaurantSetting().data?.data;
//   const query = useFeaturedProducts();

//   const foods = (query.data?.data ?? []).filter(
//     (product) => product.isFeatured === true,
//   );

//   const count = foods.length;
//   const [index, setIndex] = useState(0);
//   const [paused, setPaused] = useState(false);
//   const [failed, setFailed] = useState<string | null>(null);

//   const current = count ? index % count : 0;
//   const food = foods[current];

//   // Respect the user's reduced-motion preference.
//   useEffect(() => {
//     if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
//       setPaused(true);
//     }
//   }, []);

//   // Automatic slider.
//   useEffect(() => {
//     if (count < 2 || paused) return;

//     const timer = window.setInterval(() => {
//       setIndex((previous) => (previous + 1) % count);
//     }, 5000);

//     return () => window.clearInterval(timer);
//   }, [count, paused]);

//   function select(nextIndex: number) {
//     if (!count) return;

//     setIndex((nextIndex + count) % count);
//     setPaused(true);
//   }

//   return (
//     <>
//       {/* ================= HERO SECTION ================= */}
//       <section className="overflow-hidden bg-gradient-to-br from-[#eef8f2] via-[#edf7f1] to-[#f1f4d9] pt-[60px] md:pt-0">
//         {/* Same width and padding as FoodCategoryNav */}
//         <div className="mx-auto grid w-full max-w-[1220px] grid-cols-1 px-4 sm:px-5 lg:grid-cols-2">
//           {/* ================= LEFT CONTENT ================= */}
//           <div className="min-w-0 self-center py-10 lg:py-14 lg:pr-8">
//             {/* Top Badge */}
//             <span className="inline-flex rounded-full border border-[#a5d9bd] bg-white px-4 py-1.5 text-xs font-bold tracking-[2px] text-[#075b3d]">
//               {setting?.heroBadge || "MADE FOR GOOD MOMENTS"}
//             </span>

//             {/* Restaurant Heading */}
//             <h1 className="mt-5 text-balance break-words text-4xl font-extrabold leading-[1.1] tracking-tight text-[#03291c] sm:text-5xl lg:text-[42px]">
//               {setting?.tagline || (
//                 <>
//                   Restaurant meals.
//                   <span className="block text-[#08613f]">Café favorites.</span>
//                 </>
//               )}
//             </h1>

//             {/* Description */}
//             <p className="mt-5 max-w-[500px] text-[15px] leading-7 text-gray-700">
//               {setting?.description ??
//                 "Restaurant meals and handcrafted coffee, delivered to your door."}
//             </p>

//             {/* Action Buttons */}
//             <div className="mt-7 flex flex-wrap items-center gap-3">
//               <Link href="/foods" className={`${yellow} px-6 py-3.5`}>
//                 Order Now
//               </Link>

//               <Link
//                 href="#menu-categories"
//                 className="rounded-full border border-[#08613f] px-5 py-3.5 text-sm font-semibold text-[#075b3d] transition hover:bg-[#075b3d] hover:text-white"
//               >
//                 View Categories
//               </Link>
//             </div>

//             {/* Hero Stats */}
//             <div className="mt-8 grid w-3/4 grid-cols-3 border-t border-[#d8d1c2] pt-4 text-[#292b26]">
//               {/* First Stat */}
//               <div className="text-center sm:text-left">
//                 <p className="text-3xl font-semibold leading-none sm:text-4xl">
//                   {setting?.heroStat1Value || "6"}
//                 </p>

//                 <p className="mt-2 text-[8px] font-medium uppercase tracking-[1.5px] text-[#77756d] sm:text-[9px]">
//                   {setting?.heroStat1Label || "Ways to order"}
//                 </p>
//               </div>

//               {/* Second Stat */}
//               <div className="text-center">
//                 <p className="text-3xl font-semibold leading-none sm:text-4xl">
//                   {setting?.heroStat2Value || "2"}
//                 </p>

//                 <p className="mt-2 text-[8px] font-medium uppercase tracking-[1.5px] text-[#77756d] sm:text-[9px]">
//                   {setting?.heroStat2Label || "Kitchens"}
//                 </p>
//               </div>

//               {/* Third Stat */}
//               <div className="text-center sm:text-right">
//                 <p className="text-3xl font-semibold leading-none sm:text-4xl">
//                   {setting?.heroStat3Value || "48 h"}
//                 </p>

//                 <p className="mt-2 text-[8px] font-medium uppercase tracking-[1.5px] text-[#77756d] sm:text-[9px]">
//                   {setting?.heroStat3Label || "To plan a feast"}
//                 </p>
//               </div>
//             </div>

//           </div>

//           {/* ================= RIGHT FOOD SLIDER ================= */}
//           <div
//             role="region"
//             aria-label="Featured foods"
//             className="relative isolate grid min-w-0 items-center pb-6 pt-12 ml-10 text-[#03291c] lg:py-8 lg:pl-16"
//           >
//             {/* Curved Green and Yellow Background */}
//             <div
//               aria-hidden="true"
//               className="absolute -inset-x-16 inset-y-0 -z-10 rounded-[50%_50%_0_0/72px_72px] border-t-[7px] border-[#e8d95c] bg-[#eef8f2] lg:left-0 lg:-right-[50vw] lg:rounded-[160px_0_0_105px/65%_0_0_35%] lg:border-l-[8px] lg:border-t-0"
//             />

//             <div className="mx-auto w-full min-w-0 max-w-[440px] ml-18">
//               {/* Loading State */}
//               {query.isLoading ? (
//                 <div
//                   role="status"
//                   className="grid min-h-[260px] place-items-center motion-safe:animate-pulse"
//                 >
//                   Loading dishes…
//                 </div>
//               ) : query.isError || !food ? (
//                 /* Empty or Error State */
//                 <div className="py-14 text-center">
//                   <p>
//                     {query.isError
//                       ? "Couldn’t load featured foods."
//                       : "No featured foods available."}
//                   </p>

//                   <Link href="/foods" className={`${yellow} mt-4 px-5 py-3`}>
//                     Explore Foods
//                   </Link>
//                 </div>
//               ) : (
//                 <>
//                   {/* Food Image */}
//                   <div className="relative mx-auto grid aspect-[33/23] w-full max-w-[330px] place-items-center sm:max-w-[440px] ">
//                     <div
//                       aria-hidden="true"
//                       className="absolute inset-3 -z-10 rounded-full bg-[#8fda85]/35 blur-2xl"
//                     />

//                     {food.imageUrl && food.imageUrl !== failed ? (
//                       <Image
//                         key={food.id}
//                         src={food.imageUrl}
//                         alt={food.name}
//                         fill
//                         priority={current === 0}
//                         sizes="(max-width: 369px) calc(100vw - 40px), (max-width: 639px) 330px, 440px"
//                         onError={() => setFailed(food.imageUrl ?? null)}
//                         className="object-contain [mask-image:radial-gradient(ellipse_closest-side,black_88%,transparent_106%)] motion-safe:animate-[heroDish_450ms_ease-out]"
//                       />
//                     ) : (
//                       <Flame size={54} className="text-[#08613f]" />
//                     )}

//                     <span className="absolute left-0 top-2 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-2 text-xs font-bold text-[#03291c] shadow-md sm:-left-5">
//                       <Flame size={16} className="text-orange-500" />
//                       Most loved
//                     </span>
//                   </div>

//                   {/* Food Information */}
//                   <div className="mx-auto mt-4 flex w-full max-w-[390px] items-center  justify-between gap-3">
//                     <div
//                       className="min-w-0"
//                       aria-live={paused ? "polite" : "off"}
//                     >
//                       <p className="text-[11px] font-bold tracking-[2px] text-[#075b3d]">
//                         FEATURED FOOD
//                       </p>
//                       <h2 className="mt-1 break-words text-xl font-extrabold leading-tight sm:text-2xl">
//                         {food.name}
//                       </h2>
//                       <p className="mt-1 text-lg font-bold text-[#075b3d]">
//                         ৳{food.price}
//                       </p>
//                     </div>

//                     <Link
//                       href={`/foods/${food.id}`}
//                       onFocus={() => setPaused(true)}
//                       className={`${yellow} shrink-0 px-4 py-3 sm:px-6`}
//                     >
//                       Order Now
//                     </Link>
//                   </div>

//                   {/* Slider Navigation */}
//                   {count > 1 && (
//                     <div className="mx-auto mt-4 flex w-full max-w-[390px] items-center gap-2 border-t border-[#a5d9bd] pt-3">
//                       <button
//                         type="button"
//                         aria-label="Previous food"
//                         className={arrow}
//                         onClick={() => select(current - 1)}
//                       >
//                         <ChevronLeft size={19} />
//                       </button>

//                       <button
//                         type="button"
//                         aria-label="Next food"
//                         className={arrow}
//                         onClick={() => select(current + 1)}
//                       >
//                         <ChevronRight size={19} />
//                       </button>

//                       <div className="ml-auto flex items-center">
//                         {count > 5 ? (
//                           <span className="px-2 text-sm tabular-nums">
//                             {current + 1} / {count}
//                           </span>
//                         ) : (
//                           foods.map((item, itemIndex) => (
//                             <button
//                               key={item.id}
//                               type="button"
//                               aria-label={`Show ${item.name}`}
//                               aria-current={current === itemIndex}
//                               onClick={() => select(itemIndex)}
//                               className="grid h-10 w-6 place-items-center"
//                             >
//                               <span
//                                 className={`h-2 rounded-full transition-all duration-300 ${
//                                   current === itemIndex
//                                     ? "w-5 bg-[#075b3d]"
//                                     : "w-2 bg-[#56816b]"
//                                 }`}
//                               />
//                             </button>
//                           ))
//                         )}
//                       </div>

//                       <button
//                         type="button"
//                         aria-label={paused ? "Play slides" : "Pause slides"}
//                         className={arrow}
//                         onClick={() => setPaused((previous) => !previous)}
//                       >
//                         {paused ? <Play size={15} /> : <Pause size={15} />}
//                       </button>
//                     </div>
//                   )}
//                 </>
//               )}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ================= FEATURE SECTION ================= */}
//       <section className="border-b border-gray-100 bg-white">
//         <div className="mx-auto grid max-w-[1220px] divide-y divide-gray-100 px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-5">
//           {[
//             ["Fresh & Made to Order", "Prepared when you order"],
//             ["Fast Local Delivery", setting?.deliveryArea],
//             ["Pay Your Way", "bKash & Cash on Delivery"],
//           ].map(([title, text]) => (
//             <div key={title} className="py-5 text-center">
//               <h3 className="text-sm font-bold text-[#075b3d]">{title}</h3>
//               {text && <p className="mt-1 text-xs text-gray-500">{text}</p>}
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* ================= CUSTOM ANIMATION ================= */}
//       <style>{`
//         @keyframes heroDish {
//           from {
//             opacity: 0;
//             transform: translateY(6px) scale(0.97);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0) scale(1);
//           }
//         }
//       `}</style>
//     </>
//   );
// }


"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Flame,
  Pause,
  Play,
} from "lucide-react";
import { useEffect, useState } from "react";

import { useFeaturedProducts } from "@/hooks/product.hook";
import { useRestaurantSetting } from "@/hooks/restaurant-setting.hook";

const yellow =
  "inline-flex items-center justify-center rounded-full bg-[#ffcc00] text-sm font-bold text-[#03291c] transition hover:bg-yellow-400";

const arrow =
  "grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#56816b] bg-white text-[#075b3d] transition hover:bg-[#075b3d] hover:text-white";

export default function Hero() {
  const setting = useRestaurantSetting().data?.data;
  const query = useFeaturedProducts();

  const foods = (query.data?.data ?? []).filter(
    (product) => product.isFeatured === true,
  );

  const count = foods.length;

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [failed, setFailed] = useState<string | null>(null);

  const current = count ? index % count : 0;
  const food = foods[current];

  // Respect the user's reduced-motion preference.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPaused(true);
    }
  }, []);

  // Automatic slider.
  useEffect(() => {
    if (count < 2 || paused) {
      return;
    }

    const timer = window.setInterval(() => {
      setIndex((previous) => (previous + 1) % count);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [count, paused]);

  function select(nextIndex: number) {
    if (!count) {
      return;
    }

    setIndex((nextIndex + count) % count);
    setPaused(true);
  }

  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <section className="overflow-hidden bg-gradient-to-br from-[#eef8f2] via-[#edf7f1] to-[#f1f4d9] pt-[60px] md:pt-0">
        <div className="mx-auto grid w-full max-w-[1220px] grid-cols-1 px-4 sm:px-5 lg:grid-cols-2">
          {/* ================= LEFT CONTENT ================= */}
          <div className="min-w-0 self-center py-10 lg:py-14 lg:pr-8">
            {/* Top Badge */}
            <span className="inline-flex max-w-full rounded-full border border-[#a5d9bd] bg-white px-4 py-1.5 text-xs font-bold tracking-[2px] text-[#075b3d]">
              {setting?.heroBadge || "MADE FOR GOOD MOMENTS"}
            </span>

            {/* Restaurant Heading */}
            <h1 className="mt-5 text-balance break-words text-4xl font-extrabold leading-[1.1] tracking-tight text-[#03291c] sm:text-5xl lg:text-[42px]">
              {setting?.tagline || (
                <>
                  Restaurant meals.
                  <span className="block text-[#08613f]">
                    Café favorites.
                  </span>
                </>
              )}
            </h1>

            {/* Description */}
            <p className="mt-5 max-w-[500px] text-[15px] leading-7 text-gray-700">
              {setting?.description ??
                "Restaurant meals and handcrafted coffee, delivered to your door."}
            </p>

            {/* Action Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3 max-sm:flex-col max-sm:items-stretch">
              <Link
                href="/foods"
                className={`${yellow} px-6 py-3.5 max-sm:w-full`}
              >
                Order Now
              </Link>

              <Link
                href="#menu-categories"
                className="rounded-full border border-[#08613f] px-5 py-3.5 text-center text-sm font-semibold text-[#075b3d] transition hover:bg-[#075b3d] hover:text-white max-sm:w-full"
              >
                View Categories
              </Link>
            </div>

            {/* Hero Stats */}
            <div className="mt-8 grid w-3/4 grid-cols-3 border-t border-[#d8d1c2] pt-4 text-[#292b26]">
              {/* First Stat */}
              <div className="min-w-0 text-center sm:text-left">
                <p className="text-3xl font-semibold leading-none sm:text-4xl">
                  {setting?.heroStat1Value || "6"}
                </p>

                <p className="mt-2 break-words text-[8px] font-medium uppercase tracking-[1.5px] text-[#77756d] sm:text-[9px]">
                  {setting?.heroStat1Label || "Ways to order"}
                </p>
              </div>

              {/* Second Stat */}
              <div className="min-w-0 text-center">
                <p className="text-3xl font-semibold leading-none sm:text-4xl">
                  {setting?.heroStat2Value || "2"}
                </p>

                <p className="mt-2 break-words text-[8px] font-medium uppercase tracking-[1.5px] text-[#77756d] sm:text-[9px]">
                  {setting?.heroStat2Label || "Kitchens"}
                </p>
              </div>

              {/* Third Stat */}
              <div className="min-w-0 text-center sm:text-right">
                <p className="text-3xl font-semibold leading-none sm:text-4xl">
                  {setting?.heroStat3Value || "48 h"}
                </p>

                <p className="mt-2 break-words text-[8px] font-medium uppercase tracking-[1.5px] text-[#77756d] sm:text-[9px]">
                  {setting?.heroStat3Label || "To plan a feast"}
                </p>
              </div>
            </div>
          </div>

          {/* ================= RIGHT FOOD SLIDER ================= */}
          <div
            role="region"
            aria-label="Featured foods"
            className="relative isolate grid min-w-0 items-center pb-6 pt-12 text-[#03291c] max-sm:ml-0 lg:ml-10 lg:py-8 lg:pl-16"
          >
            {/* Curved Green and Yellow Background */}
            <div
              aria-hidden="true"
              className="absolute -inset-x-16 inset-y-0 -z-10 rounded-[50%_50%_0_0/72px_72px] border-t-[7px] border-[#e8d95c] bg-[#eef8f2] lg:left-0 lg:-right-[50vw] lg:rounded-[160px_0_0_105px/65%_0_0_35%] lg:border-l-[8px] lg:border-t-0"
            />

            <div className="mx-auto ml-0 w-full min-w-0 max-w-[440px] lg:ml-18">
              {/* Loading State */}
              {query.isLoading ? (
                <div
                  role="status"
                  className="grid min-h-[260px] place-items-center motion-safe:animate-pulse"
                >
                  Loading dishes…
                </div>
              ) : query.isError || !food ? (
                /* Empty or Error State */
                <div className="py-14 text-center">
                  <p>
                    {query.isError
                      ? "Couldn’t load featured foods."
                      : "No featured foods available."}
                  </p>

                  <Link
                    href="/foods"
                    className={`${yellow} mt-4 px-5 py-3`}
                  >
                    Explore Foods
                  </Link>
                </div>
              ) : (
                <>
                  {/* Food Image */}
                  <div className="relative mx-auto grid aspect-[33/23] w-full max-w-[330px] place-items-center sm:max-w-[440px]">
                    <div
                      aria-hidden="true"
                      className="absolute inset-3 -z-10 rounded-full bg-[#8fda85]/35 blur-2xl"
                    />

                    {food.imageUrl && food.imageUrl !== failed ? (
                      <Image
                        key={food.id}
                        src={food.imageUrl}
                        alt={food.name}
                        fill
                        priority={current === 0}
                        sizes="(max-width: 369px) calc(100vw - 40px), (max-width: 639px) 330px, 440px"
                        onError={() => setFailed(food.imageUrl ?? null)}
                        className="object-contain [mask-image:radial-gradient(ellipse_closest-side,black_88%,transparent_106%)] motion-safe:animate-[heroDish_450ms_ease-out]"
                      />
                    ) : (
                      <Flame size={54} className="text-[#08613f]" />
                    )}

                    <span className="absolute left-0 top-2 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-2 text-xs font-bold text-[#03291c] shadow-md sm:-left-5">
                      <Flame size={16} className="text-orange-500" />
                      Most loved
                    </span>
                  </div>

                  {/* Food Information */}
                  <div className="mx-auto mt-4 flex w-full max-w-[390px] items-center justify-between gap-3 max-sm:flex-col max-sm:items-stretch">
                    <div
                      className="min-w-0"
                      aria-live={paused ? "polite" : "off"}
                    >
                      <p className="text-[11px] font-bold tracking-[2px] text-[#075b3d]">
                        FEATURED FOOD
                      </p>

                      <h2 className="mt-1 break-words text-xl font-extrabold leading-tight sm:text-2xl">
                        {food.name}
                      </h2>

                      <p className="mt-1 text-lg font-bold text-[#075b3d]">
                        ৳{food.price}
                      </p>
                    </div>

                    <Link
                      href={`/foods/${food.id}`}
                      onFocus={() => setPaused(true)}
                      className={`${yellow} shrink-0 px-4 py-3 sm:px-6 max-sm:w-full`}
                    >
                      Order Now
                    </Link>
                  </div>

                  {/* Slider Navigation */}
                  {count > 1 && (
                    <div className="mx-auto mt-4 flex w-full max-w-[390px] items-center gap-2 border-t border-[#a5d9bd] pt-3">
                      <button
                        type="button"
                        aria-label="Previous food"
                        className={arrow}
                        onClick={() => select(current - 1)}
                      >
                        <ChevronLeft size={19} />
                      </button>

                      <button
                        type="button"
                        aria-label="Next food"
                        className={arrow}
                        onClick={() => select(current + 1)}
                      >
                        <ChevronRight size={19} />
                      </button>

                      <div className="ml-auto flex min-w-0 items-center">
                        {count > 5 ? (
                          <span className="px-2 text-sm tabular-nums">
                            {current + 1} / {count}
                          </span>
                        ) : (
                          foods.map((item, itemIndex) => (
                            <button
                              key={item.id}
                              type="button"
                              aria-label={`Show ${item.name}`}
                              aria-current={current === itemIndex}
                              onClick={() => select(itemIndex)}
                              className="grid h-10 w-6 place-items-center"
                            >
                              <span
                                className={`h-2 rounded-full transition-all duration-300 ${
                                  current === itemIndex
                                    ? "w-5 bg-[#075b3d]"
                                    : "w-2 bg-[#56816b]"
                                }`}
                              />
                            </button>
                          ))
                        )}
                      </div>

                      <button
                        type="button"
                        aria-label={paused ? "Play slides" : "Pause slides"}
                        className={arrow}
                        onClick={() => setPaused((previous) => !previous)}
                      >
                        {paused ? <Play size={15} /> : <Pause size={15} />}
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ================= FEATURE SECTION ================= */}
      <section className="border-b border-gray-100 bg-white">
        <div className="mx-auto grid max-w-[1220px] divide-y divide-gray-100 px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-5">
          {[
            ["Fresh & Made to Order", "Prepared when you order"],
            ["Fast Local Delivery", setting?.deliveryArea],
            ["Pay Your Way", "bKash & Cash on Delivery"],
          ].map(([title, text]) => (
            <div key={title} className="py-5 text-center">
              <h3 className="text-sm font-bold text-[#075b3d]">{title}</h3>

              {text && <p className="mt-1 text-xs text-gray-500">{text}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* ================= CUSTOM ANIMATION ================= */}
      <style>{`
        @keyframes heroDish {
          from {
            opacity: 0;
            transform: translateY(6px) scale(0.97);
          }

          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </>
  );
}