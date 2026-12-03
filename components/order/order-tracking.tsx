"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Clock3,
  MapPin,
  Phone,
  RefreshCw,
  Truck,
  XCircle,
  ArrowLeft,
  PackageCheck,
} from "lucide-react";

import { useOrderTracking } from "@/hooks/order.hook";
import { useRestaurantSetting } from "@/hooks/restaurant-setting.hook";
import { formatAdminDate, formatAdminMoney, statusLabels } from "@/lib/admin";
import { getErrorMessage } from "@/lib/utils";
import type { TrackingOrderStatus } from "@/types/order.type";

const steps = [
  {
    label: "Order received",
    icon: CheckCircle2,
    statuses: ["PENDING", "CONFIRMED"],
  },
  {
    label: "Preparing",
    icon: Clock3,
    statuses: ["PREPARING"],
  },
  {
    label: "On the way",
    icon: Truck,
    statuses: ["READY", "OUT_FOR_DELIVERY"],
  },
  {
    label: "Delivered",
    icon: PackageCheck,
    statuses: ["DELIVERED"],
  },
];

const getCurrentStep = (status: TrackingOrderStatus) => {
  if (status === "PENDING" || status === "CONFIRMED") return 0;
  if (status === "PREPARING") return 1;
  if (status === "READY" || status === "OUT_FOR_DELIVERY") return 2;
  if (status === "DELIVERED") return 3;

  return -1;
};

export default function OrderTracking() {
  const [orderNumber, setOrderNumber] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [searchedOrderNumber, setSearchedOrderNumber] = useState("");
  const [searchedPhone, setSearchedPhone] = useState("");

  const setting = useRestaurantSetting().data?.data;
  const trackingQuery = useOrderTracking(searchedOrderNumber, searchedPhone);
  const order = trackingQuery.data;
  const isSearching = trackingQuery.isFetching;

  const latestPayment = order?.payments?.[0];
  const currentStep = order ? getCurrentStep(order.orderStatus) : -1;
  const isCancelled = order?.orderStatus === "CANCELLED";

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const code = orderNumber.trim().toUpperCase();
    const phone = mobileNumber.trim();

    if (!code || !phone) return;

    setSearchedOrderNumber(code);
    setSearchedPhone(phone);
  };

  const handleNewSearch = () => {
    setSearchedOrderNumber("");
    setSearchedPhone("");
    setOrderNumber("");
    setMobileNumber("");
  };

  const handleRefresh = () => {
    void trackingQuery.refetch();
  };

  const phoneUrl = setting?.phone ? `tel:${setting.phone}` : null;
  const whatsappUrl = setting?.whatsappNumber
    ? `https://wa.me/${setting.whatsappNumber.replace(/\D/g, "")}`
    : null;

  return (
    <div className="w-full">
      {!order && (
        <div className="min-h-screen w-full bg-[#faf7ef]">
          <header className="border-b border-[#dce8e0] bg-[#edf7f1] px-4 py-5 sm:px-[35px]">
            <h1 className="text-[30px] leading-9 font-extrabold tracking-tight text-[#052b24]">
              Track Your Order
            </h1>
            <p className="mt-0.5 text-[14px] leading-5 text-[#626862]">
              See where your food is — no account needed.
            </p>
          </header>

          <div className="px-4 pt-10 pb-10">
            <section
              aria-labelledby="tracking-form-title"
              className="mx-auto w-full max-w-[512px] rounded-[18px] border border-[#f2f2ef] bg-white p-6 shadow-[0_1px_3px_rgba(15,45,30,0.10)]"
            >
              <h2
                id="tracking-form-title"
                className="text-[18px] leading-7 font-bold text-[#052b24]"
              >
                Find your order
              </h2>
              <p className="mt-1 text-[14px] leading-[22px] text-[#626862]">
                Enter your order number and the mobile number you ordered with.
              </p>

              <form onSubmit={handleSearch} className="mt-[18px] grid gap-4">
                <div>
                  <label
                    htmlFor="tracking-order-number"
                    className="mb-1.5 block text-[14px] leading-5 font-semibold text-[#052b24]"
                  >
                    Order number <span className="text-[#b42318]">*</span>
                  </label>

                  <input
                    id="tracking-order-number"
                    type="text"
                    required
                    maxLength={50}
                    autoComplete="off"
                    aria-describedby="tracking-order-number-help"
                    placeholder="e.g. FL-261203-4827"
                    value={orderNumber}
                    onChange={(event) =>
                      setOrderNumber(event.target.value.toUpperCase())
                    }
                    className="block h-[42px] w-full rounded-xl border border-[#d8d8d8] bg-white px-[14px] text-[14px] text-[#052b24] outline-none placeholder:text-[#767676] focus:border-[#0b5e3b] focus:ring-2 focus:ring-[#0b5e3b]/10"
                  />

                  <p
                    id="tracking-order-number-help"
                    className="mt-1 text-[12px] leading-[18px] text-[#626862]"
                  >
                    It&apos;s on your order page and in the confirmation email.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="tracking-mobile-number"
                    className="mb-1.5 block text-[14px] leading-5 font-semibold text-[#052b24]"
                  >
                    Mobile number <span className="text-[#b42318]">*</span>
                  </label>

                  <input
                    id="tracking-mobile-number"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    required
                    maxLength={16}
                    pattern="[+]?[0-9]{8,15}"
                    placeholder="01XXXXXXXXX"
                    value={mobileNumber}
                    onChange={(event) => setMobileNumber(event.target.value)}
                    className="block h-[42px] w-full rounded-xl border border-[#d8d8d8] bg-white px-[14px] text-[14px] text-[#052b24] outline-none placeholder:text-[#767676] focus:border-[#0b5e3b] focus:ring-2 focus:ring-[#0b5e3b]/10"
                  />
                </div>

                <button
                  type="submit"
                  disabled={
                    !orderNumber.trim() || !mobileNumber.trim() || isSearching
                  }
                  className="flex h-10 w-full items-center justify-center gap-2 rounded-full bg-[#0b5e3b] text-[14px] font-semibold text-white transition enabled:hover:bg-[#064d34] disabled:cursor-not-allowed"
                >
                  {isSearching ? (
                    <>
                      <RefreshCw size={16} className="animate-spin" />
                      Checking Order...
                    </>
                  ) : (
                    "Track Order"
                  )}
                </button>
              </form>

              {searchedOrderNumber && trackingQuery.isError && (
                <div
                  role="alert"
                  className="mt-4 flex items-start gap-2 rounded-[12px] border border-red-100 bg-red-50 p-3"
                >
                  <XCircle size={18} className="mt-0.5 shrink-0 text-red-500" />
                  <div>
                    <p className="text-[13px] font-semibold text-red-600">
                      Order not found
                    </p>
                    <p className="mt-1 text-[12px] leading-5 text-red-500">
                      {getErrorMessage(trackingQuery.error)}
                    </p>
                    <p className="mt-1 text-[12px] text-red-500">
                      Please check your order number and mobile number.
                    </p>
                  </div>
                </div>
              )}

              <p className="mt-4 text-center text-[14px] leading-5 text-[#626862]">
                Signed in? Your orders are also in{" "}
                <Link
                  href="/my-orders"
                  className="font-semibold text-[#0b5e3b] hover:underline"
                >
                  My Orders
                </Link>
                .
              </p>
            </section>
          </div>
        </div>
      )}

      {order && (
        <div className="mx-auto w-full max-w-[1220px]">
          <section className="flex flex-wrap items-center justify-between gap-4 border-b border-[#dce8e0] bg-[#edf7f1] px-4 py-5 sm:px-6">
            <div>
              <h2 className="text-[22px] font-bold leading-8 tracking-tight text-[#052b24] sm:text-[26px]">
                Order {order.orderNumber}
              </h2>
              <p className="mt-1 text-[12px] text-[#73817b]">
                Placed {formatAdminDate(order.createdAt)}
              </p>
            </div>

            <span
              className={`rounded-full px-3 py-2 text-[12px] font-semibold ${
                isCancelled
                  ? "bg-red-100 text-red-700"
                  : order.orderStatus === "DELIVERED"
                    ? "bg-green-100 text-green-700"
                    : "bg-blue-100 text-blue-700"
              }`}
            >
              {statusLabels[order.orderStatus]}
            </span>
          </section>

          <div className="px-4 py-7 sm:px-6 sm:py-8">
            <section className="rounded-[17px] border border-[#edf0ec] bg-white p-5 shadow-sm sm:p-6">
              {isCancelled ? (
                <div className="flex items-center gap-3 rounded-xl bg-red-50 p-4">
                  <XCircle className="shrink-0 text-red-500" />

                  <div>
                    <p className="font-semibold text-red-700">
                      Order Cancelled
                    </p>
                    <p className="mt-1 text-xs text-red-600">
                      This order is no longer being processed.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-4 gap-1">
                  {steps.map((step, index) => {
                    const Icon = step.icon;
                    const completed = index <= currentStep;
                    const active = index === currentStep;

                    return (
                      <div
                        key={step.label}
                        className="relative flex flex-col items-center text-center"
                      >
                        {index > 0 && (
                          <div
                            className={`absolute right-1/2 top-[16px] h-[3px] w-full ${
                              index <= currentStep
                                ? "bg-[#08613f]"
                                : "bg-[#edf0ec]"
                            }`}
                          />
                        )}

                        <div
                          className={`relative z-10 flex h-[34px] w-[34px] items-center justify-center rounded-full ${
                            completed
                              ? "bg-[#08613f] text-white"
                              : "bg-[#f0f2ef] text-[#8b938e]"
                          }`}
                        >
                          <Icon size={17} />
                        </div>

                        <p
                          className={`mt-2 text-[10px] leading-4 sm:text-[12px] ${
                            active
                              ? "font-bold text-[#052b24]"
                              : completed
                                ? "font-medium text-[#08613f]"
                                : "text-[#73817b]"
                          }`}
                        >
                          {step.label}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="mt-6 flex flex-wrap gap-2 border-t border-[#edf0ec] pt-4">
                {phoneUrl && (
                  <a
                    href={phoneUrl}
                    className="flex h-[39px] items-center gap-2 rounded-full bg-[#08613f] px-5 text-[12px] font-semibold text-white"
                  >
                    <Phone size={15} />
                    Call Us
                  </a>
                )}

                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-[39px] items-center gap-2 rounded-full bg-[#20c96b] px-5 text-[12px] font-semibold text-white"
                  >
                    WhatsApp Us
                  </a>
                )}

                <Link
                  href="/foods"
                  className="flex h-[39px] items-center gap-2 rounded-full border border-[#d5ddd8] px-5 text-[12px] font-semibold text-[#052b24] transition hover:bg-[#f5f8f5]"
                >
                  <RefreshCw size={14} />
                  Order This Again
                </Link>
              </div>
            </section>

            <div className="mt-5 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
              <div className="space-y-5">
                <section className="rounded-[17px] border border-[#edf0ec] bg-white p-5 shadow-sm sm:p-6">
                  <h3 className="text-[16px] font-bold text-[#052b24]">
                    Your Food
                  </h3>

                  <div className="mt-5 space-y-4">
                    {order.orderItems.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-start justify-between gap-4 text-[13px]"
                      >
                        <div>
                          <p className="font-medium text-[#052b24]">
                            {item.quantity} × {item.productName}
                          </p>
                          <p className="mt-1 text-[11px] text-[#73817b]">
                            {formatAdminMoney(item.productPrice)} each
                          </p>
                        </div>

                        <p className="shrink-0 font-semibold text-[#052b24]">
                          {formatAdminMoney(item.subtotal)}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="rounded-[17px] border border-[#edf0ec] bg-white p-5 shadow-sm sm:p-6">
                  <h3 className="text-[16px] font-bold text-[#052b24]">
                    Delivery To
                  </h3>

                  <p className="mt-4 text-[13px] font-semibold text-[#052b24]">
                    {order.customerName} · {order.customerPhone}
                  </p>

                  <p className="mt-2 flex items-start gap-2 text-[13px] leading-6 text-[#73817b]">
                    <MapPin
                      size={16}
                      className="mt-1 shrink-0 text-[#08613f]"
                    />
                    {order.deliveryAddress}
                  </p>
                </section>
              </div>

              <aside className="rounded-[17px] border border-[#edf0ec] bg-white p-5 shadow-sm sm:p-6">
                <h3 className="text-[16px] font-bold text-[#052b24]">
                  Payment
                </h3>

                <div className="mt-5 space-y-3 text-[13px]">
                  <div className="flex justify-between gap-3">
                    <span className="text-[#73817b]">Paid by</span>
                    <span className="text-right font-medium text-[#052b24]">
                      {latestPayment?.paymentMethod === "CASH_ON_DELIVERY"
                        ? "Cash on Delivery"
                        : (latestPayment?.paymentMethod ?? "Not available")}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[#73817b]">Status</span>
                    <span
                      className={`rounded-full px-3 py-1 text-[10px] font-semibold ${
                        latestPayment?.paymentStatus === "PAID"
                          ? "bg-green-100 text-green-700"
                          : latestPayment?.paymentStatus === "FAILED"
                            ? "bg-red-100 text-red-700"
                            : latestPayment?.paymentStatus === "REFUNDED"
                              ? "bg-purple-100 text-purple-700"
                              : "bg-[#fff0a8] text-[#775d00]"
                      }`}
                    >
                      {latestPayment?.paymentStatus === "PENDING" &&
                      latestPayment.paymentMethod === "CASH_ON_DELIVERY"
                        ? "UNPAID"
                        : (latestPayment?.paymentStatus ?? "UNKNOWN")}
                    </span>
                  </div>

                  {latestPayment?.paidAt && (
                    <p className="text-right text-[11px] text-[#73817b]">
                      Paid on {formatAdminDate(latestPayment.paidAt)}
                    </p>
                  )}
                </div>

                <div className="my-4 h-px bg-[#edf0ec]" />

                <div className="space-y-3 text-[13px]">
                  <div className="flex justify-between gap-3">
                    <span className="text-[#73817b]">Subtotal</span>
                    <span>{formatAdminMoney(order.subtotal)}</span>
                  </div>

                  {Number(order.discountAmount) > 0 && (
                    <div className="flex justify-between gap-3">
                      <span className="text-[#73817b]">Discount</span>
                      <span className="text-green-700">
                        -{formatAdminMoney(order.discountAmount)}
                      </span>
                    </div>
                  )}

                  <div className="flex justify-between gap-3">
                    <span className="text-[#73817b]">Delivery</span>
                    <span>{formatAdminMoney(order.deliveryCharge)}</span>
                  </div>
                </div>

                <div className="my-4 h-px bg-[#edf0ec]" />

                <div className="flex items-center justify-between gap-3">
                  <span className="text-[15px] font-bold text-[#052b24]">
                    Total
                  </span>
                  <span className="text-[19px] font-bold text-[#052b24]">
                    {formatAdminMoney(order.totalAmount)}
                  </span>
                </div>

                {latestPayment?.paymentMethod === "CASH_ON_DELIVERY" &&
                  latestPayment.paymentStatus === "PENDING" && (
                    <div className="mt-4 rounded-[12px] bg-[#edf7f1] p-3 text-[12px] leading-5 text-[#52665b]">
                      Please keep{" "}
                      <strong>{formatAdminMoney(order.totalAmount)}</strong>{" "}
                      ready for the rider.
                    </div>
                  )}
              </aside>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#e5ebe6] pt-5">
              <p className="text-[11px] text-[#73817b]">
                Last updated: {formatAdminDate(order.updatedAt)}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={handleRefresh}
                  disabled={isSearching}
                  className="flex items-center gap-2 text-[12px] font-semibold text-[#08613f] disabled:opacity-50"
                >
                  <RefreshCw
                    size={14}
                    className={isSearching ? "animate-spin" : ""}
                  />
                  Refresh Status
                </button>

                <button
                  type="button"
                  onClick={handleNewSearch}
                  className="flex items-center gap-1 text-[12px] font-semibold text-[#08613f]"
                >
                  <ArrowLeft size={14} />
                  Track Another Order
                </button>
              </div>
            </div>

            {!isCancelled && order.orderStatus !== "DELIVERED" && (
              <p className="mt-3 text-center text-[11px] text-[#73817b]">
                Order status updates automatically every 15 seconds.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
