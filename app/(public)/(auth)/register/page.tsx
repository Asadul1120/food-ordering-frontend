"use client";

import Link from "next/link";
import { useRestaurantSetting } from "@/hooks/restaurant-setting.hook";
import Image from "next/image";
import GuestGuard from "@/components/auth/guest-guard";
import { Check } from "lucide-react";
import RegisterForm from "@/components/form/register-form";

const benefits = [
  "Track your orders live",
  "Save addresses for faster checkout",
  "Reorder your favorites in a tap",
];




export default function RegisterPage() {
  const setting = useRestaurantSetting().data?.data;
  const name = setting?.name ?? "";

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#faf7f0]   pt-22 sm:p-6">
      <div className="grid w-full max-w-[896px] overflow-hidden rounded-[24px] bg-white shadow-[0_18px_35px_rgba(10,55,35,0.14)] md:min-h-[658px] md:grid-cols-2">
        {/* LEFT SIDE */}
        <section className="flex flex-col justify-between bg-[linear-gradient(145deg,#032719_0%,#07583b_100%)] px-8 py-9 text-white sm:px-10 md:min-h-[658px]">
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
          <div className="my-10 max-w-[370px]">
            <h1 className="text-[28px] font-bold leading-[1.35] tracking-tight">
              Join us for
              <br />
              <span className="text-[#ffd83d]">fresh moments.</span>
            </h1>

            <div className="mt-5 space-y-3">
              {benefits.map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <Check
                    size={17}
                    className="shrink-0 text-[#ffd83d]"
                    strokeWidth={2}
                    aria-hidden="true"
                  />

                  <p className="text-[14px] text-gray-100">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <p className="text-[12px] text-white/65">
            {setting?.address || "Savar, Dhaka"} · 10 AM– 10 PM
          </p>
        </section>

        {/* RIGHT SIDE */}
        <section className="flex flex-col justify-center bg-white px-8 py-10 sm:px-10 md:px-10">
          {/* Heading */}
          <div className="mb-6">
            <h2 className="text-[29px] font-bold tracking-tight text-[#063c2b]">
              Create your account
            </h2>

            <p className="mt-1 text-[13px] text-[#747474]">
              It only takes a minute.
            </p>
          </div>

          {/* Registration Form */}
          <GuestGuard>
            <RegisterForm />
          </GuestGuard>

          {/* Login Link */}
          <p className="mt-[21px] text-[13px] text-gray-700">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-semibold text-[#086442] transition hover:text-[#043b29]"
            >
              Sign in
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}
