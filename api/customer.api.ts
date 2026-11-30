// import apiClient from "@/lib/apiClient";
// import type { ApiResponse, AuthUser } from "@/types/auth.type";
// import type {
//   CustomerOrder,
//   MyOrdersQuery,
//   MyOrdersResponse,
//   MyWishlistsResponse,
//   ProfilePayload,
//   Wishlist,
//   WishlistPayload,
// } from "@/types/customer.type";

// export const getMyOrders = (query: MyOrdersQuery) => {
//   return apiClient<ApiResponse<MyOrdersResponse>>("/api/v1/orders/my-orders", {
//     method: "GET",
//     query,
//   });
// };
// export const getMyWishlists = (page = 1, limit = 10) => {
//   return apiClient<ApiResponse<MyWishlistsResponse>>(
//     "/api/v1/wishlists/my-wishlists",
//     { method: "GET", query: { page, limit } },
//   );
// };
// export const createWishlist = (payload: WishlistPayload) => {
//   return apiClient<ApiResponse<Wishlist>>("/api/v1/wishlists", {
//     method: "POST",
//     body: payload,
//   });
// };
// export const updateMyProfile = (payload: ProfilePayload) => {
//   return apiClient<ApiResponse<AuthUser>>("/api/v1/users/me", {
//     method: "PATCH",
//     body: payload,
//   });
// };

// export const getMyOrderById = (id: string) => {
//   return apiClient<ApiResponse<CustomerOrder>>(
//     `/api/v1/orders/my-orders/${encodeURIComponent(id)}`,
//     { method: "GET" },
//   );
// };

import apiClient from "@/lib/apiClient";

import type { ApiResponse, AuthUser } from "@/types/auth.type";

import type {
  CustomerOrder,
  MyOrdersQuery,
  MyOrdersResponse,
  MyWishlistsResponse,
  ProfilePayload,
  Wishlist,
  WishlistPayload,
  ChangePasswordPayload,
  CancelledOrder,
} from "@/types/customer.type";

// Get my orders
export const getMyOrders = (query: MyOrdersQuery) => {
  return apiClient<ApiResponse<MyOrdersResponse>>("/api/v1/orders/my-orders", {
    method: "GET",
    query,
  });
};

// Get my order details
export const getMyOrderById = (id: string) => {
  return apiClient<ApiResponse<CustomerOrder>>(
    `/api/v1/orders/my-orders/${encodeURIComponent(id)}`,
    {
      method: "GET",
    },
  );
};

// Cancel my order
export const cancelMyOrder = (id: string) => {
  return apiClient<ApiResponse<CancelledOrder>>(
    `/api/v1/orders/${encodeURIComponent(id)}/cancel`,
    {
      method: "PATCH",
    },
  );
};

// Get my wishlists
export const getMyWishlists = (page = 1, limit = 10) => {
  return apiClient<ApiResponse<MyWishlistsResponse>>(
    "/api/v1/wishlists/my-wishlists",
    {
      method: "GET",
      query: {
        page,
        limit,
      },
    },
  );
};

// Create wishlist
export const createWishlist = (payload: WishlistPayload) => {
  return apiClient<ApiResponse<Wishlist>>("/api/v1/wishlists", {
    method: "POST",
    body: payload,
  });
};

// Update my profile
export const updateMyProfile = (payload: ProfilePayload) => {
  return apiClient<ApiResponse<AuthUser>>("/api/v1/users/me", {
    method: "PATCH",
    body: payload,
  });
};

// Change my password
export const changeMyPassword = (payload: ChangePasswordPayload) => {
  return apiClient<ApiResponse>("/api/v1/users/me/change-password", {
    method: "PATCH",
    body: payload,
  });
};
