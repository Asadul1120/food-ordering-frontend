import apiClient from "@/lib/apiClient";

import type { ApiResponse } from "@/types/auth.type";

import type {
  ContentPage,
  UpdateContentPagePayload,
} from "@/types/content-page.type";

const path = "/api/v1/content-pages";

// Get public page.
export const getPublicContentPage = (slug: string, signal?: AbortSignal) =>
  apiClient<ApiResponse<ContentPage>>(`${path}/${encodeURIComponent(slug)}`, {
    signal,
  });

// Get admin page.
export const getAdminContentPage = (slug: string, signal?: AbortSignal) =>
  apiClient<ApiResponse<ContentPage>>(
    `${path}/admin/${encodeURIComponent(slug)}`,
    { signal },
  );

// Update admin page.
export const updateAdminContentPage = (
  slug: string,
  body: UpdateContentPagePayload,
) =>
  apiClient<ApiResponse<ContentPage>>(
    `${path}/admin/${encodeURIComponent(slug)}`,
    {
      method: "PUT",
      body,
      retry: 0,
    },
  );
