"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  CalendarDays,
  Clock3,
  Users,
  Sparkles,
  RefreshCw,
} from "lucide-react";

import { usePreOrderEvents } from "@/hooks/pre-order.hook";
import type { PreOrderEvent } from "@/types/pre-order.type";
import { formatAdminDate, formatAdminMoney } from "@/lib/admin";
import { getErrorMessage } from "@/lib/utils";
import PreOrderReservationModal from "@/components/pre-order/pre-order-reservation-modal";

function getBookingLabel(status: string) {
  switch (status) {
    case "OPEN":
      return "Booking Open";
    case "UPCOMING":
      return "Coming Soon";
    case "SOLD_OUT":
      return "Sold Out";
    case "CLOSED":
      return "Booking Closed";
    default:
      return status;
  }
}

export default function PreOrderFeastEvents() {
  const eventsQuery = usePreOrderEvents();

  const [selectedEvent, setSelectedEvent] = useState<PreOrderEvent | null>(
    null,
  );

  const events = eventsQuery.data?.data ?? [];

  // Homepage-এ শুধু একটি available event দেখানো হবে
  const featuredEvents = events
    .filter((event) => {
      const status = event.bookingStatus ?? event.status;

      return !["CLOSED", "CANCELLED", "COMPLETED", "PAUSED"].includes(status);
    })
    .slice(0, 1);

  return (
    <section className="bg-[#f7f5ed] px-4 py-16 sm:px-6 lg:py-20">
      <div className="mx-auto max-w-[1220px]">
        {/* Section Heading */}
        <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#cfe3d7] bg-[#e8f4ed] px-4 py-2 text-[11px] font-bold uppercase tracking-[1.5px] text-[#075b3d]">
              Special Food Events
            </div>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#03291c] sm:text-4xl">
              Pre-order Feast <span className="text-[#08613f]">Events</span>
            </h2>

            <p className="mt-3 max-w-[580px] text-sm leading-7 text-[#64756d]">
              Make every occasion memorable with our specially prepared feast
              boxes. Book your favourite food in advance and celebrate with Side
              Kitchen.
            </p>
          </div>

          <Link
            href="/pre-orders"
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 self-start rounded-full border border-[#08613f] px-6 text-sm font-bold text-[#08613f] transition hover:bg-[#08613f] hover:text-white sm:self-auto"
          >
            View All Events
            <ArrowRight size={17} />
          </Link>
        </div>

        {/* Loading State */}
        {eventsQuery.isPending && (
          <div className="w-full overflow-hidden rounded-[24px] border border-[#dce8e0] bg-white p-3">
            <div className="aspect-[2/1] animate-pulse rounded-[18px] bg-[#e7efe9]" />

            <div className="mt-5 h-6 w-3/4 animate-pulse rounded bg-[#e7efe9]" />

            <div className="mt-3 h-4 w-full animate-pulse rounded bg-[#e7efe9]" />

            <div className="mt-5 h-11 animate-pulse rounded-full bg-[#e7efe9]" />
          </div>
        )}

        {/* Error State */}
        {eventsQuery.isError && (
          <div className="rounded-[22px] border border-[#dce8e0] bg-white px-5 py-12 text-center">
            <p className="text-sm text-[#08613f]">
              {getErrorMessage(eventsQuery.error)}
            </p>

            <button
              type="button"
              onClick={() => void eventsQuery.refetch()}
              disabled={eventsQuery.isFetching}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#075b3d] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#043f2b] disabled:opacity-50"
            >
              <RefreshCw
                size={15}
                className={eventsQuery.isFetching ? "animate-spin" : ""}
              />
              Try Again
            </button>
          </div>
        )}

        {/* Full Width Event Card */}
        {!eventsQuery.isPending &&
          !eventsQuery.isError &&
          featuredEvents.length > 0 && (
            <div className="grid w-full gap-6">
              {featuredEvents.map((event) => {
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
                  <article
                    key={event.id}
                    className="group w-full overflow-hidden rounded-[24px] border border-[#dce8e0] bg-white shadow-[0_5px_25px_rgba(3,31,20,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_40px_rgba(3,31,20,0.13)] lg:grid lg:grid-cols-[1.15fr_1fr]"
                  >
                    {/* Event Image */}
                    <div className="relative min-h-[260px] overflow-hidden bg-[#e9f2ec] sm:min-h-[340px] lg:min-h-[460px]">
                      {event.product.imageUrl ? (
                        <Image
                          src={event.product.imageUrl}
                          alt={event.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 55vw"
                          className="object-cover transition duration-700 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-sm text-[#08613f]">
                          Food image unavailable
                        </div>
                      )}

                      {/* Image Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#03291c]/70 via-transparent to-transparent" />

                      {/* Event Badge */}
                      <div className="absolute left-5 top-5">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fff8d9] px-3 py-2 text-[10px] font-bold uppercase tracking-wide text-[#075b3d] shadow-sm">
                          <Sparkles size={12} />
                          Special Feast
                        </span>
                      </div>

                      {/* Booking Status */}
                      <div className="absolute right-5 top-5">
                        <span
                          className={`rounded-full px-3 py-2 text-[10px] font-bold shadow-sm ${
                            isOpen
                              ? "bg-[#e7f5eb] text-[#236b45]"
                              : "bg-white text-[#075b3d]"
                          }`}
                        >
                          {getBookingLabel(bookingStatus)}
                        </span>
                      </div>

                      {/* Cooking Date */}
                      <div className="absolute bottom-5 left-5">
                        <div className="flex items-center gap-2 rounded-xl bg-white/95 px-3 py-2.5 shadow-md">
                          <CalendarDays size={17} className="text-[#08613f]" />

                          <div>
                            <p className="text-[9px] font-semibold uppercase tracking-wider text-[#75837b]">
                              Cooking Date
                            </p>

                            <p className="text-xs font-bold text-[#03291c]">
                              {formatAdminDate(event.cookingDate)}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Event Content */}
                    <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
                      <h3 className="text-2xl font-bold leading-8 text-[#03291c] transition group-hover:text-[#08613f] sm:text-3xl">
                        {event.title}
                      </h3>

                      <p className="mt-3 max-w-xl text-sm leading-7 text-[#6e7d75]">
                        {event.description ||
                          "Enjoy our specially prepared feast with delicious food from Side Kitchen."}
                      </p>

                      {/* Included Items */}
                      <div className="mt-6">
                        <p className="mb-3 text-[10px] font-bold uppercase tracking-[1.5px] text-[#08613f]">
                          What&apos;s Included
                        </p>

                        <ul className="grid gap-2 sm:grid-cols-2">
                          {event.includedItems
                            .slice(0, 6)
                            .map((item, index) => (
                              <li
                                key={`${item}-${index}`}
                                className="flex items-center gap-2 text-sm text-[#53645b]"
                              >
                                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#d9b51f]" />
                                {item}
                              </li>
                            ))}
                        </ul>

                        {event.includedItems.length > 6 && (
                          <p className="mt-2 text-xs font-semibold text-[#08613f]">
                            +{event.includedItems.length - 6} more items
                          </p>
                        )}
                      </div>

                      {/* Event Details */}
                      <div className="mt-6 flex flex-wrap items-center gap-5 border-y border-[#dce8e0] py-4">
                        <div className="flex items-center gap-2 text-sm text-[#64756d]">
                          <Users size={16} className="text-[#08613f]" />
                          Serves {event.servesCount}
                        </div>

                        <div className="flex items-center gap-2 text-sm text-[#64756d]">
                          <Clock3 size={16} className="text-[#08613f]" />
                          Closes {formatAdminDate(event.bookingClosesAt)}
                        </div>
                      </div>

                      {/* Reservation Progress */}
                      <div className="mt-5">
                        <div className="mb-2 flex items-center justify-between text-xs">
                          <span className="text-[#6e7d75]">
                            {event.reservedQuantity} / {event.maxQuantity}{" "}
                            portions reserved
                          </span>

                          <span className="font-bold text-[#08613f]">
                            {availableQuantity} left
                          </span>
                        </div>

                        <div
                          className="h-2 overflow-hidden rounded-full bg-[#e7efe9]"
                          role="progressbar"
                          aria-valuenow={Math.round(progress)}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-label="Event reservation progress"
                        >
                          <div
                            className="h-full rounded-full bg-[#08613f] transition-all"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      </div>

                      {/* Price and Button */}
                      <div className="mt-7 flex flex-wrap items-end justify-between gap-4">
                        <div>
                          <p className="text-[10px] font-medium text-[#7c8981]">
                            Starting from
                          </p>

                          <p className="mt-1 text-3xl font-extrabold text-[#03291c]">
                            {formatAdminMoney(event.price)}
                          </p>

                          <p className="text-[10px] text-[#7c8981]">
                            Per feast box
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => setSelectedEvent(event)}
                          disabled={!isOpen}
                          className="inline-flex items-center gap-2 rounded-full bg-[#075b3d] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#043f2b] disabled:cursor-not-allowed disabled:bg-[#dfe8e2] disabled:text-[#6e7d75]"
                        >
                          {isOpen
                            ? "Reserve Now"
                            : getBookingLabel(bookingStatus)}

                          {isOpen && <ArrowRight size={16} />}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

        {/* Empty State */}
        {eventsQuery.isSuccess && featuredEvents.length === 0 && (
          <div className="rounded-[22px] border border-[#dce8e0] bg-white px-5 py-14 text-center">
            <CalendarDays size={40} className="mx-auto text-[#08613f]" />

            <h3 className="mt-4 text-xl font-bold text-[#03291c]">
              New Feasts Coming Soon!
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#6e7d75]">
              We are preparing something delicious for your next special
              occasion. Please check back soon.
            </p>

            <Link
              href="/pre-orders"
              className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#08613f]"
            >
              Explore Pre-order Events
              <ArrowRight size={16} />
            </Link>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="relative mt-10 overflow-hidden rounded-[23px] bg-[#064a32] px-6 py-8 text-white sm:px-10">
          <div className="relative z-10 flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#ffdf5b]">
                Make Your Occasion Special
              </p>

              <h3 className="mt-2 text-2xl font-extrabold sm:text-3xl">
                Planning a Special Event?
              </h3>

              <p className="mt-2 max-w-lg text-sm leading-6 text-white/75">
                Explore our special feast options and reserve your favourite
                food before the booking deadline.
              </p>
            </div>

            <Link
              href="/pre-orders"
              className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-[#ffcc00] px-7 text-sm font-bold text-[#03291c] transition hover:bg-[#ffdb3d]"
            >
              Explore All Events
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border-[35px] border-white/5" />
        </div>

        {/* Reservation Modal */}
        {selectedEvent && (
          <PreOrderReservationModal
            key={selectedEvent.id}
            event={selectedEvent}
            onClose={() => setSelectedEvent(null)}
          />
        )}
      </div>
    </section>
  );
}
