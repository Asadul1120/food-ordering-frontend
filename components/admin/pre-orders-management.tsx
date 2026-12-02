
"use client";

import { useState } from "react";

import {
  Plus,
  Pencil,
  Trash2,
  RefreshCw,
  Users,
  X,
  Eye,
} from "lucide-react";

import { toast } from "sonner";

import AdminPreOrderForm from "@/components/form/admin-pre-order-form";

import {
  useAdminPreOrderEvents,
  usePreOrderEventActions,
  usePreOrderEventReservations,
} from "@/hooks/pre-order.hook";

import type {
  PreOrderEvent,
  PreOrderEventStatus,
} from "@/types/pre-order.type";

import {
  formatAdminDate,
  formatAdminMoney,
} from "@/lib/admin";

import { getErrorMessage } from "@/lib/utils";

const statusClasses: Record<string, string> = {
  DRAFT: "bg-gray-100 text-gray-700",
  ACTIVE: "bg-green-100 text-green-700",
  PAUSED: "bg-amber-100 text-amber-700",
  CANCELLED: "bg-red-100 text-red-700",
  COMPLETED: "bg-blue-100 text-blue-700",
};

function getNextStatus(
  status: PreOrderEventStatus,
): PreOrderEventStatus | null {
  if (status === "DRAFT" || status === "PAUSED") {
    return "ACTIVE";
  }

  if (status === "ACTIVE") {
    return "PAUSED";
  }

  return null;
}

export default function PreOrdersManagement() {
  const eventsQuery = useAdminPreOrderEvents();

  const actions = usePreOrderEventActions();

  const events = eventsQuery.data?.data ?? [];

  const [formOpen, setFormOpen] = useState(false);

  const [editingEvent, setEditingEvent] =
    useState<PreOrderEvent | null>(null);

  const [selectedEventId, setSelectedEventId] =
    useState("");

  const [busyId, setBusyId] = useState<string | null>(null);

  const reservationsQuery =
    usePreOrderEventReservations(selectedEventId);

  const reservations =
    reservationsQuery.data?.data ?? [];

  // Open create form
  const handleCreate = () => {
    setEditingEvent(null);
    setFormOpen(true);
  };

  // Open edit form
  const handleEdit = (event: PreOrderEvent) => {
    setEditingEvent(event);
    setFormOpen(true);
  };

  // Close form
  const handleCloseForm = () => {
    setFormOpen(false);
    setEditingEvent(null);
  };

  // Change event status
  const handleStatusChange = async (
    event: PreOrderEvent,
    status: PreOrderEventStatus,
  ) => {
    setBusyId(event.id);

    try {
      await actions.updateStatus.mutateAsync({
        id: event.id,
        status,
      });

      toast.success(`Event status changed to ${status}`);
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setBusyId(null);
    }
  };

  // Delete event
  const handleDelete = async (event: PreOrderEvent) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${event.title}"?`,
    );

    if (!confirmed) return;

    setBusyId(event.id);

    try {
      await actions.deleteEvent.mutateAsync(event.id);

      toast.success("Event deleted successfully");

      if (selectedEventId === event.id) {
        setSelectedEventId("");
      }
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-6">

      {/* Event List Card */}
      <section className="overflow-hidden rounded-[20px] border border-[#e9eee9] bg-white shadow-sm">

        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#edf0ec] p-5 sm:p-6">
          <div>
            <h2 className="text-xl font-bold text-[#052b24]">
              All Pre-order Events
            </h2>

            <p className="mt-1 text-xs text-[#73817b]">
              Create and manage limited food reservation events.
            </p>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => void eventsQuery.refetch()}
              disabled={eventsQuery.isFetching}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d5ddd8] disabled:opacity-50"
            >
              <RefreshCw
                size={16}
                className={
                  eventsQuery.isFetching ? "animate-spin" : ""
                }
              />
            </button>

            <button
              type="button"
              onClick={handleCreate}
              className="flex h-10 items-center gap-2 rounded-full bg-[#ffcc00] px-5 text-sm font-semibold text-[#052b24]"
            >
              <Plus size={16} />
              Create Event
            </button>
          </div>
        </div>

        {/* Loading */}
        {eventsQuery.isPending && (
          <p className="p-10 text-center text-sm text-[#73817b]">
            Loading events...
          </p>
        )}

        {/* Error */}
        {eventsQuery.isError && (
          <div className="p-10 text-center text-sm text-red-600">
            <p>{getErrorMessage(eventsQuery.error)}</p>

            <button
              type="button"
              onClick={() => void eventsQuery.refetch()}
              className="mt-3 underline"
            >
              Try again
            </button>
          </div>
        )}

        {/* Empty */}
        {eventsQuery.isSuccess && events.length === 0 && (
          <div className="p-10 text-center">
            <p className="font-semibold">No events created yet.</p>

            <p className="mt-2 text-sm text-[#73817b]">
              Create your first pre-order event.
            </p>
          </div>
        )}

        {/* Event Table */}
        {!eventsQuery.isError &&
          !eventsQuery.isPending &&
          events.length > 0 && (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1050px] text-left text-sm">

                <thead className="bg-[#f8faf7] text-xs text-[#73817b]">
                  <tr>
                    <th className="px-5 py-4">Event</th>
                    <th className="px-5 py-4">Price</th>
                    <th className="px-5 py-4">Cooking Date</th>
                    <th className="px-5 py-4">Capacity</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#edf0ec]">
                  {events.map((event) => {
                    const available =
                      event.availableQuantity ??
                      event.maxQuantity - event.reservedQuantity;

                    const nextStatus = getNextStatus(event.status);

                    return (
                      <tr key={event.id}>
                        <td className="px-5 py-4">
                          <p className="font-semibold text-[#052b24]">
                            {event.title}
                          </p>

                          <p className="mt-1 text-xs text-[#73817b]">
                            {event.product.name}
                          </p>
                        </td>

                        <td className="px-5 py-4 font-medium">
                          {formatAdminMoney(event.price)}
                        </td>

                        <td className="px-5 py-4">
                          <p>{formatAdminDate(event.cookingDate)}</p>

                          <p className="mt-1 text-xs text-[#73817b]">
                            Closes: {formatAdminDate(event.bookingClosesAt)}
                          </p>
                        </td>

                        <td className="px-5 py-4">
                          <p className="font-semibold">
                            {event.reservedQuantity}/{event.maxQuantity}
                          </p>

                          <p className="mt-1 text-xs text-[#73817b]">
                            {available} remaining
                          </p>
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                              statusClasses[event.status] ??
                              "bg-gray-100 text-gray-700"
                            }`}
                          >
                            {event.status}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex flex-wrap items-center gap-2">

                            {/* Reservations */}
                            <button
                              type="button"
                              title="View reservations"
                              onClick={() =>
                                setSelectedEventId(
                                  selectedEventId === event.id
                                    ? ""
                                    : event.id,
                                )
                              }
                              className="rounded-lg border border-[#d5ddd8] p-2 text-[#08613f]"
                            >
                              <Users size={16} />
                            </button>

                            {/* Edit */}
                            <button
                              type="button"
                              title="Edit event"
                              onClick={() => handleEdit(event)}
                              className="rounded-lg border border-[#d5ddd8] p-2"
                            >
                              <Pencil size={16} />
                            </button>

                            {/* Activate / Pause */}
                            {nextStatus && (
                              <button
                                type="button"
                                disabled={busyId === event.id}
                                onClick={() =>
                                  void handleStatusChange(
                                    event,
                                    nextStatus,
                                  )
                                }
                                className="rounded-lg bg-[#eaf5ee] px-3 py-2 text-xs font-semibold text-[#08613f] disabled:opacity-50"
                              >
                                {nextStatus === "ACTIVE"
                                  ? "Activate"
                                  : "Pause"}
                              </button>
                            )}

                            {/* Cancel Event */}
                            {(event.status === "ACTIVE" ||
                              event.status === "PAUSED" ||
                              event.status === "DRAFT") && (
                              <button
                                type="button"
                                disabled={busyId === event.id}
                                onClick={() => {
                                  if (
                                    window.confirm(
                                      `Cancel "${event.title}"?`,
                                    )
                                  ) {
                                    void handleStatusChange(
                                      event,
                                      "CANCELLED",
                                    );
                                  }
                                }}
                                className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 disabled:opacity-50"
                              >
                                Cancel
                              </button>
                            )}

                            {/* Delete */}
                            <button
                              type="button"
                              title="Delete event"
                              disabled={busyId === event.id}
                              onClick={() => void handleDelete(event)}
                              className="rounded-lg border border-red-100 p-2 text-red-500 disabled:opacity-50"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
      </section>

      {/* Reservation Details */}
      {selectedEventId && (
        <section className="overflow-hidden rounded-[20px] border border-[#e9eee9] bg-white shadow-sm">

          <div className="flex items-center justify-between border-b border-[#edf0ec] p-5">
            <div>
              <h2 className="text-lg font-bold">
                Event Reservations
              </h2>

              <p className="mt-1 text-xs text-[#73817b]">
                Customer and guest reservations.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setSelectedEventId("")}
              aria-label="Close reservations"
              className="rounded-full border p-2"
            >
              <X size={17} />
            </button>
          </div>

          {reservationsQuery.isPending && (
            <p className="p-8 text-center text-sm">
              Loading reservations...
            </p>
          )}

          {reservationsQuery.isError && (
            <p role="alert" className="p-8 text-center text-sm text-red-600">
              {getErrorMessage(reservationsQuery.error)}
            </p>
          )}

          {reservationsQuery.isSuccess &&
            reservations.length === 0 && (
              <p className="p-8 text-center text-sm text-[#73817b]">
                No reservations yet.
              </p>
            )}

          {reservationsQuery.isSuccess &&
            reservations.length > 0 && (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[850px] text-left text-sm">
                  <thead className="bg-[#f8faf7] text-xs text-[#73817b]">
                    <tr>
                      <th className="px-5 py-4">Order Number</th>
                      <th className="px-5 py-4">Customer</th>
                      <th className="px-5 py-4">Phone</th>
                      <th className="px-5 py-4">Quantity</th>
                      <th className="px-5 py-4">Total</th>
                      <th className="px-5 py-4">Payment</th>
                      <th className="px-5 py-4">Status</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-[#edf0ec]">
                    {reservations.map((reservation) => {
                      const quantity = reservation.orderItems.reduce(
                        (total, item) => total + item.quantity,
                        0,
                      );

                      const payment = reservation.payments[0];

                      return (
                        <tr key={reservation.id}>
                          <td className="px-5 py-4 font-semibold">
                            {reservation.orderNumber}
                          </td>

                          <td className="px-5 py-4">
                            {reservation.customerName}

                            <p className="mt-1 text-xs text-[#73817b]">
                              {reservation.userId
                                ? "Registered Customer"
                                : "Guest"}
                            </p>
                          </td>

                          <td className="px-5 py-4">
                            {reservation.customerPhone}
                          </td>

                          <td className="px-5 py-4">
                            {quantity}
                          </td>

                          <td className="px-5 py-4 font-semibold">
                            {formatAdminMoney(reservation.totalAmount)}
                          </td>

                          <td className="px-5 py-4">
                            {payment?.paymentMethod ?? "—"}

                            <p className="mt-1 text-xs text-[#73817b]">
                              {payment?.paymentStatus ?? "—"}
                            </p>
                          </td>

                          <td className="px-5 py-4">
                            {reservation.orderStatus}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
        </section>
      )}

      {/* Create / Edit Modal */}
      {formOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-auto w-full max-w-2xl rounded-[20px] bg-white p-5 shadow-2xl sm:p-7">

            <div className="mb-6 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-[#052b24]">
                  {editingEvent ? "Edit Pre-order Event" : "Create Pre-order Event"}
                </h2>

                <p className="mt-1 text-xs text-[#73817b]">
                  Configure event details and reservation capacity.
                </p>
              </div>

              <button
                type="button"
                onClick={handleCloseForm}
                aria-label="Close form"
                className="rounded-full border p-2"
              >
                <X size={18} />
              </button>
            </div>

            <AdminPreOrderForm
              key={editingEvent?.id ?? "new"}
              event={editingEvent}
              onClose={handleCloseForm}
              onSaved={handleCloseForm}
            />
          </div>
        </div>
      )}
    </div>
  );
}
