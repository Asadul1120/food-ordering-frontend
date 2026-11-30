
"use client";

import { useState } from "react";
import Image from "next/image";

import { RefreshCw } from "lucide-react";
import { toast } from "sonner";

import AdminProductFilterForm from "@/components/form/admin-product-filter-form";

import {
  useAdminProducts,
  useAdminProductActions,
} from "@/hooks/admin-product.hook";

import { formatAdminMoney } from "@/lib/admin";
import { getErrorMessage } from "@/lib/utils";

import type { Product } from "@/types/product.type";
import type { AdminProductQuery } from "@/types/admin-product.type";

const defaultFilters: AdminProductQuery = {
  page: 1,
  limit: 10,
  sortBy: "createdAt",
  sortOrder: "desc",
};

export default function StaffProductsManagement() {
  const [filters, setFilters] =
    useState<AdminProductQuery>(defaultFilters);

  const [busyId, setBusyId] = useState<string | null>(null);

  const productsQuery = useAdminProducts(filters);

  const { changeAvailability } = useAdminProductActions();

  const products = productsQuery.data?.products ?? [];
  const pagination = productsQuery.data?.pagination;

  // Change product availability
  const handleAvailability = async (product: Product) => {
    setBusyId(product.id);

    try {
      const response = await changeAvailability.mutateAsync({
        id: product.id,
        isAvailable: !product.isAvailable,
      });

      toast.success(response.message);
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setBusyId(null);
    }
  };

  // Previous page
  const handlePreviousPage = () => {
    setFilters((current) => ({
      ...current,
      page: Math.max(1, current.page - 1),
    }));
  };

  // Next page
  const handleNextPage = () => {
    if (!pagination) return;

    setFilters((current) => ({
      ...current,
      page: Math.min(
        pagination.totalPages,
        current.page + 1,
      ),
    }));
  };

  return (
    <section className="overflow-hidden rounded-[22px] border border-[#e9eee9] bg-white shadow-sm">
      {/* Header */}
      <div className="border-b border-[#edf0ec] p-5 sm:p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold">
              Food availability
            </h2>

            <p className="mt-1 text-xs text-[#73817b]">
              Manage available and unavailable food items.
            </p>
          </div>

          <button
            type="button"
            onClick={() => void productsQuery.refetch()}
            disabled={productsQuery.isFetching}
            className="flex items-center gap-2 rounded-full border border-[#d5ddd8] px-4 py-2 text-sm disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={
                productsQuery.isFetching ? "animate-spin" : ""
              }
            />

            Refresh
          </button>
        </div>

        {/* Existing Filter Form */}
        <AdminProductFilterForm
          onApply={({ search, categoryId }) => {
            setFilters({
              ...defaultFilters,
              search: search || undefined,
              categoryId: categoryId || undefined,
            });
          }}
        />
      </div>

      {/* Loading */}
      {productsQuery.isPending ? (
        <p className="p-10 text-center text-sm text-[#73817b]">
          Loading products...
        </p>
      ) : productsQuery.isError ? (
        /* Error */
        <div role="alert" className="p-10 text-center text-sm">
          <p className="text-red-600">
            {getErrorMessage(productsQuery.error)}
          </p>

          <button
            type="button"
            onClick={() => void productsQuery.refetch()}
            className="mt-3 text-[#08613f] underline"
          >
            Try again
          </button>
        </div>
      ) : products.length === 0 ? (
        /* Empty State */
        <p className="p-10 text-center text-sm text-[#73817b]">
          No products found.
        </p>
      ) : (
        /* Product Table */
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead className="bg-[#f8faf7] text-xs text-[#73817b]">
              <tr>
                {[
                  "Food",
                  "Category",
                  "Price",
                  "Status",
                  "Actions",
                ].map((title) => (
                  <th
                    key={title}
                    scope="col"
                    className="px-5 py-4 font-medium"
                  >
                    {title}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-[#edf0ec]">
              {products.map((product) => (
                <tr
                  key={product.id}
                  className="hover:bg-[#fafcf9]"
                >
                  {/* Product Image and Name */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-[#edf7f1]">
                        <Image
                          src={product.imageUrl}
                          alt={product.name}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      </div>

                      <div>
                        <p className="font-semibold">
                          {product.name}
                        </p>

                        <p className="mt-1 text-xs text-[#73817b]">
                          {product.preparationTime
                            ? `${product.preparationTime} min`
                            : "—"}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Category */}
                  <td className="px-5 py-4">
                    {product.category.name}
                  </td>

                  {/* Price */}
                  <td className="px-5 py-4 font-semibold">
                    {formatAdminMoney(product.price)}
                  </td>

                  {/* Availability Status */}
                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        product.isAvailable
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-red-50 text-red-600"
                      }`}
                    >
                      {product.isAvailable
                        ? "Available"
                        : "Unavailable"}
                    </span>
                  </td>

                  {/* Change Availability */}
                  <td className="px-5 py-4">
                    <button
                      type="button"
                      onClick={() => handleAvailability(product)}
                      disabled={changeAvailability.isPending}
                      className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold disabled:opacity-50 ${
                        product.isAvailable
                          ? "bg-red-50 text-red-600"
                          : "bg-[#08613f] text-white"
                      }`}
                    >
                      {busyId === product.id
                        ? "Updating..."
                        : product.isAvailable
                          ? "Make unavailable"
                          : "Make available"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      {pagination && !productsQuery.isError && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#edf0ec] p-5 text-sm">
          <p className="text-xs text-[#73817b]">
            Page {pagination.currentPage} of{" "}
            {Math.max(1, pagination.totalPages)}
            {" · "}
            {pagination.totalProducts} products
          </p>

          <div className="flex gap-2">
            <button
              type="button"
              disabled={
                filters.page <= 1 ||
                productsQuery.isFetching
              }
              onClick={handlePreviousPage}
              className="rounded-full border border-[#d5ddd8] px-4 py-2 disabled:opacity-40"
            >
              Previous
            </button>

            <button
              type="button"
              disabled={
                filters.page >= pagination.totalPages ||
                productsQuery.isFetching
              }
              onClick={handleNextPage}
              className="rounded-full border border-[#d5ddd8] px-4 py-2 disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
