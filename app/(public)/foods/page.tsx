// "use client";

// import Link from "next/link";
// import { Suspense, useState } from "react";
// import { useRouter, useSearchParams } from "next/navigation";

// import FoodCard from "@/components/foods/food-card";
// import FoodPriceForm from "@/components/form/food-price-form";
// import FoodSortSelect from "@/components/form/food-sort-select";

// import { useCategories } from "@/hooks/category.hook";
// import { useProducts } from "@/hooks/product.hook";

// import { getErrorMessage } from "@/lib/utils";

// import type { PriceFilters, ProductQuery } from "@/types/product.type";
// import FoodCategoryNav from "@/components/share/FoodCategoryNav";

// const sortOptions: {
//   value: string;
//   label: string;
//   sortBy: ProductQuery["sortBy"];
//   sortOrder: ProductQuery["sortOrder"];
// }[] = [
//   {
//     value: "newest",
//     label: "Newest",
//     sortBy: "createdAt",
//     sortOrder: "desc",
//   },
//   {
//     value: "price-asc",
//     label: "Price: Low to High",
//     sortBy: "price",
//     sortOrder: "asc",
//   },
//   {
//     value: "price-desc",
//     label: "Price: High to Low",
//     sortBy: "price",
//     sortOrder: "desc",
//   },
//   {
//     value: "name-asc",
//     label: "Name: A to Z",
//     sortBy: "name",
//     sortOrder: "asc",
//   },
// ];

// // Main Foods Content
// function FoodsPageContent() {
//   const router = useRouter();

//   // Get URL parameters
//   const searchParams = useSearchParams();

//   // Search keyword directly from URL
//   const search = (searchParams.get("q") ?? "").trim();

//   // Selected category directly from URL
//   const categoryId = searchParams.get("categoryId") ?? "";

//   // Local states
//   const [sort, setSort] = useState("newest");
//   const [page, setPage] = useState(1);
//   const [prices, setPrices] = useState<PriceFilters>({});

//   const selectedSort = sortOptions.find((option) => option.value === sort)!;

//   // Get categories
//   const categoriesQuery = useCategories();

//   const categories = categoriesQuery.data?.data ?? [];

//   // Find selected category
//   const selectedCategory = categories.find(
//     (category) => category.id === categoryId,
//   );

//   // Dynamic page heading
//   const pageTitle = search
//     ? `Search results for "${search}"`
//     : (selectedCategory?.name ?? "Our Menu");

//   // Get products from backend
//   const productsQuery = useProducts({
//     page,
//     limit: 8,

//     // Search keyword
//     search: search || undefined,

//     // Selected category
//     categoryId: categoryId || undefined,

//     // Price filters
//     ...prices,

//     // Sorting
//     sortBy: selectedSort.sortBy,
//     sortOrder: selectedSort.sortOrder,
//   });

//   const products = productsQuery.data?.data?.products ?? [];

//   const pagination = productsQuery.data?.data?.pagination;

//   const total = pagination?.totalProducts ?? 0;

//   const firstItem =
//     products.length && pagination
//       ? (pagination.currentPage - 1) * pagination.limit + 1
//       : 0;

//   const lastItem = products.length ? firstItem + products.length - 1 : 0;

//   // Change category and clear previous search
//   const selectCategory = (id: string) => {
//     // Reset pagination
//     setPage(1);

//     // Reset previous price filters
//     setPrices({});

//     // Get existing URL parameters
//     const params = new URLSearchParams(searchParams.toString());

//     // Remove old search keyword
//     params.delete("q");

//     // Update category ID
//     if (id) {
//       params.set("categoryId", id);
//     } else {
//       params.delete("categoryId");
//     }

//     // Generate new URL
//     const queryString = params.toString();

//     const newUrl = queryString ? `/foods?${queryString}` : "/foods";

//     // Navigate to the selected category
//     router.push(newUrl, { scroll: false });
//   };

//   return (
//     <div className="min-h-screen bg-[#faf7f0] text-[#052b24]">
//       {/* Category Navigation */}
//       <FoodCategoryNav />

//       {/* Page Heading */}
//       <section className="border-b border-[#dce8e0] bg-[#edf7f1]">
//         <div className="mx-auto max-w-[1248px] px-4 py-[18px]">
//           {/* Dynamic Breadcrumb */}
//           <p className="text-[13px] text-[#73817b]">
//             <Link href="/" className="hover:text-[#08613f]">
//               Home
//             </Link>

//             <span className="px-2">/</span>

//             <Link href="/foods" className="hover:text-[#08613f]">
//               Menu
//             </Link>

//             {/* Category Name in Breadcrumb */}
//             {!search && selectedCategory && (
//               <>
//                 <span className="px-2">/</span>

//                 <span>{selectedCategory.name}</span>
//               </>
//             )}
//           </p>

//           {/* Dynamic Title */}
//           <h1 className="mt-1 text-[28px] font-bold leading-9">{pageTitle}</h1>

//           {/* Product Count */}
//           <p className="mt-1 text-[14px] text-[#73817b]" aria-live="polite">
//             {productsQuery.isPending
//               ? "Loading items..."
//               : productsQuery.isError
//                 ? "Items unavailable"
//                 : `${total} ${total === 1 ? "item" : "items"}`}
//           </p>
//         </div>
//       </section>

//       {/* Main Content */}
//       <div className="mx-auto max-w-[1248px] px-4 pb-28 pt-8">
//         {/* Category Filter Buttons */}
//         <div className="flex flex-wrap gap-2">
//           {/* All Categories */}
//           <button
//             type="button"
//             onClick={() => selectCategory("")}
//             aria-pressed={!categoryId}
//             className={`min-h-[38px] rounded-full border px-4 text-[14px] transition ${
//               !categoryId
//                 ? "border-[#08613f] bg-[#08613f] font-semibold text-white"
//                 : "border-[#d5ddd8] bg-white hover:border-[#08613f]"
//             }`}
//           >
//             All
//           </button>

//           {/* Category Buttons */}
//           {categories.map((category) => (
//             <button
//               key={category.id}
//               type="button"
//               onClick={() => selectCategory(category.id)}
//               aria-pressed={categoryId === category.id}
//               className={`min-h-[38px] rounded-full border px-4 text-[14px] transition ${
//                 categoryId === category.id
//                   ? "border-[#08613f] bg-[#08613f] font-semibold text-white"
//                   : "border-[#d5ddd8] bg-white hover:border-[#08613f]"
//               }`}
//             >
//               {category.name}
//             </button>
//           ))}
//         </div>

//         {/* Category Error */}
//         {categoriesQuery.isError && (
//           <p role="alert" className="mt-3 text-sm text-red-600">
//             Categories could not be loaded.{" "}
//             <button
//               type="button"
//               onClick={() => void categoriesQuery.refetch()}
//               className="underline"
//             >
//               Try again
//             </button>
//           </p>
//         )}

//         {/* Result Count and Sorting */}
//         <div className="mb-6 mt-7 flex flex-wrap items-center justify-between gap-4">
//           <p className="text-[14px] text-[#73817b]" aria-live="polite">
//             {productsQuery.isPending
//               ? "Loading foods..."
//               : productsQuery.isError
//                 ? "Could not load foods"
//                 : `Showing ${firstItem}–${lastItem} of ${total}`}
//           </p>

//           {/* Sorting */}
//           <div className="flex items-center gap-2 text-[14px]">
//             <label htmlFor="food-sort" className="text-[#73817b]">
//               Sort by
//             </label>

//             <FoodSortSelect
//               value={sort}
//               options={sortOptions}
//               onChange={(value) => {
//                 setSort(value);
//                 setPage(1);
//               }}
//             />
//           </div>
//         </div>

//         {/* Product Layout */}
//         <div className="grid items-start gap-8 lg:grid-cols-[250px_minmax(0,1fr)]">
//           {/* Price Sidebar */}
//           <aside className="rounded-[18px] border border-[#edf0ec] bg-white p-5 shadow-[0_1px_3px_rgba(15,45,30,0.12)]">
//             <h2 className="mb-2 text-[14px] font-semibold">Price (৳)</h2>

//             <FoodPriceForm
//               key={`${categoryId}-${search}`}
//               onApply={(filters) => {
//                 setPrices(filters);
//                 setPage(1);
//               }}
//             />
//           </aside>

//           {/* Food Products */}
//           <section aria-label="Foods" aria-busy={productsQuery.isFetching}>
//             {/* Loading */}
//             {productsQuery.isPending ? (
//               <div className="grid grid-cols-2 gap-5 md:grid-cols-3 xl:grid-cols-4">
//                 {Array.from({ length: 8 }, (_, index) => (
//                   <div
//                     key={index}
//                     className="h-[330px] animate-pulse rounded-[18px] bg-white p-3"
//                   >
//                     <div className="aspect-[4/3] rounded-[13px] bg-[#e9eee9]" />

//                     <div className="mt-4 h-4 rounded bg-[#e9eee9]" />

//                     <div className="mt-2 h-4 w-1/2 rounded bg-[#e9eee9]" />
//                   </div>
//                 ))}
//               </div>
//             ) : productsQuery.isError ? (
//               /* Error */
//               <div
//                 role="alert"
//                 className="rounded-[18px] bg-white p-8 text-center"
//               >
//                 <p>{getErrorMessage(productsQuery.error)}</p>

//                 <button
//                   type="button"
//                   onClick={() => void productsQuery.refetch()}
//                   className="mt-4 rounded-full bg-[#08613f] px-5 py-2 text-sm text-white"
//                 >
//                   Try again
//                 </button>
//               </div>
//             ) : products.length === 0 ? (
//               /* No Products */
//               <div className="rounded-[18px] bg-white p-8 text-center">
//                 <h2 className="text-lg font-semibold">
//                   {search ? "No foods found!" : "No products available"}
//                 </h2>

//                 <p className="mt-2 text-sm text-[#73817b]">
//                   {search
//                     ? `We couldn't find any food matching "${search}".`
//                     : "No foods found in this category."}
//                 </p>
//               </div>
//             ) : (
//               /* Product Grid */
//               <div className="grid grid-cols-2 gap-5 md:grid-cols-3 xl:grid-cols-4">
//                 {products.map((product) => (
//                   <FoodCard key={product.id} product={product} />
//                 ))}
//               </div>
//             )}

//             {/* Pagination */}
//             {pagination &&
//               pagination.totalPages > 1 &&
//               !productsQuery.isError && (
//                 <div className="mt-8 flex items-center justify-center gap-4 text-sm">
//                   <button
//                     type="button"
//                     disabled={page <= 1}
//                     onClick={() => setPage((previous) => previous - 1)}
//                     className="rounded-full border border-[#d5ddd8] bg-white px-4 py-2 disabled:opacity-40"
//                   >
//                     Previous
//                   </button>

//                   <span>
//                     Page {page} of {pagination.totalPages}
//                   </span>

//                   <button
//                     type="button"
//                     disabled={page >= pagination.totalPages}
//                     onClick={() => setPage((previous) => previous + 1)}
//                     className="rounded-full border border-[#d5ddd8] bg-white px-4 py-2 disabled:opacity-40"
//                   >
//                     Next
//                   </button>
//                 </div>
//               )}
//           </section>
//         </div>
//       </div>
//     </div>
//   );
// }

// // Main Page with Suspense
// export default function FoodsPage() {
//   return (
//     <Suspense
//       fallback={
//         <div className="min-h-[500px] bg-[#faf7f0] p-10 text-center">
//           Loading menu...
//         </div>
//       }
//     >
//       <FoodsPageContent />
//     </Suspense>
//   );
// }




"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import FoodCard from "@/components/foods/food-card";
import FoodPriceForm from "@/components/form/food-price-form";
import FoodSortSelect from "@/components/form/food-sort-select";
import FoodCategoryNav from "@/components/share/FoodCategoryNav";

import { useCategories } from "@/hooks/category.hook";
import { useProducts } from "@/hooks/product.hook";

import { getErrorMessage } from "@/lib/utils";

import type { PriceFilters, ProductQuery } from "@/types/product.type";

// Sorting options
const sortOptions: {
  value: string;
  label: string;
  sortBy: ProductQuery["sortBy"];
  sortOrder: ProductQuery["sortOrder"];
}[] = [
  {
    value: "newest",
    label: "Newest",
    sortBy: "createdAt",
    sortOrder: "desc",
  },
  {
    value: "price-asc",
    label: "Price: Low to High",
    sortBy: "price",
    sortOrder: "asc",
  },
  {
    value: "price-desc",
    label: "Price: High to Low",
    sortBy: "price",
    sortOrder: "desc",
  },
  {
    value: "name-asc",
    label: "Name: A to Z",
    sortBy: "name",
    sortOrder: "asc",
  },
];

// Main Foods Content
function FoodsPageContent() {
  const router = useRouter();

  // Get URL parameters
  const searchParams = useSearchParams();

  const queryString = searchParams.toString();

  // Search keyword
  const search = (searchParams.get("q") ?? "").trim();

  // Selected category
  const categoryId = searchParams.get("categoryId") ?? "";

  // Today's Available filter
  const isTodaysAvailable =
    searchParams.get("availability") === "today";

  // Local states
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const [prices, setPrices] = useState<PriceFilters>({});

  const selectedSort = sortOptions.find(
    (option) => option.value === sort,
  )!;

  // Reset pagination and price filters when URL filters change
  useEffect(() => {
    setPage(1);
    setPrices({});
  }, [queryString]);

  // Get categories
  const categoriesQuery = useCategories();

  const categories = categoriesQuery.data?.data ?? [];

  // Find selected category
  const selectedCategory = categories.find(
    (category) => category.id === categoryId,
  );

  // Dynamic page heading
  const pageTitle = search
  ? `Search results for "${search}"`
  : selectedCategory?.name ??
    (isTodaysAvailable ? "Today's Available" : "Our Menu");

  // Get products from backend
  const productsQuery = useProducts({
    page,
    limit: 8,

    // Search keyword
    search: search || undefined,

    // Category filter
    categoryId: categoryId || undefined,

    // Today's Available filter
    isTodaysAvailable: isTodaysAvailable ? true : undefined,

    // Price filters
    ...prices,

    // Sorting
    sortBy: selectedSort.sortBy,
    sortOrder: selectedSort.sortOrder,
  });

  // Product data
  const products = productsQuery.data?.data?.products ?? [];

  // Pagination data
  const pagination = productsQuery.data?.data?.pagination;

  const total = pagination?.totalProducts ?? 0;

  const firstItem =
    products.length && pagination
      ? (pagination.currentPage - 1) * pagination.limit + 1
      : 0;

  const lastItem = products.length
    ? firstItem + products.length - 1
    : 0;

  // Change category and keep Today's Available filter
  const selectCategory = (id: string) => {
    setPage(1);
    setPrices({});

    const params = new URLSearchParams(searchParams.toString());

    // Remove previous search
    params.delete("q");

    // Update category
    if (id) {
      params.set("categoryId", id);
    } else {
      params.delete("categoryId");
    }

    // Keep availability=today if already selected
    const query = params.toString();

    router.push(
      query ? `/foods?${query}` : "/foods",
      { scroll: false },
    );
  };

  return (
    <div className="min-h-screen bg-[#faf7f0] text-[#052b24]">

      {/* Category Navigation */}
      <FoodCategoryNav selectedCategoryId={categoryId} />

      {/* Page Heading */}
      <section className="border-b border-[#dce8e0] bg-[#edf7f1] pt-[60px] md:pt-0">
        <div className="mx-auto max-w-[1248px] px-4 py-[18px]">

          {/* Breadcrumb */}
          <p className="text-[13px] text-[#73817b]">
            <Link href="/" className="hover:text-[#08613f]">
              Home
            </Link>

            <span className="px-2">/</span>

            <Link href="/foods" className="hover:text-[#08613f]">
              Menu
            </Link>

            {isTodaysAvailable && (
              <>
                <span className="px-2">/</span>

                <span>Today's Available</span>
              </>
            )}

            {!search && selectedCategory && (
              <>
                <span className="px-2">/</span>

                <span>{selectedCategory.name}</span>
              </>
            )}
          </p>

          {/* Dynamic Title */}
          <h1 className="mt-1 text-[28px] font-bold leading-9">
            {pageTitle}
          </h1>

          {/* Product Count */}
          <p
            className="mt-1 text-[14px] text-[#73817b]"
            aria-live="polite"
          >
            {productsQuery.isPending
              ? "Loading items..."
              : productsQuery.isError
                ? "Items unavailable"
                : `${total} ${total === 1 ? "item" : "items"}`}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto max-w-[1248px] px-4 pb-28 pt-8">

        {/* Category Filter Buttons */}
        <div className="flex flex-wrap gap-2">

          {/* All Categories */}
          <button
            type="button"
            onClick={() => selectCategory("")}
            aria-pressed={!categoryId}
            className={`min-h-[38px] rounded-full border px-4 text-[14px] transition ${
              !categoryId
                ? "border-[#08613f] bg-[#08613f] font-semibold text-white"
                : "border-[#d5ddd8] bg-white hover:border-[#08613f]"
            }`}
          >
            All
          </button>

          {/* Category Buttons */}
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => selectCategory(category.id)}
              aria-pressed={categoryId === category.id}
              className={`min-h-[38px] rounded-full border px-4 text-[14px] transition ${
                categoryId === category.id
                  ? "border-[#08613f] bg-[#08613f] font-semibold text-white"
                  : "border-[#d5ddd8] bg-white hover:border-[#08613f]"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Category Error */}
        {categoriesQuery.isError && (
          <p role="alert" className="mt-3 text-sm text-red-600">
            Categories could not be loaded.{" "}
            <button
              type="button"
              onClick={() => void categoriesQuery.refetch()}
              className="underline"
            >
              Try again
            </button>
          </p>
        )}

        {/* Result Count and Sorting */}
        <div className="mb-6 mt-7 flex flex-wrap items-center justify-between gap-4">

          <p
            className="text-[14px] text-[#73817b]"
            aria-live="polite"
          >
            {productsQuery.isPending
              ? "Loading foods..."
              : productsQuery.isError
                ? "Could not load foods"
                : `Showing ${firstItem}–${lastItem} of ${total}`}
          </p>

          {/* Sorting */}
          <div className="flex items-center gap-2 text-[14px]">
            <label htmlFor="food-sort" className="text-[#73817b]">
              Sort by
            </label>

            <FoodSortSelect
              value={sort}
              options={sortOptions}
              onChange={(value) => {
                setSort(value);
                setPage(1);
              }}
            />
          </div>
        </div>

        {/* Product Layout */}
        <div className="grid items-start gap-8 lg:grid-cols-[250px_minmax(0,1fr)]">

          {/* Price Sidebar */}
          <aside className="rounded-[18px] border border-[#edf0ec] bg-white p-5 shadow-[0_1px_3px_rgba(15,45,30,0.12)]">

            <h2 className="mb-2 text-[14px] font-semibold">
              Price (৳)
            </h2>

            <FoodPriceForm
              key={`${categoryId}-${search}-${isTodaysAvailable}`}
              onApply={(filters) => {
                setPrices(filters);
                setPage(1);
              }}
            />
          </aside>

          {/* Food Products */}
          <section
            aria-label="Foods"
            aria-busy={productsQuery.isFetching}
          >

            {/* Loading */}
            {productsQuery.isPending ? (
              <div className="grid grid-cols-2 gap-5 md:grid-cols-3 xl:grid-cols-4">

                {Array.from({ length: 8 }, (_, index) => (
                  <div
                    key={index}
                    className="h-[330px] animate-pulse rounded-[18px] bg-white p-3"
                  >
                    <div className="aspect-[4/3] rounded-[13px] bg-[#e9eee9]" />

                    <div className="mt-4 h-4 rounded bg-[#e9eee9]" />

                    <div className="mt-2 h-4 w-1/2 rounded bg-[#e9eee9]" />
                  </div>
                ))}

              </div>
            ) : productsQuery.isError ? (

              /* Error */
              <div
                role="alert"
                className="rounded-[18px] bg-white p-8 text-center"
              >
                <p>
                  {getErrorMessage(productsQuery.error)}
                </p>

                <button
                  type="button"
                  onClick={() => void productsQuery.refetch()}
                  className="mt-4 rounded-full bg-[#08613f] px-5 py-2 text-sm text-white"
                >
                  Try again
                </button>
              </div>

            ) : products.length === 0 ? (

              /* No Products */
              <div className="rounded-[18px] bg-white p-8 text-center">

                <h2 className="text-lg font-semibold">
                  {isTodaysAvailable
                    ? "No foods available today!"
                    : search
                      ? "No foods found!"
                      : "No products available"}
                </h2>

                <p className="mt-2 text-sm text-[#73817b]">
                  {isTodaysAvailable
                    ? "There are no products in today's available menu right now."
                    : search
                      ? `We couldn't find any food matching "${search}".`
                      : "No foods found in this category."}
                </p>

                {isTodaysAvailable && (
                  <Link
                    href="/foods"
                    className="mt-4 inline-block rounded-full bg-[#08613f] px-5 py-2 text-sm font-semibold text-white hover:bg-[#064d34]"
                  >
                    View Full Menu
                  </Link>
                )}
              </div>

            ) : (

              /* Product Grid */
              <div className="grid grid-cols-2 gap-5 md:grid-cols-3 xl:grid-cols-4">

                {products.map((product) => (
                  <FoodCard
                    key={product.id}
                    product={product}
                  />
                ))}

              </div>
            )}

            {/* Pagination */}
            {pagination &&
              pagination.totalPages > 1 &&
              !productsQuery.isError && (

                <div className="mt-8 flex items-center justify-center gap-4 text-sm">

                  <button
                    type="button"
                    disabled={page <= 1}
                    onClick={() => setPage((previous) => previous - 1)}
                    className="rounded-full border border-[#d5ddd8] bg-white px-4 py-2 disabled:opacity-40"
                  >
                    Previous
                  </button>

                  <span>
                    Page {page} of {pagination.totalPages}
                  </span>

                  <button
                    type="button"
                    disabled={page >= pagination.totalPages}
                    onClick={() => setPage((previous) => previous + 1)}
                    className="rounded-full border border-[#d5ddd8] bg-white px-4 py-2 disabled:opacity-40"
                  >
                    Next
                  </button>

                </div>
              )}

          </section>
        </div>
      </div>
    </div>
  );
}

// Main Page with Suspense
export default function FoodsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[500px] bg-[#faf7f0] p-10 text-center">
          Loading menu...
        </div>
      }
    >
      <FoodsPageContent />
    </Suspense>
  );
}
