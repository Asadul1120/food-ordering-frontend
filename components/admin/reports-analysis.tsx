"use client";

import { useMemo, useState, type FormEvent } from "react";

import {
  BarChart3,
  CalendarDays,
  CheckCircle2,
  CreditCard,
  RefreshCw,
  ShoppingBag,
  Wallet,
} from "lucide-react";

import { useAdminSalesReport } from "@/hooks/admin-report.hook";

import {
  formatAdminMoney,
  orderStatuses,
  statusColors,
  statusLabels,
} from "@/lib/admin";

import { getErrorMessage } from "@/lib/utils";

import type { OrderStatus } from "@/types/admin.type";

import type { AdminSalesReport } from "@/types/admin-report.type";

type SalesPeriod = "daily" | "weekly" | "monthly";

type SalesChartItem = {
  key: string;
  label: string;
  totalSales: number;
  paidOrders: number;
};

// Get today's date using Bangladesh timezone.
const getDhakaToday = () => {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const year = parts.find((part) => part.type === "year")?.value;

  const month = parts.find((part) => part.type === "month")?.value;

  const day = parts.find((part) => part.type === "day")?.value;

  return `${year}-${month}-${day}`;
};

// Format date labels for the sales chart.
const formatShortDate = (dateValue: string) =>
  new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    timeZone: "UTC",
  }).format(new Date(`${dateValue}T00:00:00.000Z`));

// Get Monday's date for weekly grouping.
const getWeekStart = (dateValue: string) => {
  const date = new Date(`${dateValue}T00:00:00.000Z`);

  const day = date.getUTCDay();

  date.setUTCDate(date.getUTCDate() - (day === 0 ? 6 : day - 1));

  return date.toISOString().slice(0, 10);
};

// Group daily sales into daily, weekly or monthly data.
const buildSalesChart = (
  report: AdminSalesReport | undefined,
  period: SalesPeriod,
): SalesChartItem[] => {
  if (!report) return [];

  const groups = new Map<string, SalesChartItem>();

  report.salesByDay.forEach((day) => {
    let key = day.date;

    let label = formatShortDate(day.date);

    if (period === "weekly") {
      key = getWeekStart(day.date);

      label = `Week of ${formatShortDate(key)}`;
    }

    if (period === "monthly") {
      key = day.date.slice(0, 7);

      label = new Intl.DateTimeFormat("en-GB", {
        month: "short",
        year: "numeric",
        timeZone: "UTC",
      }).format(new Date(`${key}-01T00:00:00.000Z`));
    }

    const current = groups.get(key) ?? {
      key,
      label,
      totalSales: 0,
      paidOrders: 0,
    };

    current.totalSales += Number(day.totalSales);

    current.paidOrders += day.paidOrders;

    groups.set(key, current);
  });

  return Array.from(groups.values());
};

// Colors for order status progress bars.
const statusBarColors: Record<OrderStatus, string> = {
  PENDING: "#d97706",
  CONFIRMED: "#2563eb",
  PREPARING: "#ea580c",
  READY: "#0891b2",
  OUT_FOR_DELIVERY: "#9333ea",
  DELIVERED: "#15803d",
  CANCELLED: "#dc2626",
};

export default function ReportsAnalysis() {
  // Default report period: the current month.
  const [appliedRange, setAppliedRange] = useState(() => {
    const today = getDhakaToday();

    return {
      startDate: `${today.slice(0, 7)}-01`,
      endDate: today,
    };
  });

  const [startDate, setStartDate] = useState(appliedRange.startDate);

  const [endDate, setEndDate] = useState(appliedRange.endDate);

  const [period, setPeriod] = useState<SalesPeriod>("daily");

  const [filterError, setFilterError] = useState("");

  // Get report data from Backend.
  const reportQuery = useAdminSalesReport(appliedRange);

  const report = reportQuery.data;

  // Prepare chart data.
  const chartData = useMemo(
    () => buildSalesChart(report, period),
    [report, period],
  );

  const maxSales = Math.max(1, ...chartData.map((item) => item.totalSales));

  // Apply date filter.
  const handleApplyFilter = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!startDate || !endDate) {
      setFilterError("Please select both dates.");
      return;
    }

    if (startDate > endDate) {
      setFilterError("Start date cannot be after end date.");
      return;
    }

    const startTime = new Date(`${startDate}T00:00:00.000Z`).getTime();

    const endTime = new Date(`${endDate}T00:00:00.000Z`).getTime();

    const totalDays = (endTime - startTime) / 86_400_000 + 1;

    if (totalDays > 366) {
      setFilterError("Please select a date range within 366 days.");
      return;
    }

    setFilterError("");

    setAppliedRange({
      startDate,
      endDate,
    });
  };

  // Reset the filter to the current month.
  const handleCurrentMonth = () => {
    const today = getDhakaToday();

    const currentRange = {
      startDate: `${today.slice(0, 7)}-01`,
      endDate: today,
    };

    setStartDate(currentRange.startDate);

    setEndDate(currentRange.endDate);

    setFilterError("");

    setAppliedRange(currentRange);
  };

  // Summary cards.
  const summaryCards = [
    {
      title: "Total sales",
      value: report ? formatAdminMoney(report.summary.totalSales) : "—",
      description: "Successful paid transactions",
      icon: Wallet,
      color: "bg-[#edf7f1] text-[#08613f]",
    },
    {
      title: "Total orders",
      value: report ? report.summary.totalOrders.toLocaleString("en-BD") : "—",
      description: "Orders placed in this period",
      icon: ShoppingBag,
      color: "bg-blue-50 text-blue-700",
    },
    {
      title: "Completed orders",
      value: report
        ? report.summary.completedOrders.toLocaleString("en-BD")
        : "—",
      description: report
        ? `${report.summary.completionRate}% completion rate`
        : "Delivered orders",
      icon: CheckCircle2,
      color: "bg-emerald-50 text-emerald-700",
    },
    {
      title: "Paid orders",
      value: report ? report.summary.paidOrders.toLocaleString("en-BD") : "—",
      description: report
        ? `${report.summary.paidTransactions} paid transactions`
        : "Successful payments",
      icon: CreditCard,
      color: "bg-amber-50 text-amber-700",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Date Filter */}
      <section className="rounded-[22px] border border-[#e9eee9] bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf7f1] text-[#08613f]">
            <CalendarDays size={21} />
          </div>

          <div>
            <h2 className="text-lg font-bold">Filter report</h2>

            <p className="mt-1 text-xs text-[#73817b]">
              Select a date range to view sales and order information.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleApplyFilter}
          className="flex flex-wrap items-end gap-3"
        >
          {/* Start Date */}
          <label className="min-w-[180px] flex-1 text-xs font-semibold text-[#52615a]">
            Start date
            <input
              type="date"
              value={startDate}
              max={getDhakaToday()}
              onChange={(event) => setStartDate(event.target.value)}
              required
              className="mt-2 h-11 w-full rounded-xl border border-[#d5ddd8] bg-white px-3 text-sm font-normal outline-none focus:border-[#08613f]"
            />
          </label>

          {/* End Date */}
          <label className="min-w-[180px] flex-1 text-xs font-semibold text-[#52615a]">
            End date
            <input
              type="date"
              value={endDate}
              min={startDate}
              max={getDhakaToday()}
              onChange={(event) => setEndDate(event.target.value)}
              required
              className="mt-2 h-11 w-full rounded-xl border border-[#d5ddd8] bg-white px-3 text-sm font-normal outline-none focus:border-[#08613f]"
            />
          </label>

          {/* Apply Filter */}
          <button
            type="submit"
            disabled={reportQuery.isFetching}
            className="h-11 rounded-full bg-[#08613f] px-6 text-sm font-semibold text-white transition hover:bg-[#064d34] disabled:opacity-50"
          >
            Apply Filter
          </button>

          {/* Current Month */}
          <button
            type="button"
            onClick={handleCurrentMonth}
            className="h-11 rounded-full border border-[#d5ddd8] px-5 text-sm font-medium transition hover:bg-[#f8faf7]"
          >
            This Month
          </button>
        </form>

        {filterError && (
          <p role="alert" className="mt-3 text-xs text-red-600">
            {filterError}
          </p>
        )}

        <p className="mt-4 text-xs leading-5 text-[#73817b]">
          Sales use successful payment dates. Order counts and statuses use
          order placement dates. All dates follow Bangladesh time (Asia/Dhaka).
        </p>
      </section>

      {/* Report Error */}
      {reportQuery.isError && (
        <div
          role="alert"
          className="rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-700"
        >
          <p>{getErrorMessage(reportQuery.error)}</p>

          <button
            type="button"
            onClick={() => void reportQuery.refetch()}
            className="mt-2 font-semibold underline"
          >
            Try again
          </button>
        </div>
      )}

      {/* Summary Cards */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="rounded-[22px] border border-[#e9eee9] bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm text-[#73817b]">{card.title}</p>

                <span className={`rounded-xl p-3 ${card.color}`}>
                  <Icon size={21} />
                </span>
              </div>

              <p className="mt-4 break-words text-2xl font-bold text-[#052b24] sm:text-3xl">
                {reportQuery.isPending ? "..." : card.value}
              </p>

              <p className="mt-2 text-xs text-[#73817b]">{card.description}</p>
            </div>
          );
        })}
      </section>

      {/* Sales Chart */}
      <section className="rounded-[22px] border border-[#e9eee9] bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <BarChart3 size={21} className="text-[#08613f]" />

              <h2 className="text-xl font-bold">Sales report</h2>
            </div>

            <p className="mt-1 text-xs text-[#73817b]">
              Daily, weekly and monthly sales performance
            </p>
          </div>

          {/* Chart Period */}
          <div className="flex items-center gap-2">
            {(["daily", "weekly", "monthly"] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setPeriod(item)}
                className={`rounded-full px-3 py-2 text-xs font-semibold capitalize transition ${
                  period === item
                    ? "bg-[#08613f] text-white"
                    : "border border-[#d5ddd8] text-[#52615a] hover:bg-[#f8faf7]"
                }`}
              >
                {item}
              </button>
            ))}

            {/* Refresh */}
            <button
              type="button"
              aria-label="Refresh report"
              onClick={() => void reportQuery.refetch()}
              disabled={reportQuery.isFetching}
              className="rounded-full border border-[#d5ddd8] p-2.5 text-[#52615a] disabled:opacity-50"
            >
              <RefreshCw
                size={15}
                className={reportQuery.isFetching ? "animate-spin" : ""}
              />
            </button>
          </div>
        </div>

        {reportQuery.isPending ? (
          <p className="py-16 text-center text-sm text-[#73817b]">
            Loading sales report...
          </p>
        ) : chartData.length === 0 ? (
          <p className="py-16 text-center text-sm text-[#73817b]">
            No sales data found for this date range.
          </p>
        ) : (
          <div className="mt-8 overflow-x-auto pb-3">
            <div className="flex h-[245px] min-w-max items-end gap-3 border-b border-[#edf0ec] px-2 pb-2">
              {chartData.map((item) => {
                const barHeight =
                  item.totalSales > 0
                    ? Math.max(5, (item.totalSales / maxSales) * 175)
                    : 0;

                return (
                  <div
                    key={item.key}
                    title={`${item.label}: ${formatAdminMoney(
                      String(item.totalSales),
                    )} · ${item.paidOrders} paid orders`}
                    className="flex h-full w-12 shrink-0 flex-col items-center justify-end gap-2"
                  >
                    <div className="flex h-[180px] w-full items-end">
                      <div
                        className="w-full rounded-t-lg bg-[#08613f] transition-all hover:bg-[#0b8053]"
                        style={{
                          height: `${barHeight}px`,
                        }}
                      />
                    </div>

                    <span className="max-w-16 truncate text-[10px] text-[#73817b]">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="mt-4 flex flex-wrap justify-between gap-2 text-xs text-[#73817b]">
          <span>Sales amount (BDT)</span>

          <span>
            {chartData.length.toLocaleString("en-BD")} {period} period(s)
          </span>
        </div>
      </section>

      {/* Order Status and Popular Products */}
      <div className="grid gap-6 xl:grid-cols-2">
        {/* Order Status Report */}
        <section className="rounded-[22px] border border-[#e9eee9] bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-xl font-bold">Order status report</h2>

          <p className="mt-1 text-xs text-[#73817b]">
            Current status of orders placed in the selected period
          </p>

          {reportQuery.isPending ? (
            <p className="mt-6 text-sm text-[#73817b]">
              Loading order status...
            </p>
          ) : (
            <div className="mt-6 space-y-5">
              {orderStatuses.map((status) => {
                const count =
                  report?.orderStatus.find((item) => item.status === status)
                    ?.count ?? 0;

                const percentage = report?.summary.totalOrders
                  ? (count / report.summary.totalOrders) * 100
                  : 0;

                return (
                  <div key={status}>
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${statusColors[status]}`}
                      >
                        {statusLabels[status]}
                      </span>

                      <span className="text-sm font-semibold">
                        {count.toLocaleString("en-BD")}

                        <span className="ml-2 text-xs font-normal text-[#73817b]">
                          {percentage.toFixed(1)}%
                        </span>
                      </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-[#edf0ec]">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${percentage}%`,
                          backgroundColor: statusBarColors[status],
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Popular Products */}
        <section className="rounded-[22px] border border-[#e9eee9] bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-xl font-bold">Popular products</h2>

          <p className="mt-1 text-xs text-[#73817b]">
            Top five products from orders with successful payments
          </p>

          {reportQuery.isPending ? (
            <p className="mt-6 text-sm text-[#73817b]">
              Loading popular products...
            </p>
          ) : !report?.popularProducts.length ? (
            <p className="py-12 text-center text-sm text-[#73817b]">
              No product sales found for this date range.
            </p>
          ) : (
            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[380px] text-left text-sm">
                <thead className="bg-[#f8faf7] text-xs text-[#73817b]">
                  <tr>
                    <th className="rounded-l-lg px-3 py-3 font-medium">
                      Product
                    </th>

                    <th className="px-3 py-3 text-right font-medium">
                      Quantity
                    </th>

                    <th className="rounded-r-lg px-3 py-3 text-right font-medium">
                      Item subtotal
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#edf0ec]">
                  {report.popularProducts.map((product, index) => (
                    <tr key={product.productId}>
                      <td className="px-3 py-4">
                        <div className="flex items-center gap-3">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf7f1] text-xs font-bold text-[#08613f]">
                            {index + 1}
                          </span>

                          <span className="max-w-[180px] truncate font-medium">
                            {product.productName}
                          </span>
                        </div>
                      </td>

                      <td className="whitespace-nowrap px-3 py-4 text-right font-medium">
                        {product.totalQuantity.toLocaleString("en-BD")}
                      </td>

                      <td className="whitespace-nowrap px-3 py-4 text-right font-semibold text-[#08613f]">
                        {formatAdminMoney(product.totalSales)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>

      {/* Report Calculation Note */}
      <div className="rounded-xl border border-[#dce8e0] bg-[#edf7f1] p-4">
        <p className="text-sm font-semibold text-[#08613f]">
          Report calculation details
        </p>

        <p className="mt-1 text-xs leading-6 text-[#52675c]">
          Sales include successful PAID transactions only. Refunded payments are
          excluded. Total orders and order status counts use the order creation
          date, while sales use the payment completion date. Popular product
          values use stored item subtotals before order discounts and delivery
          charges. All date filters follow Asia/Dhaka time.
        </p>
      </div>
    </div>
  );
}
