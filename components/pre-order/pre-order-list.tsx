
"use client";

import { useState } from "react";
import { CalendarDays, RefreshCw } from "lucide-react";

import { usePreOrderEvents } from "@/hooks/pre-order.hook";

import { getErrorMessage } from "@/lib/utils";

import type { PreOrderEvent } from "@/types/pre-order.type";

import PreOrderCard from "./pre-order-card";
import PreOrderReservationModal from "./pre-order-reservation-modal";

export default function PreOrderList() {
  const eventsQuery = usePreOrderEvents();

  const [selectedEvent, setSelectedEvent] =
    useState<PreOrderEvent | null>(null);

  const events = eventsQuery.data?.data ?? [];

  return (
    <div className="min-h-screen bg-[#faf7f0] px-4 py-10 sm:py-14">
      <div className="mx-auto max-w-[1100px]">

        {/* Page Heading */}
        <div className="mb-9 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#e9f1e9] px-4 py-2 text-xs font-semibold text-[#08613f]">
            <CalendarDays size={15} />
            SPECIAL FOOD EVENTS
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#052b24] sm:text-4xl">
            Pre-order Feast Events
          </h1>

          <p className="mx-auto mt-3 max-w-[600px] text-sm leading-6 text-[#73817b]">
            Reserve your favourite special meals in advance.
            Limited portions are available for each event.
          </p>
        </div>

        {/* Refresh */}
        <div className="mb-5 flex justify-end">
          <button
            type="button"
            onClick={() => void eventsQuery.refetch()}
            disabled={eventsQuery.isFetching}
            className="flex items-center gap-2 rounded-full border border-[#d5ddd8] bg-white px-4 py-2 text-xs font-semibold text-[#052b24] disabled:opacity-50"
          >
            <RefreshCw
              size={14}
              className={
                eventsQuery.isFetching ? "animate-spin" : ""
              }
            />

            Refresh Events
          </button>
        </div>

        {/* Loading */}
        {eventsQuery.isPending && (
          <div className="rounded-2xl bg-white p-12 text-center text-sm text-[#73817b]">
            Loading pre-order events...
          </div>
        )}

        {/* Error */}
        {eventsQuery.isError && (
          <div
            role="alert"
            className="rounded-2xl bg-white p-10 text-center"
          >
            <p className="text-sm text-red-600">
              {getErrorMessage(eventsQuery.error)}
            </p>

            <button
              type="button"
              onClick={() => void eventsQuery.refetch()}
              className="mt-4 text-sm font-semibold text-[#08613f] underline"
            >
              Try again
            </button>
          </div>
        )}

        {/* Event List */}
        {!eventsQuery.isPending &&
          !eventsQuery.isError &&
          events.length > 0 && (
            <div className="space-y-7">
              {events.map((event) => (
                <PreOrderCard
                  key={event.id}
                  event={event}
                  onReserve={setSelectedEvent}
                />
              ))}
            </div>
          )}

        {/* Empty */}
        {eventsQuery.isSuccess && events.length === 0 && (
          <div className="rounded-2xl border border-[#edf0ec] bg-white p-12 text-center">
            <CalendarDays
              size={35}
              className="mx-auto text-[#08613f]"
            />

            <h2 className="mt-4 text-lg font-bold text-[#052b24]">
              No upcoming events
            </h2>

            <p className="mt-2 text-sm text-[#73817b]">
              There are no pre-order events available right now.
              Please check again later.
            </p>
          </div>
        )}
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
  );
}
