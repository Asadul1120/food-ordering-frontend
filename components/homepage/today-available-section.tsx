"use client";

import Image from "next/image";
import Link from "next/link";

import { useTodaysAvailableProducts } from "@/hooks/product.hook";
import { getErrorMessage } from "@/lib/utils";

export default function TodayAvailableSection() {
  const query = useTodaysAvailableProducts();

  const products = query.data?.data ?? [];

  return (
    <section id="todays-available" className="bg-white px-5 py-14">
      <div className="mx-auto max-w-[1155px]">
        {/* Section Heading */}
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold text-[#063b29]">
            Today's Available
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Discover our available dishes for today
          </p>
        </div>

        {/* Loading */}
        {query.isPending && (
          <p className="py-10 text-center text-sm text-gray-500">
            Loading today's available foods...
          </p>
        )}

        {/* Error */}
        {query.isError && (
          <div className="py-10 text-center">
            <p className="text-sm font-semibold text-red-600">
              Could not load today's available foods.
            </p>

            <p className="mt-2 text-xs text-gray-500">
              {getErrorMessage(query.error)}
            </p>

            <button
              type="button"
              onClick={() => void query.refetch()}
              disabled={query.isFetching}
              className="mt-3 text-sm font-semibold text-[#08613f] underline disabled:opacity-50"
            >
              {query.isFetching ? "Loading..." : "Try Again"}
            </button>
          </div>
        )}

        {/* Products */}
        {!query.isPending && !query.isError && products.length > 0 && (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {products.map((product) => (
              <div
                key={product.id}
                className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                {/* Product Image */}
                <Link href={`/foods/${product.id}`}>
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#f5f5f0]">
                    <Image
                      src={product.imageUrl}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 50vw, 280px"
                      className="object-cover transition duration-500 hover:scale-105"
                    />
                  </div>
                </Link>

                {/* Product Information */}
                <div className="p-3">
                  <Link href={`/foods/${product.id}`}>
                    <h3 className="line-clamp-2 min-h-10 text-sm font-semibold text-gray-800 hover:text-[#08613f]">
                      {product.name}
                    </h3>
                  </Link>

                  <p className="mt-2 text-sm font-bold text-[#08613f]">
                    ৳
                    {Number(product.price).toLocaleString("en-BD", {
                      maximumFractionDigits: 2,
                    })}
                  </p>

                  <Link
                    href={`/foods/${product.id}`}
                    className="mt-3 block rounded-full bg-[#08613f] py-2 text-center text-xs font-semibold text-white transition hover:bg-[#064d34]"
                  >
                    View Product
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty */}
        {!query.isPending && !query.isError && products.length === 0 && (
          <p className="py-10 text-center text-sm text-gray-500">
            No foods available for today.
          </p>
        )}
      </div>
    </section>
  );
}
