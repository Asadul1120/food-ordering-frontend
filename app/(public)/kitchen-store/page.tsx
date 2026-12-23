"use client";

import { useState } from "react";
import Image from "next/image";

import {
  ShoppingBasket,
  Package,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
} from "lucide-react";

import FoodCard from "@/components/foods/food-card";
import FoodCategoryNav from "@/components/share/FoodCategoryNav";

import { useCategories } from "@/hooks/category.hook";
import { useProducts } from "@/hooks/product.hook";

import type { Category } from "@/types/category.type";

// Common button style
const button =
  "inline-flex items-center justify-center gap-2 rounded-full border border-[#d5ddd8] bg-white px-4 py-2 text-sm font-medium transition hover:border-[#08613f] hover:text-[#08613f] disabled:cursor-not-allowed disabled:opacity-40";

// Category Navigation Card
function StoreCategoryCard({ category }: { category: Category }) {
  return (
    <a
      href={`#category-${category.id}`}
      className="group flex w-[82px] shrink-0 flex-col items-center gap-2 rounded-2xl p-1.5 text-center sm:w-[96px]"
      onClick={(event) => {
        event.preventDefault();

        document.getElementById(`category-${category.id}`)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }}
    >
      {/* Category Image */}
      <div className="relative flex h-[64px] w-[64px] items-center justify-center overflow-hidden rounded-full border border-[#e2e8df] bg-[#f4f7f1] shadow-sm transition duration-300 group-hover:border-[#08613f] group-hover:shadow-md sm:h-[76px] sm:w-[76px]">
        {category.imageUrl ? (
          <Image
            src={category.imageUrl}
            alt={category.name}
            fill
            sizes="76px"
            className="object-cover transition-transform duration-300 group-hover:scale-110"
          />
        ) : (
          <ShoppingBasket
            size={27}
            className="text-[#08613f]"
            aria-hidden="true"
          />
        )}
      </div>

      {/* Category Name */}
      <span className="line-clamp-2 text-[11px] font-semibold leading-4 text-[#294236] transition group-hover:text-[#08613f] sm:text-xs">
        {category.name}
      </span>
    </a>
  );
}

// Category Products
function StoreCategory({ category }: { category: Category }) {
  const [page, setPage] = useState(1);

  // Get products from selected category
  const query = useProducts({
    section: "KITCHEN_STORE",

    categoryId: category.id,

    page,
    limit: 8,

    sortBy: "createdAt",
    sortOrder: "desc",
  });

  const products = query.data?.data?.products ?? [];

  const pages = query.data?.data?.pagination.totalPages ?? 0;

  return (
    <section id={`category-${category.id}`} className="mt-9 scroll-mt-44">
      {/* Category Heading */}
      <div className="mb-5 flex items-center justify-between gap-3 border-b border-[#e2e8df] pb-3">
        <div className="flex items-center gap-3">
          {/* Heading Indicator */}
          <span className="h-9 w-1 shrink-0 rounded-full bg-[#08613f]" />

          <div>
            <h2 className="text-lg font-bold text-[#052b24] sm:text-xl">
              {category.name}
            </h2>

            <p className="mt-0.5 text-xs text-[#73817b]">
              Explore our collection
            </p>
          </div>
        </div>

        <ArrowUpRight
          size={20}
          className="shrink-0 text-[#08613f]"
          aria-hidden="true"
        />
      </div>

      {/* Category Products */}
      {query.isPending ? (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 lg:gap-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="animate-pulse rounded-[18px] border border-[#edf0ec] bg-white p-3"
            >
              <div className="aspect-[4/3] rounded-xl bg-[#edf0ec]" />

              <div className="mt-4 h-4 w-3/4 rounded bg-[#edf0ec]" />

              <div className="mt-3 h-4 w-1/3 rounded bg-[#edf0ec]" />

              <div className="mt-5 h-10 rounded-full bg-[#edf0ec]" />
            </div>
          ))}
        </div>
      ) : query.isError ? (
        <div className="rounded-2xl border border-[#e2e8df] bg-white p-6 text-center">
          <p className="mb-3 text-sm text-[#73817b]">
            Could not load products.
          </p>

          <button
            type="button"
            className={button}
            onClick={() => void query.refetch()}
          >
            <RefreshCw size={15} />
            Try again
          </button>
        </div>
      ) : !products.length ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#d5ddd8] bg-white/60 px-4 py-10 text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#edf7f1]">
            <Package size={23} className="text-[#08613f]" />
          </div>

          <p className="text-sm font-semibold text-[#052b24]">
            No products available
          </p>

          <p className="mt-1 text-xs text-[#73817b]">
            New products will be available soon.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 lg:gap-4">
          {products.map((product) => (
            <FoodCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {/* Category Pagination */}
      {(pages > 1 || page > 1) && (
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            type="button"
            className={button}
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          >
            <ChevronLeft size={16} />
            Previous
          </button>

          <span className="text-xs font-semibold text-[#73817b] sm:text-sm">
            Page {page}
          </span>

          <button
            type="button"
            className={button}
            disabled={page >= pages}
            onClick={() => setPage(page + 1)}
          >
            Next
            <ChevronRight size={16} />
          </button>
        </div>
      )}
    </section>
  );
}

// Kitchen Store Page
export default function KitchenStorePage() {
  // Get Kitchen Store Categories
  const query = useCategories(true, "KITCHEN_STORE");

  const categories = query.data?.data ?? [];

  return (
    <div className="min-h-screen bg-[#faf7f0] text-[#052b24]">
      {/* Category Navigation */}
      <FoodCategoryNav />

      <div className="mx-auto max-w-[1248px] px-4 pb-28 pt-22 sm:pt-8">
        {/* Page Header */}
        <div className="relative overflow-hidden rounded-[22px] border border-[#dce8df] bg-gradient-to-r from-[#e8f2e7] to-[#f5f7ed] px-5 py-6 sm:px-8 sm:py-8">
          {/* Decorative Background */}
          <div className="pointer-events-none absolute -right-10 -top-12 h-48 w-48 rounded-full bg-[#08613f]/5" />

          <div className="pointer-events-none absolute -bottom-20 right-16 h-40 w-40 rounded-full bg-[#08613f]/5" />

          <div className="relative flex items-center justify-between gap-4">
            <div>
              {/* Small Label */}
              <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#08613f] sm:text-xs">
                <ShoppingBasket size={13} />
                Your everyday essentials
              </div>

              {/* Page Title */}
              <h1 className="text-2xl font-bold tracking-tight text-[#052b24] sm:text-4xl">
                Kitchen Store
              </h1>

              {/* Page Description */}
              <p className="mt-2 max-w-md text-xs leading-relaxed text-[#73817b] sm:text-sm">
                Discover quality ingredients for your everyday kitchen.
              </p>
            </div>

            {/* Header Icon */}
            <div className="hidden h-24 w-24 shrink-0 items-center justify-center rounded-full border border-white bg-white/60 sm:flex">
              <ShoppingBasket
                size={44}
                strokeWidth={1.4}
                className="text-[#08613f]"
              />
            </div>
          </div>
        </div>

        {/* Loading */}
        {query.isPending ? (
          <div className="mt-6 flex gap-3 overflow-hidden rounded-2xl border border-[#e2e8df] bg-white p-4">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="flex w-[82px] shrink-0 animate-pulse flex-col items-center gap-3"
              >
                <div className="h-16 w-16 rounded-full bg-[#edf0ec]" />

                <div className="h-3 w-14 rounded bg-[#edf0ec]" />
              </div>
            ))}
          </div>
        ) : query.isError ? (
          <div className="mt-6 rounded-2xl border border-[#e2e8df] bg-white p-8 text-center">
            <p className="mb-3 text-sm text-[#73817b]">
              Could not load categories.
            </p>

            <button
              type="button"
              className={button}
              onClick={() => void query.refetch()}
            >
              <RefreshCw size={15} />
              Try again
            </button>
          </div>
        ) : !categories.length ? (
          <div className="mt-6 flex flex-col items-center rounded-2xl border border-dashed border-[#d5ddd8] bg-white p-10 text-center">
            <ShoppingBasket size={36} className="mb-3 text-[#08613f]" />

            <h2 className="text-base font-semibold">
              No store categories available yet
            </h2>

            <p className="mt-1 text-sm text-[#73817b]">
              Please check back later.
            </p>
          </div>
        ) : (
          <>
            {/* Shop by Category */}
            <div className="mt-6 rounded-[20px] border border-[#e7ebe3] bg-white px-3 py-4 shadow-sm sm:px-5 sm:py-5">
              {/* Category Navigation Heading */}
              <div className="mb-4 flex items-center justify-between gap-2 px-1">
                <h2 className="text-base font-bold text-[#052b24] sm:text-lg">
                  Shop by Category
                </h2>

                <span className="text-[11px] text-[#73817b] sm:text-xs">
                  {categories.length} Categories
                </span>
              </div>

              {/* Category Navigation Cards */}
              <nav
                aria-label="Store categories"
                className="flex items-start gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-4"
              >
                {categories.map((category) => (
                  <StoreCategoryCard key={category.id} category={category} />
                ))}
              </nav>
            </div>

            {/* Category Wise Products */}
            {categories.map((category) => (
              <StoreCategory key={category.id} category={category} />
            ))}
          </>
        )}
      </div>
    </div>
  );
}
