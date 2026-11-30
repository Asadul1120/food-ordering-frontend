
"use client";

import Link from "next/link";

import {
  ClipboardList,
  Clock3,
  CookingPot,
  CheckCircle2,
  ArrowRight,
  RefreshCw,
} from "lucide-react";

import { useGetMe } from "@/hooks/auth.hook";
import { useAdminOrders } from "@/hooks/admin.hook";

import {
  formatAdminDate,
  formatAdminMoney,
  statusColors,
  statusLabels,
} from "@/lib/admin";

import { getErrorMessage } from "@/lib/utils";

export default function StaffDashboardClient() {
  const userQuery = useGetMe();

  const user = userQuery.data?.data;

  // Get latest orders and total order count
  const ordersQuery = useAdminOrders({
    page: 1,
    limit: 10,
  });

  // Get pending order count
  const pendingQuery = useAdminOrders({
    page: 1,
    limit: 1,
    orderStatus: "PENDING",
  });

  // Get preparing order count
  const preparingQuery = useAdminOrders({
    page: 1,
    limit: 1,
    orderStatus: "PREPARING",
  });

  // Get ready order count
  const readyQuery = useAdminOrders({
    page: 1,
    limit: 1,
    orderStatus: "READY",
  });

  const orders = ordersQuery.data?.orders ?? [];

  const summaryCards = [
    {
      title: "Total orders",
      value: ordersQuery.data?.pagination.totalOrders,
      icon: ClipboardList,
      color: "bg-[#edf7f1] text-[#08613f]",
    },
    {
      title: "Pending orders",
      value: pendingQuery.data?.pagination.totalOrders,
      icon: Clock3,
      color: "bg-amber-50 text-amber-600",
    },
    {
      title: "Preparing",
      value: preparingQuery.data?.pagination.totalOrders,
      icon: CookingPot,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Ready orders",
      value: readyQuery.data?.pagination.totalOrders,
      icon: CheckCircle2,
      color: "bg-emerald-50 text-emerald-600",
    },
  ];

  const isRefreshing =
    ordersQuery.isFetching ||
    pendingQuery.isFetching ||
    preparingQuery.isFetching ||
    readyQuery.isFetching;

  const summaryError =
    pendingQuery.isError ||
    preparingQuery.isError ||
    readyQuery.isError;

  // Refresh dashboard data
  const handleRefresh = async () => {
    await Promise.all([
      ordersQuery.refetch(),
      pendingQuery.refetch(),
      preparingQuery.refetch(),
      readyQuery.refetch(),
    ]);
  };

  return (
    <div className="space-y-7">
      {/* Dashboard Heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[2px] text-[#08613f]">
            Restaurant operations
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight">
            Staff Dashboard
          </h1>

          <p className="mt-2 text-sm text-[#73817b]">
            Welcome, {user?.name ?? "Staff"}.
            Manage daily restaurant operations.
          </p>
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          disabled={isRefreshing}
          className="flex items-center gap-2 rounded-full border border-[#d5ddd8] bg-white px-5 py-3 text-sm font-medium disabled:opacity-50"
        >
          <RefreshCw
            size={16}
            className={isRefreshing ? "animate-spin" : ""}
          />

          Refresh
        </button>
      </div>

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

                <span className={`rounded-xl p-3 ${card.color}`}>
                  <Icon size={22} />
                </span>
              </div>

              <p className="mt-4 text-3xl font-bold">
                {card.value === undefined
                  ? "—"
                  : card.value.toLocaleString("en-BD")}
              </p>
            </div>
          );
        })}
      </div>

      {summaryError && (
        <p role="alert" className="text-sm text-red-600">
          Some order counts could not be loaded.
          Please refresh the dashboard.
        </p>
      )}

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-2">
        <Link
          href="/dashboard/staff/orders"
          className="flex items-center justify-between gap-4 rounded-[22px] bg-[#08613f] p-6 text-white transition-colors hover:bg-[#064d34]"
        >
          <div>
            <ClipboardList size={26} />

            <h2 className="mt-4 text-xl font-bold">
              Manage Orders
            </h2>

            <p className="mt-2 text-sm text-white/70">
              Review customer orders and update their status.
            </p>
          </div>

          <ArrowRight size={24} className="shrink-0" />
        </Link>

        <Link
          href="/dashboard/staff/products"
          className="flex items-center justify-between gap-4 rounded-[22px] border border-[#e9eee9] bg-white p-6 shadow-sm hover:border-[#08613f]"
        >
          <div>
            <CookingPot size={26} className="text-[#08613f]" />

            <h2 className="mt-4 text-xl font-bold">
              Food Availability
            </h2>

            <p className="mt-2 text-sm text-[#73817b]">
              Mark foods as available or unavailable.
            </p>
          </div>

          <ArrowRight size={24} className="shrink-0" />
        </Link>
      </div>

      {/* Latest Orders */}
      <section className="overflow-hidden rounded-[22px] border border-[#e9eee9] bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 p-5 sm:p-6">
          <div>
            <h2 className="text-xl font-bold">
              Latest orders
            </h2>

            <p className="mt-1 text-xs text-[#73817b]">
              Most recent 10 orders
            </p>
          </div>

          <Link
            href="/dashboard/staff/orders"
            className="text-sm font-semibold text-[#08613f] hover:underline"
          >
            View all orders →
          </Link>
        </div>

        {ordersQuery.isPending ? (
          <p className="p-8 text-center text-sm text-[#73817b]">
            Loading orders...
          </p>
        ) : ordersQuery.isError ? (
          <p className="p-8 text-center text-sm text-red-600">
            {getErrorMessage(ordersQuery.error)}
          </p>
        ) : orders.length === 0 ? (
          <p className="p-8 text-center text-sm text-[#73817b]">
            No orders found.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left text-sm">
              <thead className="bg-[#f8faf7] text-xs text-[#73817b]">
                <tr>
                  {[
                    "Order",
                    "Customer",
                    "Amount",
                    "Status",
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
                {orders.map((order) => (
                  <tr
                    key={order.id}
                    className="hover:bg-[#fafcf9]"
                  >
                    <td className="px-5 py-4">
                      <p className="font-semibold">
                        {order.orderNumber}
                      </p>

                      <p className="mt-1 text-xs text-[#73817b]">
                        {formatAdminDate(order.createdAt)}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p>{order.customerName}</p>

                      <p className="mt-1 text-xs text-[#73817b]">
                        {order.customerPhone}
                      </p>
                    </td>

                    <td className="px-5 py-4 font-semibold">
                      {formatAdminMoney(order.totalAmount)}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${statusColors[order.orderStatus]}`}
                      >
                        {statusLabels[order.orderStatus]}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <p className="text-right text-xs text-[#73817b]">
        Order data refreshes every 60 seconds while the page is active.
      </p>
    </div>
  );
}
