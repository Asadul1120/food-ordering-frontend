import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import {
  cancelAdminOrder,
  deleteAdminOrder,
  getAdminOrder,
  getAdminOrders,
  getAdminSummary,
  updateAdminOrderStatus,
} from "@/api/admin.api";

import type { AdminOrderQuery } from "@/types/admin.type";
import { getErrorMessage } from "@/lib/utils";

export const useAdminSummary = () => {
  return useQuery({
    queryKey: ["admin", "summary"],

    queryFn: ({ signal }) => getAdminSummary(signal),

    staleTime: 30_000,

    refetchInterval: 60_000,

    retry: 1,
  });
};

export const useAdminOrders = (query: AdminOrderQuery) => {
  return useQuery({
    queryKey: ["admin", "orders", query],

    queryFn: ({ signal }) => getAdminOrders(query, signal),

    staleTime: 15_000,

    refetchInterval: 60_000,

    retry: 1,
  });
};

export const useAdminOrder = (id: string) => {
  return useQuery({
    queryKey: ["admin", "order", id],

    queryFn: ({ signal }) => getAdminOrder(id, signal),

    staleTime: 0,

    retry: 1,
  });
};

export const useAdminOrderActions = () => {
  const queryClient = useQueryClient();

  const refreshOrders = async () => {
    await Promise.all([
      queryClient.invalidateQueries({
        queryKey: ["admin"],
      }),

      queryClient.invalidateQueries({
        queryKey: ["orders"],
      }),
    ]);
  };

  const updateStatus = useMutation({
    mutationFn: updateAdminOrderStatus,
    onSettled: refreshOrders,
  });

  const cancelOrder = useMutation({
    mutationFn: cancelAdminOrder,
    onSettled: refreshOrders,
  });

  const deleteOrder = useMutation({
    mutationFn: deleteAdminOrder,
    onSettled: refreshOrders,
  });

  return {
    updateStatus,
    cancelOrder,
    deleteOrder,
  };
};


// Delete single or multiple orders
export const useDeleteAdminOrders = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (orderIds: string[]) => {
      const deletedIds: string[] = [];

      const failedOrders: {
        id: string;
        message: string;
      }[] = [];

      // Delete selected orders one by one
      for (const id of orderIds) {
        try {
          await deleteAdminOrder(id);

          deletedIds.push(id);
        } catch (error) {
          failedOrders.push({
            id,
            message: getErrorMessage(error),
          });
        }
      }

      return {
        deletedIds,
        failedOrders,
      };
    },

    // Refresh orders after deletion
    onSettled: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["admin"],
        }),

        queryClient.invalidateQueries({
          queryKey: ["orders"],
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
};