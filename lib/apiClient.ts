
import { ofetch, FetchError, type FetchOptions } from "ofetch";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

const client = ofetch.create({
  baseURL: BASE_URL,
  credentials: "include",
});

// Refresh Token Promise
let refreshPromise: Promise<void> | null = null;

// Auth APIs that do not require automatic refresh
const authRoutes = [
  "/api/v1/auth/register",
  "/api/v1/auth/login",
  "/api/v1/auth/verify-login-otp",
  "/api/v1/auth/logout",
  "/api/v1/auth/refresh-token",
  "/api/v1/auth/forgot-password",
  "/api/v1/auth/reset-password",
];

// Access Token error messages
const accessTokenErrors = [
  "Access token not found.",
  "Invalid or expired access token",
  "Invalid access token",
];

// Refresh Access Token
const refreshAccessToken = () => {
  if (!refreshPromise) {
    refreshPromise = client("/api/v1/auth/refresh-token", {
      method: "POST",
      retry: 0,
    })
      .then(() => undefined)
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
};

// API Client
const apiClient = async <T = unknown>(
  url: string,
  options?: FetchOptions<"json">,
): Promise<T> => {
  try {
    return await client<T>(url, options);
  } catch (error) {
    // Check Access Token Error
    const shouldRefresh =
      typeof window !== "undefined" &&
      error instanceof FetchError &&
      error.status === 401 &&
      !authRoutes.includes(url.split("?")[0]) &&
      accessTokenErrors.includes(error.data?.message);

    if (!shouldRefresh) {
      throw error;
    }

    // Refresh Access Token
    await refreshAccessToken();

    // Retry Original Request
    return await client<T>(url, {
      ...options,
      retry: 0,
    });
  }
};

export default apiClient;
