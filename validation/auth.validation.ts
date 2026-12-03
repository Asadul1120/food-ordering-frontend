import { z } from "zod";

export const loginSchema = z.object({
  email: z.email({
    message: "Enter a valid email address",
  }),

  password: z
    .string()
    .min(1, "Enter your password")
    .max(72, "Password cannot exceed 72 characters"),
});

export const registerSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Name must be at least 2 characters")
      .max(80, "Name cannot exceed 80 characters"),

    phone: z
      .string()
      .trim()
      .refine(
        (value) => value === "" || /^\+?[0-9]{8,15}$/.test(value),
        "Enter a valid phone number",
      ),

    email: z.email({
      message: "Enter a valid email address",
    }),

    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .max(72, "Password cannot exceed 72 characters"),

    confirmPassword: z.string().min(1, "Confirm your password"),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;

export const verifyOtpSchema = z.object({
  otp: z.string().regex(/^\d{6}$/, "Enter the 6-digit verification code"),
});

export type VerifyOtpFormValues = z.infer<typeof verifyOtpSchema>;

// Forgot password validation
export const forgotPasswordSchema = z.object({
  email: z.email({
    message: "Enter a valid email address",
  }),
});

// Reset password validation
export const resetPasswordSchema = z
  .object({
    otp: z.string().regex(/^\d{6}$/, "Enter the 6-digit verification code"),

    newPassword: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .max(72, "Password cannot exceed 72 characters"),

    confirmPassword: z.string().min(1, "Confirm your new password"),
  })
  .refine((values) => values.newPassword === values.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;

export type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>;
