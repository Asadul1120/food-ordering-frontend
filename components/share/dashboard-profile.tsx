"use client";

import { useState, type FormEvent } from "react";

import {
  UserRound,
  Mail,
  Phone,
  ShieldCheck,
  CalendarDays,
  LockKeyhole,
} from "lucide-react";

import { toast } from "sonner";

import { useGetMe } from "@/hooks/auth.hook";
import { useUpdateMyProfile } from "@/hooks/customer.hook";

import ChangePasswordForm from "@/components/form/change-password-form";

import { getErrorMessage } from "@/lib/utils";

import type { AuthUser } from "@/types/auth.type";

const fieldClass =
  "mt-1 w-full rounded-[13px] border border-[#d5ddd8] bg-white px-3 py-3 text-sm outline-none focus:border-[#08613f] disabled:bg-gray-50 disabled:text-gray-500";

function ProfileInformation({ user }: { user: AuthUser }) {
  const mutation = useUpdateMyProfile();

  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone ?? "");

  // Update profile information
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (mutation.isPending) return;

    try {
      const response = await mutation.mutateAsync({
        name: name.trim(),

        ...(phone.trim() && {
          phone: phone.trim(),
        }),
      });

      toast.success(response.message);
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[20px] border border-[#edf0ec] bg-white p-5 shadow-sm sm:p-6"
    >
      {/* Form Heading */}
      <div className="mb-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf5ee] text-[#08613f]">
            <UserRound size={21} />
          </div>

          <div>
            <h2 className="text-lg font-bold">Personal Information</h2>

            <p className="text-xs text-[#66716d]">
              Update your personal details.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {/* Full Name */}
        <label className="block text-sm font-medium">
          Full Name
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            minLength={2}
            maxLength={80}
            required
            disabled={mutation.isPending}
            placeholder="Enter your full name"
            className={fieldClass}
          />
        </label>

        {/* Email */}
        <label className="block text-sm font-medium">
          Email Address
          <input
            type="email"
            value={user.email}
            readOnly
            disabled
            className={fieldClass}
          />
          <span className="mt-1 block text-xs text-[#73817b]">
            Email address cannot be changed.
          </span>
        </label>

        {/* Phone */}
        <label className="block text-sm font-medium">
          Phone Number
          <input
            type="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            pattern="[+]?[0-9]{8,15}"
            maxLength={16}
            title="Enter a valid phone number"
            disabled={mutation.isPending}
            placeholder="Enter your phone number"
            className={fieldClass}
          />
          <span className="mt-1 block text-xs text-[#73817b]">
            Leave empty to keep your current number.
          </span>
        </label>

        {/* Role */}
        <label className="block text-sm font-medium">
          Account Role
          <input value={user.role} readOnly disabled className={fieldClass} />
        </label>
      </div>

      {/* Save Button */}
      <button
        type="submit"
        disabled={mutation.isPending}
        className="mt-6 flex items-center justify-center gap-2 rounded-full bg-[#08613f] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#064d34] disabled:opacity-50"
      >
        {mutation.isPending ? "Saving changes..." : "Save Changes"}
      </button>
    </form>
  );
}

export default function DashboardProfile() {
  const userQuery = useGetMe();

  const user = userQuery.data?.data;

  // Loading State
  if (userQuery.isPending) {
    return (
      <div className="space-y-5 animate-pulse">
        <div className="h-8 w-48 rounded-lg bg-gray-200" />

        <div className="h-40 rounded-[20px] bg-gray-200" />

        <div className="h-80 rounded-[20px] bg-gray-200" />
      </div>
    );
  }

  // Error State
  if (userQuery.isError || !user) {
    return (
      <div className="rounded-[20px] border border-[#edf0ec] bg-white p-8 text-center">
        <p className="font-semibold">Unable to load profile information.</p>

        <button
          type="button"
          onClick={() => void userQuery.refetch()}
          className="mt-4 rounded-full bg-[#08613f] px-5 py-2 text-sm text-white"
        >
          Try Again
        </button>
      </div>
    );
  }

  // Generate user initials
  const initials = user.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  // Account creation date
  const joinedDate = new Date(user.createdAt).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  const roleLabel = user.role === "ADMIN" ? "Administrator" : "Staff Member";

  return (
    <div className="space-y-6">
      {/* Page Heading */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-[2px] text-[#08613f]">
          Account Settings
        </p>

        <h1 className="mt-2 text-2xl font-bold sm:text-3xl">My Profile</h1>

        <p className="mt-2 text-sm text-[#73817b]">
          Manage your account information and security.
        </p>
      </div>

      {/* Profile Overview */}
      <section className="overflow-hidden rounded-[22px] border border-[#e9eee9] bg-white shadow-sm">
        <div className="h-24 bg-[#031f14]" />

        <div className="px-5 pb-6 sm:px-7">
          <div className="-mt-11 flex flex-wrap items-end gap-4">
            {/* User Avatar */}
            <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-white bg-[#ffcc00] text-3xl font-bold text-[#052b24] shadow-sm">
              {initials || "U"}
            </div>

            <div className="min-w-0 flex-1 pb-1">
              <h2 className="truncate text-xl font-bold">{user.name}</h2>

              <p className="mt-1 truncate text-sm text-[#73817b]">
                {user.email}
              </p>
            </div>

            {/* Role Badge */}
            <span
              className={`mb-1 rounded-full px-4 py-2 text-xs font-semibold ${
                user.role === "ADMIN"
                  ? "bg-purple-50 text-purple-700"
                  : "bg-[#edf7f1] text-[#08613f]"
              }`}
            >
              {roleLabel}
            </span>
          </div>

          {/* Account Information */}
          <div className="mt-7 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl bg-[#faf7f0] p-4">
              <div className="flex items-center gap-2 text-[#73817b]">
                <ShieldCheck size={17} />

                <span className="text-xs">Account Status</span>
              </div>

              <p className="mt-2 text-sm font-semibold text-[#08613f]">
                {user.isActive ? "Active" : "Inactive"}
              </p>
            </div>

            <div className="rounded-xl bg-[#faf7f0] p-4">
              <div className="flex items-center gap-2 text-[#73817b]">
                <UserRound size={17} />

                <span className="text-xs">Account Role</span>
              </div>

              <p className="mt-2 text-sm font-semibold">{user.role}</p>
            </div>

            <div className="rounded-xl bg-[#faf7f0] p-4">
              <div className="flex items-center gap-2 text-[#73817b]">
                <CalendarDays size={17} />

                <span className="text-xs">Member Since</span>
              </div>

              <p className="mt-2 text-sm font-semibold">{joinedDate}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Profile and Security */}
      <div className="grid gap-6 xl:grid-cols-2">
        {/* Personal Information */}
        <ProfileInformation
          key={`${user.id}-${user.updatedAt ?? ""}`}
          user={user}
        />

        {/* Change Password */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <LockKeyhole size={19} className="text-[#08613f]" />

            <h2 className="text-lg font-bold">Account Security</h2>
          </div>

          <ChangePasswordForm />
        </div>
      </div>
    </div>
  );
}
