
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import {
  getAdminPayments,
  getAdminPaymentSummary,
  updateAdminPaymentStatus,
} from "@/api/admin-payment.api";

import type { AdminPaymentQuery } from "@/types/admin-payment.type";

// Get payment summary
export const useAdminPaymentSummary = () => {
  return useQuery({
    queryKey: ["admin", "payment-summary"],

    queryFn: ({ signal }) =>
      getAdminPaymentSummary(signal),

    staleTime: 30_000,

    refetchInterval: 60_000,

    retry: 1,
  });
};

// Get all payments
export const useAdminPayments = (
  query: AdminPaymentQuery,
) => {
  return useQuery({
    queryKey: ["admin", "payments", query],

    queryFn: ({ signal }) =>
      getAdminPayments(query, signal),

    staleTime: 15_000,

    refetchInterval: 60_000,

    retry: 1,
  });
};

// Payment actions
export const useAdminPaymentActions = () => {
  const queryClient = useQueryClient();

  const updateStatus = useMutation({
    mutationFn: updateAdminPaymentStatus,

    onSettled: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["admin"],
        }),

        queryClient.invalidateQueries({
          queryKey: ["customer-orders"],
        }),

        queryClient.invalidateQueries({
          queryKey: ["order-tracking"],
        }),
      ]);
    },
  });

  return {
    updateStatus,
  };
};
