
import apiClient from "@/lib/apiClient";

import type { ApiResponse } from "@/types/auth.type";

import type {
  PreOrderEvent,
  PreOrderEventStatus,
  CreatePreOrderEventPayload,
  UpdatePreOrderEventPayload,
  CreatePreOrderReservationPayload,
  CreatedPreOrderReservation,
  PreOrderReservation,
} from "@/types/pre-order.type";

// Get all public pre-order events
export const getPreOrderEvents = (signal?: AbortSignal) => {
  return apiClient<ApiResponse<PreOrderEvent[]>>(
    "/api/v1/pre-orders",
    {
      method: "GET",
      signal,
    },
  );
};

// Get all events for admin
export const getAdminPreOrderEvents = (
  signal?: AbortSignal,
) => {
  return apiClient<ApiResponse<PreOrderEvent[]>>(
    "/api/v1/pre-orders/admin",
    {
      method: "GET",
      signal,
    },
  );
};

// Get event details
export const getPreOrderEventById = (
  id: string,
  signal?: AbortSignal,
) => {
  return apiClient<ApiResponse<PreOrderEvent>>(
    `/api/v1/pre-orders/${encodeURIComponent(id)}`,
    {
      method: "GET",
      signal,
    },
  );
};

// Create event
export const createPreOrderEvent = (
  payload: CreatePreOrderEventPayload,
) => {
  return apiClient<ApiResponse<PreOrderEvent>>(
    "/api/v1/pre-orders",
    {
      method: "POST",
      body: payload,
    },
  );
};

// Update event
export const updatePreOrderEvent = ({
  id,
  payload,
}: {
  id: string;
  payload: UpdatePreOrderEventPayload;
}) => {
  return apiClient<ApiResponse<PreOrderEvent>>(
    `/api/v1/pre-orders/${encodeURIComponent(id)}`,
    {
      method: "PATCH",
      body: payload,
    },
  );
};

// Update event status
export const updatePreOrderEventStatus = ({
  id,
  status,
}: {
  id: string;
  status: PreOrderEventStatus;
}) => {
  return apiClient<ApiResponse<PreOrderEvent>>(
    `/api/v1/pre-orders/${encodeURIComponent(id)}/status`,
    {
      method: "PATCH",
      body: { status },
    },
  );
};

// Delete event
export const deletePreOrderEvent = (id: string) => {
  return apiClient<ApiResponse>(
    `/api/v1/pre-orders/${encodeURIComponent(id)}`,
    {
      method: "DELETE",
    },
  );
};

// Create reservation - Customer and Guest
export const createPreOrderReservation = ({
  eventId,
  payload,
}: {
  eventId: string;
  payload: CreatePreOrderReservationPayload;
}) => {
  return apiClient<ApiResponse<CreatedPreOrderReservation>>(
    `/api/v1/pre-orders/${encodeURIComponent(eventId)}/reserve`,
    {
      method: "POST",
      body: payload,
    },
  );
};

// Get logged-in customer's reservations
export const getMyPreOrderReservations = () => {
  return apiClient<ApiResponse<PreOrderReservation[]>>(
    "/api/v1/pre-orders/my-reservations",
    {
      method: "GET",
    },
  );
};

// Get reservations of a specific event - Admin
export const getPreOrderEventReservations = (
  eventId: string,
) => {
  return apiClient<ApiResponse<PreOrderReservation[]>>(
    `/api/v1/pre-orders/${encodeURIComponent(eventId)}/reservations`,
    {
      method: "GET",
    },
  );
};
