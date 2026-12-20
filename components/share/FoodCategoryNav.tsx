// "use client";

// import { useEffect, useRef, useState } from "react";
// import Link from "next/link";

// import {
//   ChevronLeft,
//   ChevronRight,
//   Store,
//   Utensils,
// } from "lucide-react";

// import { useCategories } from "@/hooks/category.hook";

// type FoodCategoryNavProps = {
//   selectedCategoryId?: string;
// };

// // Common Category Button Style
// const pill =
//   "inline-flex h-[34px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 text-sm font-semibold transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#075b3d]";

// // Active Category Style
// const active =
//   "bg-[#075b3d] text-white [&>svg]:text-[#ffcc00]";

// // Navigation Arrow Style
// const arrow =
//   "grid h-8 w-8 shrink-0 place-items-center rounded-full text-[#075b3d] transition enabled:hover:bg-[#edf7f1] disabled:opacity-30";

// // Category URL
// const categoryUrl = (id: string) =>
//   `/foods?categoryId=${encodeURIComponent(id)}`;

// export default function FoodCategoryNav({
//   selectedCategoryId,
// }: FoodCategoryNavProps) {

//   // Get Categories
//   const { data } = useCategories();

//   // Active Categories Only
//   const categories = (data?.data ?? []).filter(
//     (category) => category.isActive,
//   );

//   // Find Kitchen Store
//   const store = categories.find(
//     (category) =>
//       category.name.trim().toLowerCase() === "kitchen store",
//   );

//   // Exclude Kitchen Store
//   const menu = categories.filter(
//     (category) =>
//       category.name.trim().toLowerCase() !== "kitchen store",
//   );

//   // Active Menu Detection
//   const allSelected = selectedCategoryId === "";

//   const storeSelected =
//     !!store && selectedCategoryId === store.id;

//   // Scroll References
//   const space = useRef<HTMLDivElement>(null);
//   const rail = useRef<HTMLDivElement>(null);
//   const list = useRef<HTMLDivElement>(null);

//   const [arrows, setArrows] = useState<
//     "none" | "left" | "right" | "both"
//   >("none");

//   // Automatic Scroll Detection
//   useEffect(() => {
//     const box = space.current;
//     const row = rail.current;
//     const items = list.current;

//     if (!box || !row || !items) return;

//     const update = () => {

//       if (items.offsetWidth <= box.clientWidth) {
//         setArrows("none");
//       } else if (row.scrollLeft <= 1) {
//         setArrows("right");
//       } else if (
//         row.scrollLeft + row.clientWidth >=
//         row.scrollWidth - 1
//       ) {
//         setArrows("left");
//       } else {
//         setArrows("both");
//       }

//     };

//     // Keep Selected Category Visible
//     const observer = new ResizeObserver(() => {

//       const selected = items.querySelector<HTMLElement>(
//         '[aria-current="page"]',
//       );

//       if (selected) {
//         row.scrollLeft =
//           selected.offsetLeft -
//           (row.clientWidth - selected.offsetWidth) / 2;
//       }

//       update();
//     });

//     observer.observe(box);
//     observer.observe(row);
//     observer.observe(items);

//     row.addEventListener("scroll", update);

//     return () => {
//       observer.disconnect();
//       row.removeEventListener("scroll", update);
//     };

//   }, [selectedCategoryId, data]);

//   // Horizontal Scroll
//   const move = (direction: number) => {
//     const row = rail.current;

//     if (!row) return;

//     row.scrollBy({
//       left: direction * row.clientWidth * 0.8,
//     });
//   };

//   return (
//     <nav
//       aria-label="Food categories"
//       className="
//         sticky
//         top-[111px]
//         z-40
//         hidden
//         w-full
//         border-b
//         border-[#dce8e0]
//         bg-white
//         shadow-[0_3px_12px_rgba(3,31,20,0.05)]
//         lg:block
//       "
//     >

//       <div className="mx-auto flex h-11 max-w-[1220px] items-center gap-3 px-4">

//         {/* ================= TODAY'S AVAILABLE ================= */}

//         <Link
//           href="/foods"
//           aria-current={allSelected ? "page" : undefined}
//           className={`${pill} ${
//             allSelected
//               ? active
//               : "bg-[#edf7f1] text-[#075b3d] hover:bg-[#daefe2]"
//           }`}
//         >

//           <Utensils
//             size={16}
//             aria-hidden="true"
//           />

//           Today&apos;s Available

//         </Link>

//         {/* ================= DYNAMIC CATEGORIES ================= */}

//         <div
//           ref={space}
//           className="flex min-w-0 flex-1 items-center"
//         >

//           {/* Previous Arrow */}
//           {arrows !== "none" && (

//             <button
//               type="button"
//               aria-label="Previous categories"
//               disabled={arrows === "right"}
//               onClick={() => move(-1)}
//               className={arrow}
//             >

//               <ChevronLeft
//                 size={18}
//                 strokeWidth={2}
//               />

//             </button>

//           )}

//           {/* Scrollable Categories */}
//           <div
//             ref={rail}
//             className="
//               relative
//               min-w-0
//               flex-1
//               overflow-x-auto
//               motion-safe:scroll-smooth
//               [scrollbar-width:none]
//               [&::-webkit-scrollbar]:hidden
//             "
//           >

//             <div
//               ref={list}
//               className="flex w-max items-center gap-1 p-1"
//             >

//               {menu.map((item) => {

//                 const selected =
//                   selectedCategoryId === item.id;

//                 return (
//                   <Link
//                     key={item.id}
//                     href={categoryUrl(item.id)}
//                     aria-current={
//                       selected ? "page" : undefined
//                     }
//                     className={`${pill} ${
//                       selected
//                         ? active
//                         : "text-[#294236] hover:bg-[#edf7f1] hover:text-[#075b3d]"
//                     }`}
//                   >

//                     {item.name}

//                   </Link>
//                 );

//               })}

//             </div>
//           </div>

//           {/* Next Arrow */}
//           {arrows !== "none" && (

//             <button
//               type="button"
//               aria-label="Next categories"
//               disabled={arrows === "left"}
//               onClick={() => move(1)}
//               className={arrow}
//             >

//               <ChevronRight
//                 size={18}
//                 strokeWidth={2}
//               />

//             </button>

//           )}

//         </div>

//         {/* ================= KITCHEN STORE ================= */}

//         {store && (

//           <div className="shrink-0 border-l border-[#dce8e0] pl-4">

//             <Link
//               href={categoryUrl(store.id)}
//               aria-current={
//                 storeSelected ? "page" : undefined
//               }
//               className=""
//             >

//               {store.name}

//             </Link>

//           </div>

//         )}

//       </div>
//     </nav>
//   );
// }

"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

import { ChevronLeft, ChevronRight, Utensils } from "lucide-react";

import { useCategories } from "@/hooks/category.hook";

type FoodCategoryNavProps = {
  selectedCategoryId?: string;
};

// Common Category Button Style
const pill =
  "inline-flex h-[34px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 text-sm font-semibold transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#075b3d]";

// Active Category Style
const active = "bg-[#075b3d] text-white [&>svg]:text-[#ffcc00]";

// Navigation Arrow Style
const arrow =
  "grid h-8 w-8 shrink-0 place-items-center rounded-full text-[#075b3d] transition enabled:hover:bg-[#edf7f1] disabled:opacity-30";

export default function FoodCategoryNav({
  selectedCategoryId = "",
}: FoodCategoryNavProps) {
  // Get URL Search Parameters
  const searchParams = useSearchParams();

  // Check Today's Available Selection
  const todaySelected = searchParams.get("availability") === "today";

  // Get Categories
  const { data } = useCategories();

  // Active Categories Only
  const categories = (data?.data ?? []).filter((category) => category.isActive);

  // Find Kitchen Store
  const store = categories.find(
    (category) => category.name.trim().toLowerCase() === "kitchen store",
  );

  // Exclude Kitchen Store
  const menu = categories.filter(
    (category) => category.name.trim().toLowerCase() !== "kitchen store",
  );

  // Check Kitchen Store Selection
  const storeSelected = !!store && selectedCategoryId === store.id;

  // Scroll References
  const space = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);

  // Arrow Visibility State
  const [arrows, setArrows] = useState<"none" | "left" | "right" | "both">(
    "none",
  );

  // Generate Category URL
  const categoryUrl = (id: string) => {
    const params = new URLSearchParams();

    // Keep Today's Available Filter
    if (todaySelected) {
      params.set("availability", "today");
    }

    // Add Category ID
    if (id) {
      params.set("categoryId", id);
    }

    const query = params.toString();

    return query ? `/foods?${query}` : "/foods";
  };

  // Automatic Scroll Detection
  useEffect(() => {
    const box = space.current;
    const row = rail.current;
    const items = list.current;

    if (!box || !row || !items) return;

    const update = () => {
      if (items.offsetWidth <= box.clientWidth) {
        setArrows("none");
      } else if (row.scrollLeft <= 1) {
        setArrows("right");
      } else if (row.scrollLeft + row.clientWidth >= row.scrollWidth - 1) {
        setArrows("left");
      } else {
        setArrows("both");
      }
    };

    // Keep Selected Category Visible
    const observer = new ResizeObserver(() => {
      const selected = items.querySelector<HTMLElement>(
        '[aria-current="page"]',
      );

      if (selected) {
        row.scrollLeft =
          selected.offsetLeft - (row.clientWidth - selected.offsetWidth) / 2;
      }

      update();
    });

    observer.observe(box);
    observer.observe(row);
    observer.observe(items);

    row.addEventListener("scroll", update);

    // Initial Update
    update();

    return () => {
      observer.disconnect();
      row.removeEventListener("scroll", update);
    };
  }, [selectedCategoryId, todaySelected, data]);

  // Horizontal Scroll
  const move = (direction: number) => {
    const row = rail.current;

    if (!row) return;

    row.scrollBy({
      left: direction * row.clientWidth * 0.8,
      behavior: "smooth",
    });
  };

  return (
    <nav
      aria-label="Food categories"
      className="
        sticky
        top-[111px]
        z-40
        hidden
        w-full
        border-b
        border-[#dce8e0]
        bg-white
        shadow-[0_3px_12px_rgba(3,31,20,0.05)]
        lg:block
      "
    >
      <div className="mx-auto flex h-11 max-w-[1220px] items-center gap-3 px-4">
        {/* ================= TODAY'S AVAILABLE ================= */}

        <Link
          href="/foods?availability=today"
          aria-current={todaySelected ? "page" : undefined}
          className={`${pill} bg-[#edf7f1] text-[#075b3d] hover:bg-[#daefe2]`}
        >
          <Utensils size={16} aria-hidden="true" />
          Today&apos;s Available
        </Link>

        {/* ================= DYNAMIC CATEGORIES ================= */}

        <div ref={space} className="flex min-w-0 flex-1 items-center">
          {/* Previous Arrow */}
          {arrows !== "none" && (
            <button
              type="button"
              aria-label="Previous categories"
              disabled={arrows === "right"}
              onClick={() => move(-1)}
              className={arrow}
            >
              <ChevronLeft size={18} strokeWidth={2} />
            </button>
          )}

          {/* Scrollable Categories */}
          <div
            ref={rail}
            className="
              relative
              min-w-0
              flex-1
              overflow-x-auto
              motion-safe:scroll-smooth
              [scrollbar-width:none]
              [&::-webkit-scrollbar]:hidden
            "
          >
            <div ref={list} className="flex w-max items-center gap-1 p-1">
              {menu.map((item) => {
                const selected = selectedCategoryId === item.id;

                return (
                  <Link
                    key={item.id}
                    href={categoryUrl(item.id)}
                    aria-current={selected ? "page" : undefined}
                    className={`${pill} text-[#294236] hover:bg-[#edf7f1] hover:text-[#075b3d]`}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Next Arrow */}
          {arrows !== "none" && (
            <button
              type="button"
              aria-label="Next categories"
              disabled={arrows === "left"}
              onClick={() => move(1)}
              className={arrow}
            >
              <ChevronRight size={18} strokeWidth={2} />
            </button>
          )}
        </div>

        {/* ================= KITCHEN STORE ================= */}

        {store && (
          <div className="shrink-0 border-l border-[#dce8e0] pl-4">
            <Link
              href={categoryUrl(store.id)}
              aria-current={storeSelected ? "page" : undefined}
              className={`${pill} ${
                storeSelected
                  ? active
                  : "text-[#294236] hover:bg-[#edf7f1] hover:text-[#075b3d]"
              }`}

              // className={`${pill} text-[#294236] hover:bg-[#edf7f1] hover:text-[#075b3d]`}
            >
              {store.name}
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
