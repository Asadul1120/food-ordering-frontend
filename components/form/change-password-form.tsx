"use client";

import { useState, type FormEvent } from "react";

import { Eye, EyeOff, LockKeyhole } from "lucide-react";

import { toast } from "sonner";

import { useChangeMyPassword } from "@/hooks/customer.hook";

import { changePasswordSchema } from "@/validation/customer.validation";

import { getErrorMessage } from "@/lib/utils";

import type { ChangePasswordPayload } from "@/types/customer.type";

const initialValues: ChangePasswordPayload = {
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};

const passwordFields = [
  {
    name: "currentPassword",
    label: "Current password",
    autoComplete: "current-password",
  },
  {
    name: "newPassword",
    label: "New password",
    autoComplete: "new-password",
  },
  {
    name: "confirmPassword",
    label: "Confirm new password",
    autoComplete: "new-password",
  },
] as const;

export default function ChangePasswordForm() {
  const mutation = useChangeMyPassword();

  const [values, setValues] = useState(initialValues);

  const [showPassword, setShowPassword] = useState(false);

  // Handle form submission
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (mutation.isPending) return;

    // Validate password fields
    const result = changePasswordSchema.safeParse(values);

    if (!result.success) {
      toast.error(result.error.issues[0]?.message ?? "Invalid password");

      return;
    }

    try {
      const response = await mutation.mutateAsync(result.data);

      toast.success(response.message);

      // Reset password fields
      setValues(initialValues);
      setShowPassword(false);
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-[17px] border border-[#edf0ec] bg-white p-6 shadow-sm"
    >
      {/* Form Heading */}
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf5ee] text-[#08613f]">
          <LockKeyhole size={21} />
        </div>

        <div>
          <h2 className="text-lg font-bold">Change Password</h2>

          <p className="text-xs text-[#66716d]">Keep your account secure.</p>
        </div>
      </div>

      {/* Password Fields */}
      {passwordFields.map((field) => (
        <div key={field.name}>
          <label
            htmlFor={field.name}
            className="mb-1 block text-sm font-medium"
          >
            {field.label}
          </label>

          <input
            id={field.name}
            name={field.name}
            type={showPassword ? "text" : "password"}
            autoComplete={field.autoComplete}
            value={values[field.name]}
            onChange={(event) =>
              setValues((current) => ({
                ...current,
                [field.name]: event.target.value,
              }))
            }
            required
            disabled={mutation.isPending}
            className="w-full rounded-[13px] border border-[#d5ddd8] bg-white px-3 py-3 text-sm outline-none focus:border-[#08613f] disabled:opacity-50"
          />
        </div>
      ))}

      {/* Show Password */}
      <button
        type="button"
        onClick={() => setShowPassword(!showPassword)}
        aria-pressed={showPassword}
        className="flex items-center gap-2 text-sm text-[#66716d]"
      >
        {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}

        {showPassword ? "Hide passwords" : "Show passwords"}
      </button>

      <p className="text-xs text-[#66716d]">
        Your new password must contain at least 8 characters.
      </p>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={mutation.isPending}
        className="rounded-full bg-[#08613f] px-6 py-3 text-sm font-semibold text-white hover:bg-[#064d34] disabled:opacity-50"
      >
        {mutation.isPending ? "Updating password..." : "Update password"}
      </button>
    </form>
  );
}
