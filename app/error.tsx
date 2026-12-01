"use client";

import Link from "next/link";

import {
  AlertTriangle,
  RefreshCw,
  Home,
  UtensilsCrossed,
  ArrowRight,
} from "lucide-react";

import Header from "@/components/share/Header";
import Footer from "@/components/share/Footer";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[#faf7f0] text-[#052b24]">
      {/* Website Header */}
      <Header />

      {/* Main Content */}
      <main className="flex flex-1 flex-col pt-[111px]">
        <section className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-14">
          {/* Background Decoration */}
          <div className="pointer-events-none absolute -left-24 top-10 size-72 rounded-full bg-[#edf7f1] blur-3xl" />

          <div className="pointer-events-none absolute -bottom-24 -right-20 size-80 rounded-full bg-[#fff0c2] blur-3xl" />

          {/* Error Card */}
          <div className="relative z-10 w-full max-w-[760px] rounded-[24px] border border-[#edf0ec] bg-white px-6 py-12 text-center shadow-[0_8px_35px_rgba(5,43,36,0.06)] sm:px-12 sm:py-16">
            {/* Error Icon */}
            <div className="relative mx-auto flex size-[100px] items-center justify-center rounded-full bg-[#fff0e8]">
              <AlertTriangle
                size={46}
                strokeWidth={1.7}
                className="text-[#e76b32]"
              />
            </div>

            {/* Error Code */}
            <p className="mt-7 text-[15px] font-bold tracking-[4px] text-[#e76b32]">
              ERROR 500
            </p>

            {/* Heading */}
            <h1 className="mt-3 text-[32px] font-extrabold leading-tight tracking-tight text-[#052b24] sm:text-[42px]">
              Something Went Wrong!
            </h1>

            {/* Description */}
            <p className="mx-auto mt-4 max-w-[470px] text-[14px] leading-7 text-[#73817b] sm:text-[15px]">
              Sorry! Something unexpected happened while processing your
              request. Our team is working to make things right. Please try
              again in a moment.
            </p>

            {/* Error Reference */}
            {error.digest && (
              <p className="mt-4 text-xs text-[#73817b]">
                Error reference: {error.digest}
              </p>
            )}

            {/* Action Buttons */}
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              {/* Try Again */}
              <button
                type="button"
                onClick={() => reset()}
                className="inline-flex h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#08613f] px-7 text-[14px] font-bold text-white transition hover:bg-[#064d33] sm:w-auto"
              >
                <RefreshCw size={18} />
                Try Again
              </button>

              {/* Back Home */}
              <Link
                href="/"
                className="inline-flex h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#ffcc00] px-7 text-[14px] font-bold text-[#052b24] transition hover:bg-[#f2c200] sm:w-auto"
              >
                <Home size={18} />
                Back to Home
              </Link>
            </div>

            {/* Helpful Links */}
            <div className="mt-10 border-t border-[#edf0ec] pt-7">
              <p className="text-[13px] font-medium text-[#73817b]">
                You can also explore our website
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
                <Link
                  href="/foods"
                  className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#08613f] hover:underline"
                >
                  <UtensilsCrossed size={17} />
                  Explore Menu
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#08613f] hover:underline"
                >
                  Contact Us
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Website Footer */}
      <Footer />
    </div>
  );
}
