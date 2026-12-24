"use client";
import Link from "next/link";
import LoginForm from "@/components/form/login-form";
import { useRestaurantSetting } from "@/hooks/restaurant-setting.hook";
import Image from "next/image";
import GuestGuard from "@/components/auth/guest-guard";

export default function LoginPage() {
  const setting = useRestaurantSetting().data?.data;
  const name = setting?.name ?? "";

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#faf7f0] pt-22 sm:p-6">
      <div className="grid w-full max-w-[896px] overflow-hidden rounded-[24px] bg-white shadow-[0_18px_35px_rgba(10,55,35,0.14)] md:min-h-[448px] md:grid-cols-2">
        {/* LEFT SIDE */}
        <section className="flex min-h-[280px] flex-col justify-between bg-[linear-gradient(145deg,#032719_0%,#07583b_100%)] px-8 py-9 text-white sm:px-10 md:min-h-[448px]">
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
              Welcome back to
              <br />
              <span className="text-[#ffd83d]">good food.</span>
            </h1>

            <p className="mt-4 text-[14px] leading-[21px] text-gray-100">
              Sign in to track orders, save addresses and reorder your favorites
              faster.
            </p>
          </div>

          {/* Footer */}
          <p className="text-[12px] font-normal text-white/65">
            {setting?.address || "Savar, Dhaka"} · 10 AM– 10 PM
          </p>
        </section>

        {/* RIGHT SIDE */}
        <section className="flex flex-col justify-center bg-white px-8 py-10 sm:px-10 md:px-10">
          {/* Heading */}
          <div className="mb-6">
            <h2 className="text-[29px] font-bold tracking-tight text-[#063c2b]">
              Sign in
            </h2>

            <p className="mt-1 text-[13px] text-[#747474]">
              Welcome back. Enter your details to continue.
            </p>
          </div>

          {/* Login Form */}
          {/* <GuestGuard>
            <LoginForm />
          </GuestGuard> */}

          <GuestGuard>
            <LoginForm />
          </GuestGuard>

          {/* Bottom Links */}
          <div className="mt-[21px] flex items-center justify-between gap-3">
            <Link
              href="/forgot-password"
              className="text-[13px] font-medium text-[#086442] transition hover:text-[#043b29]"
            >
              Forgot password?
            </Link>

            <Link
              href="/register"
              className="text-[13px] font-medium text-[#086442] transition hover:text-[#043b29]"
            >
              Create an account
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
