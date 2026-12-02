
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { useForm } from "@tanstack/react-form";

import {
  Minus,
  Plus,
  X,
  MapPin,
  CalendarDays,
} from "lucide-react";

import { toast } from "sonner";

import { useGetMe } from "@/hooks/auth.hook";

import {
  useCreatePreOrderReservation,
} from "@/hooks/pre-order.hook";

import {
  useInitiatePayment,
} from "@/hooks/order.hook";

import {
  preOrderReservationSchema,
  type PreOrderReservationFormValues,
} from "@/validation/pre-order.validation";

import type { PreOrderEvent } from "@/types/pre-order.type";

import { formatAdminDate, formatAdminMoney } from "@/lib/admin";
import { getErrorMessage, getFieldError } from "@/lib/utils";

interface Props {
  event: PreOrderEvent;
  onClose: () => void;
}

const inputClass =
  "h-11 w-full rounded-xl border border-[#d5ddd8] bg-white px-4 text-sm text-[#052b24] outline-none focus:border-[#08613f] focus:ring-2 focus:ring-[#08613f]/10";

const labelClass =
  "mb-2 block text-sm font-medium text-[#052b24]";

function FieldError({
  errors,
}: {
  errors: readonly unknown[];
}) {
  const message = getFieldError(errors);

  if (!message) return null;

  return (
    <p role="alert" className="mt-1 text-xs text-red-600">
      {message}
    </p>
  );
}

export default function PreOrderReservationModal({
  event,
  onClose,
}: Props) {
  const userQuery = useGetMe();

  const user = userQuery.data?.data;

  const reservationMutation = useCreatePreOrderReservation();

  const paymentMutation = useInitiatePayment();

  const [completedReservation, setCompletedReservation] =
    useState<{
      orderNumber: string;
      customerPhone: string;
      paymentMethod: "CASH_ON_DELIVERY" | "BKASH";
    } | null>(null);

  const availableQuantity =
    event.availableQuantity ??
    Math.max(0, event.maxQuantity - event.reservedQuantity);

  const form = useForm({
    defaultValues: {
      customerName: "",
      customerPhone: "",
      deliveryAddress: "",
      quantity: 1,
      orderNote: "",
      paymentMethod: "CASH_ON_DELIVERY",
    } as PreOrderReservationFormValues,

    validators: {
      onSubmit: preOrderReservationSchema,
    },

    onSubmit: async ({ value }) => {
      if (completedReservation) return;

      if (value.quantity > availableQuantity) {
        toast.error("Not enough portions are available");
        return;
      }

      try {
        // Create reservation
        const response =
          await reservationMutation.mutateAsync({
            eventId: event.id,

            payload: {
              customerName: value.customerName.trim(),
              customerPhone: value.customerPhone.trim(),
              deliveryAddress: value.deliveryAddress.trim(),
              quantity: value.quantity,
              orderNote: value.orderNote.trim(),
              paymentMethod: value.paymentMethod,
            },
          });

        const order = response.data;

        if (!order?.id || !order.orderNumber) {
          throw new Error("Reservation response is incomplete");
        }

        // Save reservation confirmation
        setCompletedReservation({
          orderNumber: order.orderNumber,
          customerPhone: value.customerPhone,
          paymentMethod: value.paymentMethod,
        });

        // Start bKash payment
        if (value.paymentMethod === "BKASH") {
          try {
            const paymentResponse =
              await paymentMutation.mutateAsync({
                orderId: order.id,
                guestToken: order.guestToken ?? null,
              });

            const payment = paymentResponse.data;

            if (
              !payment?.requiresOnlinePayment ||
              !payment.checkoutUrl ||
              !payment.checkoutUrl.startsWith("https://")
            ) {
              throw new Error("bKash payment URL is unavailable");
            }

            // Save pending payment information
            sessionStorage.setItem(
              "freshlya-pending-payment",
              JSON.stringify({
                id: order.id,
                orderNumber: order.orderNumber,
                guestToken: order.guestToken ?? null,
              }),
            );

            // Redirect to bKash
            window.location.assign(payment.checkoutUrl);
          } catch (error) {
            toast.error(
              `Reservation created, but payment could not start: ${getErrorMessage(error)}`,
            );
          }

          return;
        }

        toast.success("Pre-order reservation successful!");
      } catch (error) {
        toast.error(getErrorMessage(error));
      }
    },
  });

  // Prefill customer profile information
  useEffect(() => {
    if (user?.role !== "CUSTOMER") return;

    const savedAddress = [
      user.profile?.deliveryAddress,
      user.profile?.area,
      user.profile?.city,
      user.profile?.postalCode,
    ]
      .filter(Boolean)
      .join(", ");

    form.setFieldValue("customerName", user.name);

    form.setFieldValue("customerPhone", user.phone ?? "");

    if (savedAddress) {
      form.setFieldValue("deliveryAddress", savedAddress);
    }
  }, [user, form]);

  // Close modal with Escape
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [onClose]);

  const isSubmitting =
    reservationMutation.isPending ||
    paymentMutation.isPending;

  const isOtherRole =
    Boolean(user && user.role !== "CUSTOMER");

  // Reservation success screen
  if (completedReservation) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/60 p-4">
        <div className="w-full max-w-md rounded-[22px] bg-[#f6f0e3] p-6 shadow-2xl sm:p-8">

          <div className="flex justify-end">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="rounded-full border border-[#d5cdbc] p-2"
            >
              <X size={19} />
            </button>
          </div>

          <div className="text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#e0eddf] text-3xl text-[#08613f]">
              ✓
            </div>

            <h2 className="mt-5 text-2xl font-bold text-[#052b24]">
              Reservation Received!
            </h2>

            <p className="mt-2 text-sm text-[#73817b]">
              Your reservation for {event.title} has been created.
            </p>

            <div className="mt-5 rounded-xl bg-white p-4 text-left">
              <p className="text-xs text-[#73817b]">
                Reservation Number
              </p>

              <p className="mt-1 break-all font-bold text-[#052b24]">
                {completedReservation.orderNumber}
              </p>

              <p className="mt-3 text-xs text-[#73817b]">
                Payment Method
              </p>

              <p className="mt-1 text-sm font-semibold">
                {completedReservation.paymentMethod === "BKASH"
                  ? "bKash"
                  : "Cash on Delivery"}
              </p>
            </div>

            <p className="mt-4 text-xs leading-5 text-[#73817b]">
              Cooking date: {formatAdminDate(event.cookingDate)}
            </p>

            <div className="mt-6 space-y-3">
              {user?.role === "CUSTOMER" ? (
                <Link
                  href="/customer/pre-orders"
                  className="block rounded-full bg-[#08613f] px-5 py-3 text-sm font-semibold text-white"
                >
                  View My Reservations
                </Link>
              ) : (
                <Link
                  href="/track-order"
                  className="block rounded-full bg-[#08613f] px-5 py-3 text-sm font-semibold text-white"
                >
                  Track Your Reservation
                </Link>
              )}

              <button
                type="button"
                onClick={onClose}
                className="w-full rounded-full border border-[#d5ddd8] px-5 py-3 text-sm font-semibold text-[#052b24]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/60 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="pre-order-modal-title"
        className="my-auto w-full max-w-[440px] overflow-hidden rounded-[22px] bg-[#f6f0e3] shadow-2xl"
      >

        {/* Modal Header */}
        <div className="flex items-start justify-between gap-3 px-5 pb-4 pt-5">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[2px] text-[#a45a40]">
              Reserve · Cooking{" "}
              {formatAdminDate(event.cookingDate)}
            </p>

            <h2
              id="pre-order-modal-title"
              className="mt-2 text-xl font-bold text-[#17271d]"
            >
              {event.title}
            </h2>

            <p className="mt-1 text-sm text-[#66716d]">
              {formatAdminMoney(event.price)} per feast box
              {" · "}serves {event.servesCount}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close reservation"
            className="rounded-full border border-[#d5cdbc] p-2"
          >
            <X size={19} />
          </button>
        </div>

        {/* Reservation Form */}
        <form
          onSubmit={(event) => {
            event.preventDefault();
            event.stopPropagation();
            void form.handleSubmit();
          }}
          className="space-y-4 px-5 pb-5"
        >
          {isOtherRole && (
            <div className="rounded-xl bg-red-50 p-3 text-xs leading-5 text-red-600">
              Please sign out or use a Customer account to make a reservation.
            </div>
          )}

          {/* Quantity */}
          <form.Field name="quantity">
            {(field) => (
              <div className="flex items-center justify-between rounded-2xl border border-[#e2d9c9] bg-white px-4 py-4">
                <div>
                  <p className="text-sm font-medium text-[#17271d]">
                    How many?
                  </p>

                  <p className="mt-1 text-xs text-[#73817b]">
                    {availableQuantity} portions available
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    disabled={field.state.value <= 1}
                    onClick={() =>
                      field.handleChange(field.state.value - 1)
                    }
                    className="rounded-full border border-[#ddd5c6] p-2 disabled:opacity-40"
                  >
                    <Minus size={15} />
                  </button>

                  <span className="min-w-4 text-center text-sm font-semibold">
                    {field.state.value}
                  </span>

                  <button
                    type="button"
                    disabled={
                      field.state.value >= Math.min(99, availableQuantity)
                    }
                    onClick={() =>
                      field.handleChange(field.state.value + 1)
                    }
                    className="rounded-full border border-[#ddd5c6] p-2 disabled:opacity-40"
                  >
                    <Plus size={15} />
                  </button>
                </div>
              </div>
            )}
          </form.Field>

          {/* Customer Name */}
          <form.Field name="customerName">
            {(field) => (
              <div>
                <label htmlFor="pre-order-name" className={labelClass}>
                  Full Name *
                </label>

                <input
                  id="pre-order-name"
                  name={field.name}
                  required
                  maxLength={80}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(event) =>
                    field.handleChange(event.target.value)
                  }
                  placeholder="Enter your name"
                  className={inputClass}
                />

                <FieldError errors={field.state.meta.errors} />
              </div>
            )}
          </form.Field>

          {/* Phone */}
          <form.Field name="customerPhone">
            {(field) => (
              <div>
                <label htmlFor="pre-order-phone" className={labelClass}>
                  Phone Number *
                </label>

                <input
                  id="pre-order-phone"
                  name={field.name}
                  type="tel"
                  required
                  maxLength={16}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(event) =>
                    field.handleChange(event.target.value)
                  }
                  placeholder="01XXXXXXXXX"
                  className={inputClass}
                />

                <FieldError errors={field.state.meta.errors} />
              </div>
            )}
          </form.Field>

          {/* Delivery Address */}
          <form.Field name="deliveryAddress">
            {(field) => (
              <div>
                <label htmlFor="pre-order-address" className={labelClass}>
                  <MapPin size={14} className="mr-1 inline" />
                  Deliver to *
                </label>

                <textarea
                  id="pre-order-address"
                  name={field.name}
                  rows={3}
                  required
                  maxLength={500}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(event) =>
                    field.handleChange(event.target.value)
                  }
                  placeholder="Enter your complete delivery address"
                  className="w-full resize-y rounded-xl border border-[#d5ddd8] bg-white px-4 py-3 text-sm text-[#052b24] outline-none focus:border-[#08613f]"
                />

                <FieldError errors={field.state.meta.errors} />
              </div>
            )}
          </form.Field>

          {/* Special Note */}
          <form.Field name="orderNote">
            {(field) => (
              <div>
                <label htmlFor="pre-order-note" className={labelClass}>
                  Anything we should know?
                </label>

                <textarea
                  id="pre-order-note"
                  name={field.name}
                  rows={3}
                  maxLength={500}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(event) =>
                    field.handleChange(event.target.value)
                  }
                  placeholder="Allergies, a preferred delivery window, a note for the chef..."
                  className="w-full resize-y rounded-xl border border-[#d5ddd8] bg-white px-4 py-3 text-sm text-[#052b24] outline-none focus:border-[#08613f]"
                />

                <FieldError errors={field.state.meta.errors} />
              </div>
            )}
          </form.Field>

          {/* Payment Method */}
          <form.Field name="paymentMethod">
            {(field) => (
              <div>
                <label htmlFor="pre-order-payment" className={labelClass}>
                  Payment Method
                </label>

                <select
                  id="pre-order-payment"
                  value={field.state.value}
                  onChange={(event) =>
                    field.handleChange(
                      event.target.value as "CASH_ON_DELIVERY" | "BKASH",
                    )
                  }
                  className={inputClass}
                >
                  <option value="CASH_ON_DELIVERY">
                    Cash on Delivery
                  </option>

                  <option value="BKASH">
                    bKash
                  </option>
                </select>
              </div>
            )}
          </form.Field>

          {/* Total Price */}
          <div className="border-t border-dashed border-[#bdb39f] pt-4">
            <form.Subscribe
              selector={(state) => state.values.quantity}
            >
              {(quantity) => (
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-[10px] uppercase tracking-[2px] text-[#73817b]">
                      Total
                    </p>

                    <p className="mt-1 text-3xl font-bold text-[#17271d]">
                      {formatAdminMoney(
                        (Number(event.price) * quantity).toFixed(2),
                      )}
                    </p>
                  </div>

                  <span className="text-xs text-[#73817b]">
                    {quantity} × {formatAdminMoney(event.price)}
                  </span>
                </div>
              )}
            </form.Subscribe>
          </div>

          {/* Confirm Button */}
          <button
            type="submit"
            disabled={
              isSubmitting ||
              isOtherRole ||
              availableQuantity <= 0
            }
            className="flex h-12 w-full items-center justify-center rounded-full bg-[#bd4935] px-5 text-sm font-semibold text-white transition hover:bg-[#a93c2a] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting
              ? "Processing reservation..."
              : "Confirm reservation"}
          </button>

          <div className="flex items-start gap-2 text-[11px] leading-5 text-[#73817b]">
            <CalendarDays size={14} className="mt-0.5 shrink-0" />

            <p>
              Reservations close{" "}
              {formatAdminDate(event.bookingClosesAt)}.
              You can change or cancel before the booking deadline.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
