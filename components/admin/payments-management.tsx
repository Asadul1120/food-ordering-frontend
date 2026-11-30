
"use client";

import { useState } from "react";

import {
  Wallet,
  CheckCircle2,
  Clock3,
  XCircle,
  RefreshCw,
  Eye,
} from "lucide-react";

import { toast } from "sonner";

import AdminPaymentFilterForm from "@/components/form/admin-payment-filter-form";

import {
  useAdminPayments,
  useAdminPaymentSummary,
  useAdminPaymentActions,
} from "@/hooks/admin-payment.hook";

import {
  formatAdminDate,
  formatAdminMoney,
  statusColors,
  statusLabels,
} from "@/lib/admin";

import { getErrorMessage } from "@/lib/utils";

import type {
  AdminPaymentQuery,
  AdminPaymentRecord,
  PaymentStatus,
  PaymentMethod,
} from "@/types/admin-payment.type";

// Default filters
const defaultFilters: AdminPaymentQuery = {
  page: 1,
  limit: 10,
};

// Payment status labels
const paymentStatusLabels: Record<PaymentStatus, string> = {
  PENDING: "Pending",
  PAID: "Paid",
  FAILED: "Failed",
  REFUNDED: "Refunded",
};

// Payment status colors
const paymentStatusColors: Record<PaymentStatus, string> = {
  PENDING: "bg-amber-50 text-amber-700",
  PAID: "bg-emerald-50 text-emerald-700",
  FAILED: "bg-red-50 text-red-700",
  REFUNDED: "bg-purple-50 text-purple-700",
};

// Payment method labels
const paymentMethodLabels: Record<PaymentMethod, string> = {
  BKASH: "bKash",
  CASH_ON_DELIVERY: "Cash on Delivery",
  NAGAD: "Nagad",
  STRIPE: "Stripe",
  SSLCOMMERZ: "SSLCommerz",
};

export default function PaymentsManagement() {
  // Search, filters and pagination
  const [filters, setFilters] =
    useState<AdminPaymentQuery>(defaultFilters);

  // Track which payment is updating
  const [busyId, setBusyId] =
    useState<string | null>(null);

  // Existing query hooks
  const paymentsQuery = useAdminPayments(filters);

  const summaryQuery = useAdminPaymentSummary();

  const { updateStatus } = useAdminPaymentActions();

  const payments = paymentsQuery.data?.payments ?? [];

  const pagination = paymentsQuery.data?.pagination;

  const summary = summaryQuery.data;

  // Summary cards
  const summaryCards = [
    {
      title: "Total payments",
      value: summary?.totalPayments,
      icon: Wallet,
      color: "bg-[#edf7f1] text-[#08613f]",
    },
    {
      title: "Paid payments",
      value: summary?.paidPayments,
      icon: CheckCircle2,
      color: "bg-emerald-50 text-emerald-700",
    },
    {
      title: "Pending payments",
      value: summary?.pendingPayments,
      icon: Clock3,
      color: "bg-amber-50 text-amber-700",
    },
    {
      title: "Failed payments",
      value: summary?.failedPayments,
      icon: XCircle,
      color: "bg-red-50 text-red-700",
    },
  ];

  // Refresh payment data
  const handleRefresh = async () => {
    await Promise.all([
      paymentsQuery.refetch(),
      summaryQuery.refetch(),
    ]);
  };

  // Check allowed payment status
  const getNextPaymentStatus = (
    payment: AdminPaymentRecord,
  ): "PAID" | "FAILED" | null => {
    // Only pending COD payments can be updated
    if (
      payment.paymentMethod !== "CASH_ON_DELIVERY" ||
      payment.paymentStatus !== "PENDING"
    ) {
      return null;
    }

    // Mark as paid after delivery
    if (payment.order.orderStatus === "DELIVERED") {
      return "PAID";
    }

    // Mark as failed after cancellation
    if (payment.order.orderStatus === "CANCELLED") {
      return "FAILED";
    }

    return null;
  };

  // Update payment status
  const handleUpdateStatus = async (
    payment: AdminPaymentRecord,
  ) => {
    const nextStatus = getNextPaymentStatus(payment);

    if (!nextStatus || updateStatus.isPending) return;

    const confirmed = window.confirm(
      `Mark payment for ${payment.order.orderNumber} as ${nextStatus.toLowerCase()}?`,
    );

    if (!confirmed) return;

    setBusyId(payment.id);

    try {
      const response = await updateStatus.mutateAsync({
        id: payment.id,

        body: {
          paymentStatus: nextStatus,
        },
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
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="rounded-[22px] border border-[#e9eee9] bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm text-[#73817b]">
                  {card.title}
                </p>

                <div className={`rounded-xl p-3 ${card.color}`}>
                  <Icon size={22} />
                </div>
              </div>

              <p className="mt-4 text-3xl font-bold text-[#052b24]">
                {card.value?.toLocaleString("en-BD") ?? "—"}
              </p>
            </div>
          );
        })}
      </div>

      {/* Summary Error */}
      {summaryQuery.isError && (
        <p role="alert" className="text-sm text-red-600">
          Payment summary could not be loaded.
          Please refresh the page.
        </p>
      )}

      {/* Payment Management */}
      <section className="overflow-hidden rounded-[22px] border border-[#e9eee9] bg-white shadow-sm">
        {/* Header and Filters */}
        <div className="border-b border-[#edf0ec] p-5 sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold">
                Payments
              </h2>

              <p className="mt-1 text-xs text-[#73817b]">
                Newest first · Review and manage payments
              </p>
            </div>

            <div className="flex items-center gap-3">
              {pagination && (
                <span className="rounded-full bg-[#edf7f1] px-3 py-1 text-xs font-semibold text-[#08613f]">
                  {pagination.totalPayments} results
                </span>
              )}

              <button
                type="button"
                onClick={handleRefresh}
                disabled={
                  paymentsQuery.isFetching ||
                  summaryQuery.isFetching
                }
                className="flex items-center gap-2 rounded-full border border-[#d5ddd8] px-4 py-2 text-sm disabled:opacity-50"
              >
                <RefreshCw
                  size={16}
                  className={
                    paymentsQuery.isFetching ||
                    summaryQuery.isFetching
                      ? "animate-spin"
                      : ""
                  }
                />

                Refresh
              </button>
            </div>
          </div>

          {/* Payment Filter Form */}
          <AdminPaymentFilterForm
            onApply={({
              search,
              paymentMethod,
              paymentStatus,
            }) => {
              setFilters({
                page: 1,
                limit: 10,

                search: search || undefined,

                paymentMethod:
                  paymentMethod === "ALL"
                    ? undefined
                    : paymentMethod,

                paymentStatus:
                  paymentStatus === "ALL"
                    ? undefined
                    : paymentStatus,
              });
            }}
          />
        </div>

        {/* Loading */}
        {paymentsQuery.isPending ? (
          <p
            role="status"
            className="p-10 text-center text-sm text-[#73817b]"
          >
            Loading payments...
          </p>
        ) : paymentsQuery.isError ? (
          /* Error State */
          <div
            role="alert"
            className="p-10 text-center text-sm"
          >
            <p className="text-red-600">
              {getErrorMessage(paymentsQuery.error)}
            </p>

            <button
              type="button"
              onClick={() => void paymentsQuery.refetch()}
              className="mt-3 font-medium text-[#08613f] underline"
            >
              Try again
            </button>
          </div>
        ) : payments.length === 0 ? (
          /* Empty State */
          <div className="p-10 text-center">
            <Wallet
              size={35}
              className="mx-auto text-[#73817b]"
            />

            <p className="mt-3 font-semibold">
              No payments found
            </p>

            <p className="mt-1 text-sm text-[#73817b]">
              Try changing your search or filters.
            </p>
          </div>
        ) : (
          /* Payment Table */
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1150px] text-left text-sm">
              <thead className="bg-[#f8faf7] text-xs text-[#73817b]">
                <tr>
                  {[
                    "Order",
                    "Customer",
                    "Method",
                    "Amount",
                    "Transaction ID",
                    "Payment Status",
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
                {payments.map((payment) => {
                  const nextStatus =
                    getNextPaymentStatus(payment);

                  return (
                    <tr
                      key={payment.id}
                      className="align-top hover:bg-[#fafcf9]"
                    >
                      {/* Order Information */}
                      <td className="px-5 py-4">
                        <p className="font-semibold">
                          {payment.order.orderNumber}
                        </p>

                        <p className="mt-1 text-xs text-[#73817b]">
                          {formatAdminDate(payment.createdAt)}
                        </p>
                      </td>

                      {/* Customer Information */}
                      <td className="px-5 py-4">
                        <p className="font-medium">
                          {payment.order.customerName}
                        </p>

                        <p className="mt-1 text-xs text-[#73817b]">
                          {payment.order.customerPhone}
                        </p>
                      </td>

                      {/* Payment Method */}
                      <td className="px-5 py-4">
                        <span
                          className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${
                            payment.paymentMethod === "BKASH"
                              ? "bg-pink-50 text-pink-700"
                              : "bg-[#edf7f1] text-[#08613f]"
                          }`}
                        >
                          {
                            paymentMethodLabels[
                              payment.paymentMethod
                            ]
                          }
                        </span>
                      </td>

                      {/* Amount */}
                      <td className="whitespace-nowrap px-5 py-4 font-semibold">
                        {formatAdminMoney(payment.amount)}
                      </td>

                      {/* Transaction ID */}
                      <td className="px-5 py-4">
                        <p className="max-w-[180px] break-all text-xs">
                          {payment.transactionId ?? "—"}
                        </p>
                      </td>

                      {/* Payment Status */}
                      <td className="px-5 py-4">
                        <span
                          className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${
                            paymentStatusColors[
                              payment.paymentStatus
                            ]
                          }`}
                        >
                          {
                            paymentStatusLabels[
                              payment.paymentStatus
                            ]
                          }
                        </span>
                      </td>

                      {/* Payment Actions */}
                      <td className="px-5 py-4">
                        <div className="space-y-2">
                          {/* Update Status */}
                          {nextStatus && (
                            <button
                              type="button"
                              onClick={() =>
                                handleUpdateStatus(payment)
                              }
                              disabled={updateStatus.isPending}
                              className={`whitespace-nowrap rounded-full px-3 py-2 text-xs font-semibold disabled:opacity-50 ${
                                nextStatus === "PAID"
                                  ? "bg-[#08613f] text-white"
                                  : "bg-red-50 text-red-600"
                              }`}
                            >
                              {busyId === payment.id
                                ? "Updating..."
                                : nextStatus === "PAID"
                                  ? "Mark as Paid"
                                  : "Mark as Failed"}
                            </button>
                          )}

                          {/* Online Payment Message */}
                          {payment.paymentMethod !==
                            "CASH_ON_DELIVERY" &&
                            payment.paymentStatus === "PENDING" && (
                              <p className="text-xs text-amber-700">
                                Awaiting verification
                              </p>
                            )}

                          {/* Payment Details */}
                          <details className="min-w-[160px]">
                            <summary className="flex cursor-pointer list-none items-center gap-2 text-xs font-semibold text-[#08613f]">
                              <Eye size={15} />

                              Payment details
                            </summary>

                            <div className="mt-3 space-y-3 rounded-xl bg-[#faf7f0] p-3 text-xs">
                              {/* Payment ID */}
                              <div>
                                <p className="text-[#73817b]">
                                  Payment ID
                                </p>

                                <p className="mt-1 break-all font-medium">
                                  {payment.id}
                                </p>
                              </div>

                              {/* Provider */}
                              <div>
                                <p className="text-[#73817b]">
                                  Provider
                                </p>

                                <p className="mt-1 font-medium">
                                  {payment.paymentProvider ?? "—"}
                                </p>
                              </div>

                              {/* Order Status */}
                              <div>
                                <p className="mb-2 text-[#73817b]">
                                  Order status
                                </p>

                                <span
                                  className={`rounded-full px-2 py-1 text-xs font-semibold ${
                                    statusColors[
                                      payment.order.orderStatus
                                    ]
                                  }`}
                                >
                                  {
                                    statusLabels[
                                      payment.order.orderStatus
                                    ]
                                  }
                                </span>
                              </div>

                              {/* Paid At */}
                              <div>
                                <p className="text-[#73817b]">
                                  Paid at
                                </p>

                                <p className="mt-1">
                                  {payment.paidAt
                                    ? formatAdminDate(payment.paidAt)
                                    : "Not recorded"}
                                </p>
                              </div>

                              {/* Last Updated */}
                              <div>
                                <p className="text-[#73817b]">
                                  Last updated
                                </p>

                                <p className="mt-1">
                                  {formatAdminDate(payment.updatedAt)}
                                </p>
                              </div>
                            </div>
                          </details>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {pagination && !paymentsQuery.isError && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#edf0ec] p-5">
            <p className="text-xs text-[#73817b]">
              Page {pagination.currentPage} of{" "}
              {Math.max(1, pagination.totalPages)}
              {" · "}
              {pagination.totalPayments} payments
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePreviousPage}
                disabled={
                  filters.page <= 1 ||
                  paymentsQuery.isFetching
                }
                className="rounded-full border border-[#d5ddd8] px-4 py-2 text-sm disabled:opacity-40"
              >
                Previous
              </button>

              <button
                type="button"
                onClick={handleNextPage}
                disabled={
                  filters.page >= pagination.totalPages ||
                  paymentsQuery.isFetching
                }
                className="rounded-full border border-[#d5ddd8] px-4 py-2 text-sm disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Payment Security Information */}
      <div className="rounded-xl border border-[#dce8e0] bg-[#edf7f1] p-4">
        <p className="text-sm font-semibold text-[#08613f]">
          Payment verification
        </p>

        <p className="mt-1 text-xs leading-6 text-[#52675c]">
          Online payments must be verified by the payment
          provider. Only pending cash on delivery payments
          can be updated manually, subject to order status.
        </p>
      </div>
    </div>
  );
}
