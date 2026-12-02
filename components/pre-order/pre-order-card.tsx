
import Image from "next/image";
import { CalendarDays, Clock3, Users } from "lucide-react";

import type { PreOrderEvent } from "@/types/pre-order.type";

import { formatAdminDate, formatAdminMoney } from "@/lib/admin";

interface Props {
  event: PreOrderEvent;
  onReserve: (event: PreOrderEvent) => void;
}

const getBookingLabel = (status: string) => {
  switch (status) {
    case "OPEN":
      return "Booking Open";

    case "UPCOMING":
      return "Coming Soon";

    case "SOLD_OUT":
      return "Sold Out";

    case "CLOSED":
      return "Booking Closed";

    case "PAUSED":
      return "Temporarily Paused";

    case "CANCELLED":
      return "Cancelled";

    case "COMPLETED":
      return "Completed";

    default:
      return status;
  }
};

export default function PreOrderCard({
  event,
  onReserve,
}: Props) {
  const availableQuantity =
    event.availableQuantity ??
    Math.max(0, event.maxQuantity - event.reservedQuantity);

  const bookingStatus = event.bookingStatus ?? event.status;

  const isOpen =
    bookingStatus === "OPEN" && availableQuantity > 0;

  const progress =
    event.maxQuantity > 0
      ? Math.min(
          100,
          (event.reservedQuantity / event.maxQuantity) * 100,
        )
      : 0;

  return (
    <article className="overflow-hidden rounded-[22px] border border-[#e8e9df] bg-[#17271d] shadow-sm">
      <div className="grid md:grid-cols-[1.15fr_1fr]">

        {/* Food Image */}
        <div className="relative min-h-[270px] md:min-h-[390px]">
          {event.product.imageUrl ? (
            <Image
              src={event.product.imageUrl}
              alt={event.title}
              fill
              sizes="(max-width: 768px) 100vw, 55vw"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full min-h-[270px] items-center justify-center bg-[#e9e5d9] text-[#17271d]">
              Food image unavailable
            </div>
          )}

          {/* Cooking Date */}
          <div className="absolute bottom-4 left-4 rounded-2xl bg-[#f6eddd] px-5 py-3 shadow-md">
            <p className="text-[10px] font-semibold uppercase tracking-[2px] text-[#a45a40]">
              Cooking On
            </p>

            <p className="mt-1 text-xl font-bold text-[#17271d]">
              {new Intl.DateTimeFormat("en-GB", {
                weekday: "short",
                day: "numeric",
                month: "short",
                timeZone: "Asia/Dhaka",
              }).format(new Date(event.cookingDate))}
            </p>
          </div>
        </div>

        {/* Event Information */}
        <div className="flex flex-col justify-between gap-5 p-5 text-[#f5f0e5] sm:p-7">

          <div>
            {/* Booking Deadline */}
            <p className="text-[10px] font-semibold uppercase tracking-[2px] text-[#d9a65a]">
              Pre-order Event · Closes{" "}
              {formatAdminDate(event.bookingClosesAt)}
            </p>

            {/* Event Title */}
            <h2 className="mt-3 text-2xl font-bold leading-tight sm:text-[30px]">
              {event.title}
            </h2>

            {/* Description */}
            {event.description && (
              <p className="mt-3 text-[13px] leading-6 text-white/65">
                {event.description}
              </p>
            )}

            {/* Included Items */}
            <ul className="mt-5 space-y-2">
              {event.includedItems.map((item, index) => (
                <li
                  key={`${item}-${index}`}
                  className="flex items-start gap-3 text-[13px] text-white/85"
                >
                  <span className="mt-[7px] h-[5px] w-[11px] shrink-0 rounded-full bg-[#bd4935]" />

                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            {/* Capacity Progress */}
            <div className="mb-3">
              <div className="mb-2 flex items-center justify-between gap-2 text-[11px]">
                <span className="text-white/65">
                  {event.reservedQuantity} of {event.maxQuantity} reserved
                </span>

                <span className="font-semibold text-[#e9b85e]">
                  {availableQuantity} left
                </span>
              </div>

              <div
                className="h-[8px] overflow-hidden rounded-full bg-white/15"
                role="progressbar"
                aria-valuenow={Math.round(progress)}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Event reservation progress"
              >
                <div
                  className="h-full rounded-full bg-[#e6aa39] transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Date and Serving Information */}
            <div className="mb-4 flex flex-wrap gap-4 text-[11px] text-white/65">
              <span className="flex items-center gap-1.5">
                <CalendarDays size={14} />

                {formatAdminDate(event.cookingDate)}
              </span>

              <span className="flex items-center gap-1.5">
                <Users size={14} />

                Serves {event.servesCount}
              </span>

              <span className="flex items-center gap-1.5">
                <Clock3 size={14} />

                {getBookingLabel(bookingStatus)}
              </span>
            </div>

            {/* Price and Reserve Button */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4">
              <div>
                <p className="text-2xl font-bold">
                  {formatAdminMoney(event.price)}
                </p>

                <p className="mt-1 text-[10px] text-white/55">
                  Per feast box
                </p>
              </div>

              <button
                type="button"
                onClick={() => onReserve(event)}
                disabled={!isOpen}
                className="rounded-full bg-[#bd4935] px-6 py-3 text-[13px] font-semibold text-white transition hover:bg-[#a93c2a] disabled:cursor-not-allowed disabled:bg-white/15 disabled:text-white/50"
              >
                {isOpen ? "Reserve my portion" : getBookingLabel(bookingStatus)}
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
