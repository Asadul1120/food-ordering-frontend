
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import {
  getPreOrderEvents,
  getAdminPreOrderEvents,
  getPreOrderEventById,
  createPreOrderEvent,
  updatePreOrderEvent,
  updatePreOrderEventStatus,
  deletePreOrderEvent,
  createPreOrderReservation,
  getMyPreOrderReservations,
  getPreOrderEventReservations,
} from "@/api/pre-order.api";

// Public events
export const usePreOrderEvents = () => {
  return useQuery({
    queryKey: ["pre-orders"],

    queryFn: ({ signal }) => getPreOrderEvents(signal),

    staleTime: 15000,

    retry: 1,

    refetchInterval: 30000,
  });
};

// Admin events
export const useAdminPreOrderEvents = () => {
  return useQuery({
    queryKey: ["admin", "pre-orders"],

    queryFn: ({ signal }) => getAdminPreOrderEvents(signal),

    staleTime: 10000,

    retry: 1,
  });
};

// Single event
export const usePreOrderEvent = (id: string) => {
  return useQuery({
    queryKey: ["pre-orders", "detail", id],

    queryFn: ({ signal }) => getPreOrderEventById(id, signal),

    enabled: Boolean(id),

    retry: false,
  });
};

// Admin event actions
export const usePreOrderEventActions = () => {
  const queryClient = useQueryClient();

  const refreshEvents = async () => {
    await Promise.all([
      queryClient.invalidateQueries({
        queryKey: ["pre-orders"],
      }),

      queryClient.invalidateQueries({
        queryKey: ["admin", "pre-orders"],
      }),
    ]);
  };

  const createEvent = useMutation({
    mutationFn: createPreOrderEvent,
    onSuccess: refreshEvents,
  });

  const updateEvent = useMutation({
    mutationFn: updatePreOrderEvent,
    onSuccess: refreshEvents,
  });

  const updateStatus = useMutation({
    mutationFn: updatePreOrderEventStatus,
    onSuccess: refreshEvents,
  });

  const deleteEvent = useMutation({
    mutationFn: deletePreOrderEvent,
    onSuccess: refreshEvents,
  });

  return {
    createEvent,
    updateEvent,
    updateStatus,
    deleteEvent,
  };
};

// Create reservation
export const useCreatePreOrderReservation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createPreOrderReservation,

    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["pre-orders"],
        }),

        queryClient.invalidateQueries({
          queryKey: ["my-pre-order-reservations"],
        }),
      ]);
    },
  });
};

// Customer reservations
export const useMyPreOrderReservations = (userId: string) => {
  return useQuery({
    queryKey: ["my-pre-order-reservations", userId],

    queryFn: getMyPreOrderReservations,

    enabled: Boolean(userId),

    retry: false,

    refetchInterval: 30000,
  });
};

// Admin event reservations
export const usePreOrderEventReservations = (
  eventId: string,
) => {
  return useQuery({
    queryKey: ["admin", "pre-orders", eventId, "reservations"],

    queryFn: () => getPreOrderEventReservations(eventId),

    enabled: Boolean(eventId),

    retry: false,
  });
};
