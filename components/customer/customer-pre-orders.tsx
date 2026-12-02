
"use client";

import Link from "next/link";
import { CalendarDays, Clock, MapPin, Package } from "lucide-react";
import { toast } from "sonner";

import { useGetMe } from "@/hooks/auth.hook";

import {
  useMyPreOrderReservations,
} from "@/hooks/pre-order.hook";

import {
  useCancelMyOrder,
} from "@/hooks/customer.hook";

import {
  formatAdminDate,
  formatAdminMoney,
} from "@/lib/admin";

import { getErrorMessage } from "@/lib/utils";

const statusClasses: Record<string, string> = {
  PENDING: "bg-amber-50 text-amber-700",
  CONFIRMED: "bg-green-50 text-green-700",
  PREPARING: "bg-blue-50 text-blue-700",
  READY: "bg-indigo-50 text-indigo-700",
  OUT_FOR_DELIVERY: "bg-purple-50 text-purple-700",
  DELIVERED: "bg-green-100 text-green-800",
  CANCELLED: "bg-red-50 text-red-600",
};

export default function CustomerPreOrders() {
  const userQuery = useGetMe();

  const user = userQuery.data?.data;

  const userId =
    user?.role === "CUSTOMER" ? user.id : "";

  const reservationsQuery =
    useMyPreOrderReservations(userId);

  const cancelMutation = useCancelMyOrder();

  const reservations =
    reservationsQuery.data?.data ?? [];

  // Cancel reservation
  const handleCancel = async (
    id: string,
    orderNumber: string,
  ) => {
    const confirmed = window.confirm(
      `Are you sure you want to cancel reservation ${orderNumber}?`,
    );

    if (!confirmed) return;

    try {
      await cancelMutation.mutateAsync(id);

      toast.success("Reservation cancelled successfully");
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  return (
    <div className="space-y-6">

      {/* Heading */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-[2px] text-[#08613f]">
          Customer Account
        </p>

        <h1 className="mt-2 text-2xl font-bold text-[#052b24]">
          My Pre-orders
        </h1>

        <p className="mt-2 text-sm text-[#73817b]">
          View and manage your upcoming food reservations.
        </p>
      </div>

      {/* Loading */}
      {reservationsQuery.isPending && (
        <div className="rounded-[17px] bg-white p-10 text-center text-sm text-[#73817b]">
          Loading your reservations...
        </div>
      )}

      {/* Error */}
      {reservationsQuery.isError && (
        <div
          role="alert"
          className="rounded-[17px] bg-white p-8 text-center"
        >
          <p className="text-sm text-red-600">
            {getErrorMessage(reservationsQuery.error)}
          </p>

          <button
            type="button"
            onClick={() => void reservationsQuery.refetch()}
            className="mt-3 text-sm font-semibold text-[#08613f] underline"
          >
            Try again
          </button>
        </div>
      )}

      {/* Empty */}
      {reservationsQuery.isSuccess &&
        reservations.length === 0 && (
          <div className="rounded-[17px] border border-[#edf0ec] bg-white p-10 text-center">

            <CalendarDays
              size={35}
              className="mx-auto text-[#08613f]"
            />

            <h2 className="mt-4 font-bold text-[#052b24]">
              No reservations yet
            </h2>

            <p className="mt-2 text-sm text-[#73817b]">
              You have not reserved any special food events.
            </p>

            <Link
              href="/pre-orders"
              className="mt-5 inline-flex rounded-full bg-[#08613f] px-6 py-3 text-sm font-semibold text-white"
            >
              Explore Pre-order Events
            </Link>
          </div>
        )}

      {/* Reservation List */}
      {!reservationsQuery.isError &&
        reservations.map((reservation) => {
          const event = reservation.preOrderEvent;

          const quantity = reservation.orderItems.reduce(
            (total, item) => total + item.quantity,
            0,
          );

          const payment = reservation.payments[0];

          const canCancel =
            event &&
            ["PENDING", "CONFIRMED"].includes(
              reservation.orderStatus,
            ) &&
            new Date() < new Date(event.bookingClosesAt);

          return (
            <article
              key={reservation.id}
              className="overflow-hidden rounded-[18px] border border-[#edf0ec] bg-white shadow-sm"
            >
              {/* Top */}
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#edf0ec] p-5">

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[1.5px] text-[#08613f]">
                    Pre-order Reservation
                  </p>

                  <h2 className="mt-2 text-lg font-bold text-[#052b24]">
                    {event?.title ?? "Pre-order Event"}
                  </h2>

                  <p className="mt-1 text-xs text-[#73817b]">
                    Order #{reservation.orderNumber}
                  </p>
                </div>

                <span
                  className={`rounded-full px-3 py-2 text-xs font-semibold ${
                    statusClasses[reservation.orderStatus] ??
                    "bg-gray-100 text-gray-700"
                  }`}
                >
                  {reservation.orderStatus.replaceAll("_", " ")}
                </span>
              </div>

              {/* Details */}
              <div className="grid gap-4 p-5 sm:grid-cols-2">

                <div className="flex items-start gap-3">
                  <CalendarDays
                    size={18}
                    className="mt-0.5 text-[#08613f]"
                  />

                  <div>
                    <p className="text-xs text-[#73817b]">
                      Cooking Date
                    </p>

                    <p className="mt-1 text-sm font-medium">
                      {event
                        ? formatAdminDate(event.cookingDate)
                        : "Not available"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Package
                    size={18}
                    className="mt-0.5 text-[#08613f]"
                  />

                  <div>
                    <p className="text-xs text-[#73817b]">
                      Reserved Quantity
                    </p>

                    <p className="mt-1 text-sm font-medium">
                      {quantity} Box
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin
                    size={18}
                    className="mt-0.5 text-[#08613f]"
                  />

                  <div>
                    <p className="text-xs text-[#73817b]">
                      Delivery Address
                    </p>

                    <p className="mt-1 text-sm font-medium">
                      {reservation.deliveryAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    size={18}
                    className="mt-0.5 text-[#08613f]"
                  />

                  <div>
                    <p className="text-xs text-[#73817b]">
                      Booking Date
                    </p>

                    <p className="mt-1 text-sm font-medium">
                      {formatAdminDate(reservation.createdAt)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Items */}
              <div className="border-t border-[#edf0ec] px-5 py-4">
                <h3 className="mb-3 text-sm font-semibold">
                  Reserved Items
                </h3>

                <div className="space-y-2">
                  {reservation.orderItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex justify-between gap-3 text-sm"
                    >
                      <span className="text-[#66716d]">
                        {item.quantity} × {item.productName}
                      </span>

                      <span className="font-medium">
                        {formatAdminMoney(item.subtotal)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Payment and Total */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#edf0ec] bg-[#f8faf7] p-5">

                <div>
                  <p className="text-xs text-[#73817b]">
                    Total Amount
                  </p>

                  <p className="mt-1 text-xl font-bold text-[#052b24]">
                    {formatAdminMoney(reservation.totalAmount)}
                  </p>

                  <p className="mt-1 text-xs text-[#73817b]">
                    {payment?.paymentMethod === "BKASH"
                      ? "bKash"
                      : payment?.paymentMethod === "CASH_ON_DELIVERY"
                        ? "Cash on Delivery"
                        : "Payment information unavailable"}
                    {" · "}
                    {payment?.paymentStatus ?? "UNKNOWN"}
                  </p>
                </div>

                {canCancel && (
                  <button
                    type="button"
                    disabled={cancelMutation.isPending}
                    onClick={() =>
                      void handleCancel(
                        reservation.id,
                        reservation.orderNumber,
                      )
                    }
                    className="rounded-full border border-red-200 px-5 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                  >
                    {cancelMutation.isPending
                      ? "Cancelling..."
                      : "Cancel Reservation"}
                  </button>
                )}
              </div>

              {event && (
                <p className="px-5 pb-4 text-xs text-[#73817b]">
                  Cancellation deadline:{" "}
                  {formatAdminDate(event.bookingClosesAt)}
                </p>
              )}
            </article>
          );
        })}
    </div>
  );
}
