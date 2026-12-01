"use client";

import { toast } from "sonner";
import { Trash2 } from "lucide-react";

import { useGetMe } from "@/hooks/auth.hook";
import { useAdminOrderActions } from "@/hooks/admin.hook";

import { nextOrderStatus, statusLabels } from "@/lib/admin";

import { getErrorMessage } from "@/lib/utils";

import type { AdminOrder } from "@/types/admin.type";

type OrderActionsProps = {
  order: AdminOrder;
  onView: () => void;
  onDelete: () => void;
  allowCancel?: boolean;
  isDeleting?: boolean;
};

export default function OrderActions({
  order,
  onView,
  onDelete,
  allowCancel = true,
  isDeleting = false,
}: OrderActionsProps) {
  // Get current user
  const userQuery = useGetMe();

  const user = userQuery.data?.data;

  const isAdmin = user?.role === "ADMIN";

  const isStaff = user?.role === "STAFF";

  const canManageOrders = isAdmin || isStaff;

  // Existing order action hooks
  const { updateStatus, cancelOrder } =
    useAdminOrderActions();

  // Get next order status
  const nextStatus = nextOrderStatus[order.orderStatus];

  // Check mutation loading
  const isBusy =
    updateStatus.isPending ||
    cancelOrder.isPending ||
    isDeleting;

  // Check successful payment
  const hasPaidPayment = order.payments.some(
    (payment) => payment.paymentStatus === "PAID",
  );

  // Check bKash payment
  const hasBkashPayment = order.payments.some(
    (payment) => payment.paymentMethod === "BKASH",
  );

  // Check pending bKash payment
  const hasPendingBkash = order.payments.some(
    (payment) =>
      payment.paymentMethod === "BKASH" &&
      payment.paymentStatus === "PENDING",
  );

  // Check if all bKash attempts failed
  const allBkashFailed =
    order.payments.length > 0 &&
    order.payments.every(
      (payment) =>
        payment.paymentMethod === "BKASH" &&
        payment.paymentStatus === "FAILED",
    );

  // Check payment before confirming order
  const isWaitingForPayment =
    nextStatus === "CONFIRMED" &&
    hasBkashPayment &&
    !hasPaidPayment &&
    !(isAdmin && hasPendingBkash) &&
    !allBkashFailed;

  // Only admin can confirm delivery
  // for pending bKash payment
  const requiresAdminDelivery =
    isStaff &&
    nextStatus === "DELIVERED" &&
    hasPendingBkash &&
    !hasPaidPayment;

  // Check whether order status can be updated
  const canUpdateStatus =
    canManageOrders &&
    !!nextStatus &&
    !isWaitingForPayment &&
    !requiresAdminDelivery;

  // Only admin can cancel unpaid orders
  const canCancel =
    isAdmin &&
    allowCancel &&
    ["PENDING", "CONFIRMED", "PREPARING", "READY"].includes(
      order.orderStatus,
    ) &&
    !hasPaidPayment;

  // Check delete permission
  const canDelete =
    isAdmin ||
    (isStaff && order.orderStatus === "CANCELLED");

  // Update order status
  const handleUpdate = async () => {
    if (!nextStatus || !canUpdateStatus || isBusy) return;

    try {
      const response = await updateStatus.mutateAsync({
        id: order.id,
        orderStatus: nextStatus,
      });

      toast.success(response.message);
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  // Cancel order
  const handleCancel = async () => {
    if (!canCancel || isBusy) return;

    const confirmed = window.confirm(
      `Cancel order ${order.orderNumber}?`,
    );

    if (!confirmed) return;

    try {
      const response = await cancelOrder.mutateAsync(
        order.id,
      );

      toast.success(response.message);
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      {/* Order Details */}
      <button
        type="button"
        onClick={onView}
        className="rounded-full border border-[#d5ddd8] px-3 py-1.5 text-xs"
      >
        Details
      </button>

      {/* Update Order Status */}
      {nextStatus && canUpdateStatus && (
        <button
          type="button"
          disabled={isBusy}
          onClick={handleUpdate}
          className="rounded-full bg-[#08613f] px-3 py-1.5 text-xs text-white disabled:opacity-50"
        >
          {updateStatus.isPending
            ? "Updating..."
            : `Mark ${statusLabels[nextStatus]}`}
        </button>
      )}

      {/* Waiting for bKash Payment */}
      {canManageOrders && isWaitingForPayment && (
        <span className="rounded-full bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-700">
          Waiting for payment
        </span>
      )}

      {/* Admin Delivery Confirmation Required */}
      {requiresAdminDelivery && (
        <span className="rounded-full bg-orange-50 px-3 py-1.5 text-xs font-medium text-orange-700">
          Admin confirmation required
        </span>
      )}

      {/* Cancel Order */}
      {canCancel && (
        <button
          type="button"
          disabled={isBusy}
          onClick={handleCancel}
          className="rounded-full bg-red-50 px-3 py-1.5 text-xs text-red-600 disabled:opacity-50"
        >
          {cancelOrder.isPending
            ? "Cancelling..."
            : "Cancel"}
        </button>
      )}

      {/* Delete Order */}
      {canDelete && (
        <button
          type="button"
          disabled={isBusy}
          onClick={onDelete}
          title="Delete order"
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-red-100 bg-red-50 px-3 py-1.5 text-xs font-medium text-red-600 transition hover:border-red-600 hover:bg-red-600 hover:text-white disabled:opacity-50"
        >
          <Trash2 size={13} />

          Delete
        </button>
      )}
    </div>
  );
}