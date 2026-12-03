import { NextRequest, NextResponse } from "next/server";
import type { ApiResponse, AuthUser } from "@/types/auth.type";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

// Get current user
const getCurrentUser = async (accessToken: string) => {
  const response = await fetch(`${BASE_URL}/api/v1/auth/me`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if ([401, 403, 404].includes(response.status)) {
    return null;
  }

  if (!response.ok) {
    throw new Error("Unable to verify session");
  }

  const result: ApiResponse<AuthUser> = await response.json();

  return result.data ?? null;
};

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Get tokens
  const accessToken = request.cookies.get("accessToken")?.value;
  const refreshToken = request.cookies.get("refreshToken")?.value;

  // Dashboard routes
  const isAdminRoute = pathname.startsWith("/dashboard/admin");
  const isStaffRoute = pathname.startsWith("/dashboard/staff");
  const isCustomerRoute = pathname.startsWith("/customer");

  const isProtectedRoute = isAdminRoute || isStaffRoute || isCustomerRoute;

  // Guest-only routes
  const isAuthRoute = pathname === "/login" || pathname === "/register";

  // Redirect to homepage
  const redirectHome = () => {
    return NextResponse.redirect(new URL("/", request.url));
  };

  // Guest user protection
  if (!accessToken && !refreshToken) {
    if (isProtectedRoute) {
      return redirectHome();
    }

    return NextResponse.next();
  }

  try {
    // Get authenticated user
    let user = accessToken ? await getCurrentUser(accessToken) : null;

    let refreshedCookies: string[] = [];

    // Refresh expired access token
    if (!user && refreshToken) {
      const response = await fetch(`${BASE_URL}/api/v1/auth/refresh-token`, {
        method: "POST",
        headers: {
          Cookie: `refreshToken=${encodeURIComponent(refreshToken)}`,
        },
      });

      if (response.ok) {
        const result: ApiResponse<{ accessToken: string }> =
          await response.json();

        const newAccessToken = result.data?.accessToken;

        if (newAccessToken) {
          user = await getCurrentUser(newAccessToken);

          refreshedCookies = response.headers.getSetCookie();
        }
      } else if (![401, 403, 404].includes(response.status)) {
        throw new Error("Unable to refresh session");
      }
    }

    // Check authentication
    const isAuthenticated = Boolean(user?.isActive);

    let response = NextResponse.next();

    // Unauthenticated user protection
    if (isProtectedRoute && !isAuthenticated) {
      response = redirectHome();
    }

    // Admin route protection
    else if (isAdminRoute && user?.role !== "ADMIN") {
      response = redirectHome();
    }

    // Staff route protection
    else if (isStaffRoute && user?.role !== "STAFF") {
      response = redirectHome();
    }

    // Customer route protection
    else if (isCustomerRoute && user?.role !== "CUSTOMER") {
      response = redirectHome();
    }

    // Logged-in user cannot access login or register
    else if (isAuthRoute && isAuthenticated) {
      response = redirectHome();
    }

    // Save refreshed access token cookie
    if (isAuthenticated) {
      for (const cookie of refreshedCookies) {
        response.headers.append("Set-Cookie", cookie);
      }
    }

    return response;
  } catch {
    return new NextResponse("Unable to verify session. Please try again.", {
      status: 503,
    });
  }
}

// Route matcher
export const config = {
  matcher: [
    "/dashboard/admin/:path*",
    "/dashboard/staff/:path*",
    "/customer/:path*",
    "/login",
    "/register",
  ],
};
