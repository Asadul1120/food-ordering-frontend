"use client";

import { useState } from "react";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { useForm } from "@tanstack/react-form";

import {
  ArrowLeft,
  Eye,
  EyeOff,
  LoaderCircle,
  Mail,
  ShieldCheck,
} from "lucide-react";

import { toast } from "sonner";

import { useForgotPassword, useResetPassword } from "@/hooks/auth.hook";

import {
  forgotPasswordSchema,
  resetPasswordSchema,
} from "@/validation/auth.validation";

import { getErrorMessage, getFieldError } from "@/lib/utils";

const inputClass =
  "h-[44px] w-full rounded-[13px] border border-[#d5ddd8] bg-white px-4 text-[14px] text-gray-900 outline-none transition focus:border-[#086442] focus:ring-2 focus:ring-[#086442]/10";

const labelClass = "mb-[6px] block text-[14px] font-medium text-[#111827]";

export default function ForgotPasswordForm() {
  const router = useRouter();

  const forgotMutation = useForgotPassword();

  const resetMutation = useResetPassword();

  const [step, setStep] = useState<"email" | "reset">("email");

  const [requestedEmail, setRequestedEmail] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  // Step 1: Request OTP
  const emailForm = useForm({
    defaultValues: {
      email: "",
    },

    validators: {
      onSubmit: forgotPasswordSchema,
    },

    onSubmit: async ({ value }) => {
      try {
        const email = value.email.trim();

        const response = await forgotMutation.mutateAsync({
          email,
        });

        setRequestedEmail(email);

        setStep("reset");

        toast.success(response.message);
      } catch (error) {
        toast.error(getErrorMessage(error));
      }
    },
  });

  // Step 2: Reset password
  const resetForm = useForm({
    defaultValues: {
      otp: "",
      newPassword: "",
      confirmPassword: "",
    },

    validators: {
      onSubmit: resetPasswordSchema,
    },

    onSubmit: async ({ value }) => {
      try {
        const response = await resetMutation.mutateAsync({
          email: requestedEmail,
          otp: value.otp,
          newPassword: value.newPassword,
        });

        toast.success(response.message || "Password reset successfully");

        router.replace("/login");
      } catch (error) {
        toast.error(getErrorMessage(error));
      }
    },
  });

  // Resend OTP
  const handleResendOtp = async () => {
    try {
      const response = await forgotMutation.mutateAsync({
        email: requestedEmail,
      });

      toast.success(response.message);
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  return (
    <div>
      {step === "email" ? (
        <>
          {/* Email Step Heading */}
          <div className="mb-6">
            <div className="mb-5 flex h-[48px] w-[48px] items-center justify-center rounded-2xl bg-[#eaf4ee] text-[#086442]">
              <Mail size={24} />
            </div>

            <h2 className="text-[27px] font-bold tracking-tight text-[#063c2b]">
              Forgot password?
            </h2>

            <p className="mt-2 text-[13px] leading-5 text-[#747474]">
              No worries! Enter your registered email address and we will send
              you a verification code.
            </p>
          </div>

          {/* Email Form */}
          <form
            onSubmit={(event) => {
              event.preventDefault();
              event.stopPropagation();

              void emailForm.handleSubmit();
            }}
            className="space-y-[17px]"
          >
            <emailForm.Field name="email">
              {(field) => {
                const error = getFieldError(field.state.meta.errors);

                return (
                  <div>
                    <label htmlFor="forgot-email" className={labelClass}>
                      Email Address
                    </label>

                    <input
                      id="forgot-email"
                      type="email"
                      name={field.name}
                      autoComplete="email"
                      placeholder="name@example.com"
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(event) =>
                        field.handleChange(event.target.value)
                      }
                      aria-invalid={Boolean(error)}
                      className={inputClass}
                    />

                    {error && (
                      <p role="alert" className="mt-1 text-xs text-red-500">
                        {error}
                      </p>
                    )}
                  </div>
                );
              }}
            </emailForm.Field>

            <button
              type="submit"
              disabled={forgotMutation.isPending}
              className="flex h-[45px] w-full items-center justify-center gap-2 rounded-full bg-[#086442] text-[14px] font-semibold text-white transition hover:bg-[#064e34] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {forgotMutation.isPending && (
                <LoaderCircle size={17} className="animate-spin" />
              )}

              {forgotMutation.isPending
                ? "Sending code..."
                : "Send verification code"}
            </button>
          </form>
        </>
      ) : (
        <>
          {/* Reset Password Heading */}
          <div className="mb-6">
            <div className="mb-5 flex h-[48px] w-[48px] items-center justify-center rounded-2xl bg-[#eaf4ee] text-[#086442]">
              <ShieldCheck size={24} />
            </div>

            <h2 className="text-[27px] font-bold tracking-tight text-[#063c2b]">
              Reset your password
            </h2>

            <p className="mt-2 text-[13px] leading-5 text-[#747474]">
              Enter the 6-digit verification code sent to your email.
            </p>

            <p className="mt-2 break-all text-[13px] font-semibold text-[#086442]">
              {requestedEmail}
            </p>
          </div>

          {/* Reset Form */}
          <form
            onSubmit={(event) => {
              event.preventDefault();
              event.stopPropagation();

              void resetForm.handleSubmit();
            }}
            className="space-y-[15px]"
          >
            {/* OTP */}
            <resetForm.Field name="otp">
              {(field) => {
                const error = getFieldError(field.state.meta.errors);

                return (
                  <div>
                    <label htmlFor="reset-otp" className={labelClass}>
                      Verification Code
                    </label>

                    <input
                      id="reset-otp"
                      name={field.name}
                      type="text"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      maxLength={6}
                      placeholder="000000"
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(event) =>
                        field.handleChange(
                          event.target.value.replace(/\D/g, "").slice(0, 6),
                        )
                      }
                      className={`${inputClass} text-center text-lg font-bold tracking-[8px]`}
                    />

                    {error && (
                      <p role="alert" className="mt-1 text-xs text-red-500">
                        {error}
                      </p>
                    )}

                    <p className="mt-1 text-xs text-[#858585]">
                      The verification code expires in 5 minutes.
                    </p>
                  </div>
                );
              }}
            </resetForm.Field>

            {/* New Password */}
            <resetForm.Field name="newPassword">
              {(field) => {
                const error = getFieldError(field.state.meta.errors);

                return (
                  <div>
                    <label htmlFor="new-password" className={labelClass}>
                      New Password
                    </label>

                    <div className="relative">
                      <input
                        id="new-password"
                        name={field.name}
                        type={showPassword ? "text" : "password"}
                        autoComplete="new-password"
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(event) =>
                          field.handleChange(event.target.value)
                        }
                        className={`${inputClass} pr-14`}
                      />

                      <button
                        type="button"
                        onClick={() => setShowPassword((previous) => !previous)}
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#086442]"
                      >
                        {showPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>

                    {error && (
                      <p role="alert" className="mt-1 text-xs text-red-500">
                        {error}
                      </p>
                    )}
                  </div>
                );
              }}
            </resetForm.Field>

            {/* Confirm Password */}
            <resetForm.Field name="confirmPassword">
              {(field) => {
                const error = getFieldError(field.state.meta.errors);

                return (
                  <div>
                    <label htmlFor="confirm-password" className={labelClass}>
                      Confirm New Password
                    </label>

                    <input
                      id="confirm-password"
                      name={field.name}
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(event) =>
                        field.handleChange(event.target.value)
                      }
                      className={inputClass}
                    />

                    {error && (
                      <p role="alert" className="mt-1 text-xs text-red-500">
                        {error}
                      </p>
                    )}
                  </div>
                );
              }}
            </resetForm.Field>

            <button
              type="submit"
              disabled={resetMutation.isPending}
              className="flex h-[45px] w-full items-center justify-center gap-2 rounded-full bg-[#086442] text-[14px] font-semibold text-white transition hover:bg-[#064e34] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {resetMutation.isPending && (
                <LoaderCircle size={17} className="animate-spin" />
              )}

              {resetMutation.isPending
                ? "Resetting password..."
                : "Reset Password"}
            </button>
          </form>

          {/* Resend OTP */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-[12px] text-[#747474]">
            <span>Didn't receive the code?</span>

            <button
              type="button"
              onClick={() => void handleResendOtp()}
              disabled={forgotMutation.isPending}
              className="font-semibold text-[#086442] hover:text-[#043b29] disabled:opacity-50"
            >
              {forgotMutation.isPending ? "Sending..." : "Resend code"}
            </button>
          </div>

          {/* Change Email */}
          <button
            type="button"
            onClick={() => setStep("email")}
            className="mt-4 flex w-full items-center justify-center gap-2 text-[13px] font-semibold text-[#086442]"
          >
            <ArrowLeft size={15} />
            Change email address
          </button>
        </>
      )}

      {/* Back to Login */}
      <div className="mt-6 border-t border-[#edf0ed] pt-4">
        <Link
          href="/login"
          className="flex items-center justify-center gap-2 text-[13px] font-semibold text-[#086442] transition hover:text-[#043b29]"
        >
          <ArrowLeft size={15} />
          Back to sign in
        </Link>
      </div>
    </div>
  );
}
