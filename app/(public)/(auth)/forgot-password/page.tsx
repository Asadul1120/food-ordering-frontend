"use client";

import Image from "next/image";

import { useRestaurantSetting } from "@/hooks/restaurant-setting.hook";
import GuestGuard from "@/components/auth/guest-guard";
import ForgotPasswordForm from "@/components/form/forgot-password-form";

export default function ForgotPasswordPage() {
  const setting = useRestaurantSetting().data?.data;

  const name = setting?.name ?? "";

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#faf7f0] p-4 sm:p-6">
      <div className="grid w-full max-w-[896px] overflow-hidden rounded-[24px] bg-white shadow-[0_18px_35px_rgba(10,55,35,0.14)] md:min-h-[500px] md:grid-cols-2">
        {/* LEFT SIDE */}
        <section className="flex min-h-[280px] flex-col justify-between bg-[linear-gradient(145deg,#032719_0%,#07583b_100%)] px-8 py-9 text-white sm:px-10 md:min-h-[500px]">
          {/* Brand Logo */}
          <div>
            <div className="relative inline-flex items-center">
              <Image
                src={setting?.logoUrl || "/images/logo.png"}
                alt={name || "Side Kitchen"}
                width={450}
                height={120}
                className="h-[120px] w-auto max-w-[450px] object-contain"
              />
            </div>

            <p className="ml-7 -mt-1 text-[10px] font-bold tracking-[2px] text-lime-300">
              FUSION CAFE
            </p>
          </div>

          {/* Welcome Content */}
          <div className="my-8 max-w-[370px]">
            <h1 className="text-[28px] font-bold leading-[1.35] tracking-tight sm:text-[29px]">
              Secure your
              <br />
              <span className="text-[#ffd83d]">account again.</span>
            </h1>

            <p className="mt-4 text-[14px] leading-[22px] text-gray-100">
              Forgot your password? Don't worry. We'll help you regain access to
              your account with a simple verification process.
            </p>
          </div>

          {/* Footer */}
          <p className="text-[12px] font-normal text-white/65">
            {setting?.address || "Savar, Dhaka"} · 10 AM– 10 PM
          </p>
        </section>

        {/* RIGHT SIDE */}
        <section className="flex flex-col justify-center bg-white px-8 py-10 sm:px-10 md:px-10">
          <GuestGuard>
            <ForgotPasswordForm />
          </GuestGuard>
        </section>
      </div>
    </main>
  );
}
