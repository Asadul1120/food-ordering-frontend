"use client";

import { toast } from "sonner";

import { Wallet, XCircle, Loader2 } from "lucide-react";

import { useCancelMyOrder } from "@/hooks/customer.hook";
import { useInitiatePayment } from "@/hooks/order.hook";

import { getErrorMessage } from "@/lib/utils";

import type { CustomerOrder } from "@/types/customer.type";

type CustomerOrderActionsProps = {
  order: CustomerOrder;
};

export default function CustomerOrderActions({
  order,
}: CustomerOrderActionsProps) {
  const cancelMutation = useCancelMyOrder();

  const paymentMutation = useInitiatePayment();

  // Backend returns latest payment first
  const latestPayment = order.payments[0];

  // Check if any payment is already paid
  const hasPaidPayment = order.payments.some(
    (payment) => payment.paymentStatus === "PAID",
  );

  const isBusy = cancelMutation.isPending || paymentMutation.isPending;

  // Customer can request cancellation of early orders
  const canCancel =
    ["PENDING", "CONFIRMED"].includes(order.orderStatus) && !hasPaidPayment;

  // Only pending bKash orders can be paid
  const canPay =
    order.orderStatus === "PENDING" &&
    !hasPaidPayment &&
    latestPayment?.paymentMethod === "BKASH" &&
    ["PENDING", "FAILED"].includes(latestPayment.paymentStatus);

  // Cancel order
  const handleCancel = async () => {
    if (!canCancel || isBusy) return;

    const confirmed = window.confirm(
      `Are you sure you want to cancel order ${order.orderNumber}?`,
    );

    if (!confirmed) return;

    try {
      const response = await cancelMutation.mutateAsync(order.id);

      toast.success(response.message);
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  // Complete or retry bKash payment
  const handlePayment = async () => {
    if (!canPay || isBusy) return;

    try {
      const response = await paymentMutation.mutateAsync({
        orderId: order.id,
      });

      const payment = response.data;

      if (
        !payment?.requiresOnlinePayment ||
        !payment.checkoutUrl ||
        !payment.checkoutUrl.startsWith("https://")
      ) {
        throw new Error("bKash checkout URL is unavailable");
      }

      toast.success(response.message);

      // Redirect to bKash checkout
      window.location.assign(payment.checkoutUrl);
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  if (!canPay && !canCancel) {
    return null;
  }

  return (
    <div className="space-y-3 border-t border-[#edf0ec] pt-4">
      <div className="flex flex-wrap items-center gap-3">
        {/* Complete or Retry Payment */}
        {canPay && (
          <button
            type="button"
            disabled={isBusy}
            onClick={handlePayment}
            className="flex items-center justify-center gap-2 rounded-full bg-[#08613f] px-5 py-3 text-sm font-semibold text-white hover:bg-[#064d34] disabled:opacity-50"
          >
            {paymentMutation.isPending ? (
              <Loader2 size={17} className="animate-spin" />
            ) : (
              <Wallet size={17} />
            )}

            {paymentMutation.isPending
              ? "Processing..."
              : latestPayment?.paymentStatus === "FAILED"
                ? "Retry bKash Payment"
                : "Complete bKash Payment"}
          </button>
        )}

        {/* Cancel Order */}
        {canCancel && (
          <button
            type="button"
            disabled={isBusy}
            onClick={handleCancel}
            className="flex items-center justify-center gap-2 rounded-full border border-red-200 bg-red-50 px-5 py-3 text-sm font-semibold text-red-600 hover:bg-red-100 disabled:opacity-50"
          >
            {cancelMutation.isPending ? (
              <Loader2 size={17} className="animate-spin" />
            ) : (
              <XCircle size={17} />
            )}

            {cancelMutation.isPending ? "Cancelling..." : "Cancel Order"}
          </button>
        )}
      </div>

      {canCancel &&
        latestPayment?.paymentMethod === "BKASH" &&
        latestPayment.paymentStatus === "PENDING" && (
          <p className="text-xs text-[#66716d]">
            Active online payments must be resolved before cancellation.
          </p>
        )}
    </div>
  );
}
