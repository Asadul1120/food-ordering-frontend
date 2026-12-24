"use client";

import { useGetMe } from "@/hooks/auth.hook";
import { useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { LockKeyhole, RefreshCw, ShieldAlert, ShieldCheck } from "lucide-react";

interface GuestGuardProps {
  children: ReactNode;
}

const GuestGuard = ({ children }: GuestGuardProps) => {
  const router = useRouter();

  const userQuery = useGetMe();

  const user = userQuery.data?.data;

  const error = userQuery.error as {
    status?: number;
    statusCode?: number;
    data?: {
      message?: string;
    };
  } | null;

  const statusCode = error?.status ?? error?.statusCode;
  const errorMessage = error?.data?.message;

  // Check Guest Session
  const isGuest =
    statusCode === 401 ||
    (statusCode === 400 && errorMessage === "Access token not found.");

  // Get Redirect Path Based on User Role
  const redirectPath =
    userQuery.isSuccess && user?.isActive
      ? user.role === "ADMIN"
        ? "/dashboard/admin"
        : user.role === "STAFF"
          ? "/dashboard/staff"
          : user.role === "CUSTOMER"
            ? "/customer"
            : null
      : null;

  // Redirect Authenticated User
  useEffect(() => {
    if (userQuery.isFetching || !redirectPath) return;

    router.replace(redirectPath);
  }, [redirectPath, userQuery.isFetching, router]);

  // Session Loading State
  if (
    userQuery.isPending ||
    (userQuery.isFetching && !userQuery.isError) ||
    redirectPath
  ) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#faf7f0] px-4 py-10">
        <div
          role="status"
          aria-live="polite"
          className="w-full max-w-[340px] rounded-[28px] border border-[#08613f]/10 bg-white px-8 py-10 text-center shadow-[0_12px_40px_rgba(8,97,63,0.08)]"
        >
          {/* Animated Security Icon */}
          <div className="relative mx-auto flex size-24 items-center justify-center">
            <div className="absolute inset-0 rounded-full border-[3px] border-[#08613f]/10" />

            <div className="absolute inset-0 animate-spin rounded-full border-[3px] border-transparent border-t-[#08613f] border-r-[#ffd83d] motion-reduce:animate-none" />

            <div className="flex size-[68px] items-center justify-center rounded-full bg-[#08613f]/8">
              <ShieldCheck
                className="size-9 text-[#08613f]"
                strokeWidth={1.7}
              />
            </div>
          </div>

          {/* Loading Content */}
          <div className="mt-6 space-y-2">
            <h2 className="text-xl font-bold tracking-tight text-[#063c2b]">
              {redirectPath && !userQuery.isFetching
                ? "Welcome back!"
                : "Checking your session"}
            </h2>

            <p className="text-sm leading-relaxed text-gray-500">
              {redirectPath && !userQuery.isFetching
                ? "Your session is verified. Redirecting you to your account."
                : "Please wait while we securely verify your account."}
            </p>
          </div>

          {/* Animated Loading Dots */}
          <div
            aria-hidden="true"
            className="mt-5 flex items-center justify-center gap-1.5"
          >
            <span className="size-2 animate-bounce rounded-full bg-[#08613f] [animation-delay:-0.3s] motion-reduce:animate-none" />

            <span className="size-2 animate-bounce rounded-full bg-[#ffd83d] [animation-delay:-0.15s] motion-reduce:animate-none" />

            <span className="size-2 animate-bounce rounded-full bg-[#08613f] motion-reduce:animate-none" />
          </div>

          {/* Security Footer */}
          <div className="mt-7 flex items-center justify-center gap-2 border-t border-gray-100 pt-5">
            <LockKeyhole className="size-3.5 text-[#08613f]" />

            <span className="text-xs font-medium text-[#08613f]">
              Secure authentication
            </span>
          </div>
        </div>
      </div>
    );
  }

  // Session Error State
  if (userQuery.isError && !isGuest) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#faf7f0] px-4 py-10">
        <div className="w-full max-w-[340px] rounded-[28px] border border-[#08613f]/10 bg-white px-8 py-10 text-center shadow-[0_12px_40px_rgba(8,97,63,0.08)]">
          {/* Error Icon */}
          <div className="relative mx-auto flex size-24 items-center justify-center">
            <div className="absolute inset-0 rounded-full border-2 border-[#ffd83d]/30" />

            <div className="flex size-[72px] items-center justify-center rounded-full bg-[#ffd83d]/15">
              <ShieldAlert
                className="size-10 text-[#b68b24]"
                strokeWidth={1.7}
              />
            </div>
          </div>

          {/* Error Content */}
          <div role="alert" className="mt-6 space-y-2">
            <h2 className="text-xl font-bold tracking-tight text-[#063c2b]">
              Session verification failed
            </h2>

            <p className="text-sm leading-relaxed text-gray-500">
              We couldn&apos;t verify your session right now. Please check your
              connection and try again.
            </p>
          </div>

          {/* Retry Button */}
          <button
            type="button"
            onClick={() => userQuery.refetch()}
            disabled={userQuery.isFetching}
            className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#08613f] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-[#064b31] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RefreshCw
              className={`size-4 ${
                userQuery.isFetching
                  ? "animate-spin motion-reduce:animate-none"
                  : ""
              }`}
            />

            {userQuery.isFetching ? "Checking..." : "Try again"}
          </button>

          {/* Security Footer */}
          <div className="mt-7 flex items-center justify-center gap-2 border-t border-gray-100 pt-5">
            <LockKeyhole className="size-3.5 text-[#08613f]" />

            <span className="text-xs font-medium text-[#08613f]">
              Secure authentication
            </span>
          </div>
        </div>
      </div>
    );
  }

  // Allow Guest User to Access Authentication Pages
  return <>{children}</>;
};

export default GuestGuard;
