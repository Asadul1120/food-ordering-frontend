
"use client";

import { useState } from "react";
import Link from "next/link";

import { useSearchParams } from "next/navigation";

import { useGetMe } from "@/hooks/auth.hook";

import {
  useMyOrderById,
  useMyOrders,
} from "@/hooks/customer.hook";

import { getErrorMessage } from "@/lib/utils";
import { formatAdminMoney } from "@/lib/admin";

import {
  customerStatusLabels,
  formatCustomerDate,
} from "@/lib/customer";

import type { OrderStatus } from "@/types/admin.type";

import CustomerOrderCard from "./customer-order-card";
import CustomerOrderActions from "./customer-order-actions";

const orderStatuses: OrderStatus[] = [
  "PENDING",
  "CONFIRMED",
  "PREPARING",
  "READY",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
  "CANCELLED",
];

export default function CustomerOrders() {
  const user = useGetMe().data?.data;

  const userId =
    user?.role === "CUSTOMER" ? user.id : "";

  const searchParams = useSearchParams();

  const orderId = searchParams.get("order") ?? "";

  const [page, setPage] = useState(1);

  const [orderStatus, setOrderStatus] = useState<
    OrderStatus | ""
  >("");

  // Get my orders
  const ordersQuery = useMyOrders(userId, {
    page,
    limit: 10,

    ...(orderStatus && {
      orderStatus,
    }),
  });

  // Get selected order details
  const detailQuery = useMyOrderById(
    userId,
    orderId,
  );

  const orders = ordersQuery.data?.data?.orders ?? [];

  const pagination = ordersQuery.data?.data?.pagination;

  const order = detailQuery.data?.data;

  const latestPayment = order?.payments[0];

  // Change order status filter
  const handleFilter = (
    status: OrderStatus | "",
  ) => {
    setOrderStatus(status);
    setPage(1);
  };

  return (
    <div className="space-y-5">
      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-bold">
          My Orders
        </h1>

        <p className="mt-1 text-sm text-[#66716d]">
          View and manage your previous orders.
        </p>
      </div>

      {/* Selected Order Details */}
      {orderId && (
        <section className="space-y-4 rounded-[17px] border border-[#edf0ec] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-bold">
              Order details
            </h2>

            <Link
              href="/customer/orders"
              className="text-sm font-medium text-[#08613f] underline"
            >
              Close
            </Link>
          </div>

          {/* Loading */}
          {detailQuery.isPending && (
            <p className="text-sm text-[#66716d]">
              Loading order...
            </p>
          )}

          {/* Error */}
          {detailQuery.isError && (
            <p role="alert" className="text-sm text-red-600">
              {getErrorMessage(detailQuery.error)}

              <button
                type="button"
                onClick={() => void detailQuery.refetch()}
                className="ml-2 underline"
              >
                Retry
              </button>
            </p>
          )}

          {!detailQuery.isError && order && (
            <>
              {/* Order Information */}
              <div className="rounded-xl bg-[#f5f8f6] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-bold">
                    {order.orderNumber}
                  </p>

                  <span className="rounded-full bg-[#eaf5ee] px-3 py-1 text-xs font-semibold text-[#08613f]">
                    {
                      customerStatusLabels[
                        order.orderStatus
                      ]
                    }
                  </span>
                </div>

                <p className="mt-2 text-sm text-[#66716d]">
                  {formatCustomerDate(order.createdAt)}
                </p>
              </div>

              {/* Delivery Information */}
              <div className="space-y-1 text-sm">
                <h3 className="font-bold">
                  Delivery Information
                </h3>

                <p>{order.customerName}</p>

                <p>{order.customerPhone}</p>

                <p className="text-[#66716d]">
                  {order.deliveryAddress}
                </p>
              </div>

              {/* Order Items */}
              <div>
                <h3 className="mb-2 font-bold">
                  Order Items
                </h3>

                <div className="divide-y divide-[#edf0ec]">
                  {order.orderItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex justify-between gap-3 py-3 text-sm"
                    >
                      <div>
                        <p className="font-medium">
                          {item.quantity} × {item.productName}
                        </p>

                        <p className="mt-1 text-xs text-[#66716d]">
                          {formatAdminMoney(
                            item.productPrice,
                          )}
                          {" / item"}
                        </p>
                      </div>

                      <span className="font-medium">
                        {formatAdminMoney(item.subtotal)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3 rounded-xl bg-[#f8faf7] p-4 text-sm">
                <div className="flex justify-between">
                  <span>Subtotal</span>

                  <span>
                    {formatAdminMoney(order.subtotal)}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Delivery charge</span>

                  <span>
                    {formatAdminMoney(
                      order.deliveryCharge,
                    )}
                  </span>
                </div>

                <div className="flex justify-between text-[#08613f]">
                  <span>Discount</span>

                  <span>
                    -{formatAdminMoney(
                      order.discountAmount,
                    )}
                  </span>
                </div>

                <div className="flex justify-between border-t border-[#dce8e0] pt-3 text-base font-bold">
                  <span>Total</span>

                  <span>
                    {formatAdminMoney(order.totalAmount)}
                  </span>
                </div>
              </div>

              {/* Payment Information */}
              {latestPayment && (
                <div className="space-y-2 text-sm">
                  <h3 className="font-bold">
                    Payment Information
                  </h3>

                  <div className="flex justify-between">
                    <span className="text-[#66716d]">
                      Payment method
                    </span>

                    <span className="font-medium">
                      {latestPayment.paymentMethod === "BKASH"
                        ? "bKash"
                        : latestPayment.paymentMethod.replaceAll(
                            "_",
                            " ",
                          )}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[#66716d]">
                      Latest payment status
                    </span>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        latestPayment.paymentStatus === "PAID"
                          ? "bg-green-50 text-green-700"
                          : latestPayment.paymentStatus === "FAILED"
                            ? "bg-red-50 text-red-600"
                            : latestPayment.paymentStatus === "REFUNDED"
                              ? "bg-gray-100 text-gray-700"
                              : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {latestPayment.paymentStatus}
                    </span>
                  </div>
                </div>
              )}

              {/* Order Actions */}
              <CustomerOrderActions order={order} />
            </>
          )}
        </section>
      )}

      {/* Order Status Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[17px] border border-[#edf0ec] bg-white p-4">
        <p className="text-sm font-semibold">
          {pagination?.totalOrders ?? "—"} Orders
        </p>

        <select
          aria-label="Filter by order status"
          value={orderStatus}
          onChange={(event) =>
            handleFilter(
              event.target.value as OrderStatus | "",
            )
          }
          className="rounded-xl border border-[#d5ddd8] bg-white px-4 py-2 text-sm outline-none focus:border-[#08613f]"
        >
          <option value="">
            All orders
          </option>

          {orderStatuses.map((status) => (
            <option key={status} value={status}>
              {customerStatusLabels[status]}
            </option>
          ))}
        </select>
      </div>

      {/* Order List Loading */}
      {ordersQuery.isPending && (
        <p className="text-sm text-[#66716d]">
          Loading your orders...
        </p>
      )}

      {/* Order List Error */}
      {ordersQuery.isError && (
        <p role="alert" className="text-sm text-red-600">
          {getErrorMessage(ordersQuery.error)}

          <button
            type="button"
            onClick={() => void ordersQuery.refetch()}
            className="ml-2 underline"
          >
            Retry
          </button>
        </p>
      )}

      {/* Orders */}
      {!ordersQuery.isError &&
        orders.map((item) => (
          <CustomerOrderCard
            key={item.id}
            order={item}
          />
        ))}

      {/* Empty State */}
      {ordersQuery.isSuccess &&
        orders.length === 0 && (
          <div className="rounded-[17px] border border-[#edf0ec] bg-white p-8 text-center">
            <p className="font-semibold">
              No orders found.
            </p>

            {!orderStatus && (
              <Link
                href="/foods"
                className="mt-4 inline-block rounded-full bg-[#08613f] px-5 py-3 text-sm font-medium text-white"
              >
                Browse the menu
              </Link>
            )}
          </div>
        )}

      {/* Pagination */}
      {pagination &&
        pagination.totalPages > 1 &&
        !ordersQuery.isError && (
          <div className="flex items-center justify-between gap-3 text-sm">
            <button
              type="button"
              disabled={
                page === 1 ||
                ordersQuery.isFetching
              }
              onClick={() => setPage(page - 1)}
              className="rounded-full border bg-white px-4 py-2 disabled:opacity-40"
            >
              Previous
            </button>

            <span>
              Page {page} of {pagination.totalPages}
            </span>

            <button
              type="button"
              disabled={
                page >= pagination.totalPages ||
                ordersQuery.isFetching
              }
              onClick={() => setPage(page + 1)}
              className="rounded-full border bg-white px-4 py-2 disabled:opacity-40"
            >
              Next
            </button>
          </div>
        )}
    </div>
  );
}
