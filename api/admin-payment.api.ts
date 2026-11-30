
import apiClient from "@/lib/apiClient";

import type { ApiResponse } from "@/types/auth.type";

import type {
  AdminPaymentDetails,
  AdminPaymentList,
  AdminPaymentQuery,
  UpdatePaymentStatusPayload,
} from "@/types/admin-payment.type";

// Get all payments
export const getAdminPayments = async (
  query: AdminPaymentQuery,
  signal?: AbortSignal,
) => {
  const response = await apiClient<ApiResponse<AdminPaymentList>>(
    "/api/v1/payments",
    {
      method: "GET",
      query,
      signal,
    },
  );

  if (!response.data) {
    throw new Error("Payment data is unavailable");
  }

  return response.data;
};

// Get payment summary
export const getAdminPaymentSummary = async (
  signal?: AbortSignal,
) => {
  const [all, paid, pending, failed] = await Promise.all([
    getAdminPayments({ page: 1, limit: 1 }, signal),

    getAdminPayments(
      {
        page: 1,
        limit: 1,
        paymentStatus: "PAID",
      },
      signal,
    ),

    getAdminPayments(
      {
        page: 1,
        limit: 1,
        paymentStatus: "PENDING",
      },
      signal,
    ),

    getAdminPayments(
      {
        page: 1,
        limit: 1,
        paymentStatus: "FAILED",
      },
      signal,
    ),
  ]);

  return {
    totalPayments: all.pagination.totalPayments,
    paidPayments: paid.pagination.totalPayments,
    pendingPayments: pending.pagination.totalPayments,
    failedPayments: failed.pagination.totalPayments,
  };
};

// Update payment status
export const updateAdminPaymentStatus = ({
  id,
  body,
}: UpdatePaymentStatusPayload) => {
  return apiClient<ApiResponse<AdminPaymentDetails>>(
    `/api/v1/payments/${encodeURIComponent(id)}/status`,
    {
      method: "PATCH",
      body,
    },
  );
};
