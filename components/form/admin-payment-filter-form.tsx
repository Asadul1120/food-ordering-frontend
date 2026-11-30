
"use client";

import { useState, type FormEvent } from "react";

import { Search } from "lucide-react";

import type {
  AdminPaymentQuery,
  PaymentStatus,
} from "@/types/admin-payment.type";

export interface PaymentFilters {
  search: string;

  paymentMethod:
    | "ALL"
    | NonNullable<AdminPaymentQuery["paymentMethod"]>;

  paymentStatus: "ALL" | PaymentStatus;
}

type Props = {
  onApply: (filters: PaymentFilters) => void;
};

const initialFilters: PaymentFilters = {
  search: "",
  paymentMethod: "ALL",
  paymentStatus: "ALL",
};

export default function AdminPaymentFilterForm({
  onApply,
}: Props) {
  const [search, setSearch] = useState("");

  const [paymentMethod, setPaymentMethod] =
    useState<PaymentFilters["paymentMethod"]>("ALL");

  const [paymentStatus, setPaymentStatus] =
    useState<PaymentFilters["paymentStatus"]>("ALL");

  // Apply filters
  const handleSubmit = (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    onApply({
      search: search.trim(),
      paymentMethod,
      paymentStatus,
    });
  };

  // Clear filters
  const handleClear = () => {
    setSearch("");
    setPaymentMethod("ALL");
    setPaymentStatus("ALL");

    onApply(initialFilters);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-wrap items-center gap-3"
    >
      {/* Search */}
      <div className="relative min-w-[220px] flex-1">
        <Search
          size={17}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-[#73817b]"
        />

        <input
          type="search"
          value={search}
          maxLength={100}
          aria-label="Search payments"
          onChange={(event) =>
            setSearch(event.target.value)
          }
          placeholder="Order, transaction or customer..."
          className="h-11 w-full rounded-xl border border-[#d5ddd8] bg-white pl-11 pr-4 text-sm outline-none focus:border-[#08613f]"
        />
      </div>

      {/* Payment Method */}
      <select
        value={paymentMethod}
        aria-label="Filter by payment method"
        onChange={(event) =>
          setPaymentMethod(
            event.target.value as PaymentFilters["paymentMethod"],
          )
        }
        className="h-11 rounded-xl border border-[#d5ddd8] bg-white px-4 text-sm outline-none focus:border-[#08613f]"
      >
        <option value="ALL">All Methods</option>

        <option value="BKASH">bKash</option>

        <option value="CASH_ON_DELIVERY">
          Cash on Delivery
        </option>
      </select>

      {/* Payment Status */}
      <select
        value={paymentStatus}
        aria-label="Filter by payment status"
        onChange={(event) =>
          setPaymentStatus(
            event.target.value as PaymentFilters["paymentStatus"],
          )
        }
        className="h-11 rounded-xl border border-[#d5ddd8] bg-white px-4 text-sm outline-none focus:border-[#08613f]"
      >
        <option value="ALL">All Status</option>

        <option value="PENDING">Pending</option>

        <option value="PAID">Paid</option>

        <option value="FAILED">Failed</option>

        <option value="REFUNDED">Refunded</option>
      </select>

      {/* Search Button */}
      <button
        type="submit"
        className="h-11 rounded-full bg-[#08613f] px-5 text-sm font-semibold text-white hover:bg-[#064d34]"
      >
        Search
      </button>

      {/* Clear Button */}
      <button
        type="button"
        onClick={handleClear}
        className="h-11 rounded-full border border-[#d5ddd8] px-5 text-sm font-medium"
      >
        Clear
      </button>
    </form>
  );
}
