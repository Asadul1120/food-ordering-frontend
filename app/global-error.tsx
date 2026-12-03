"use client";

import { useEffect } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";

import {
  AlertTriangle,
  RefreshCw,
  Home,
  UtensilsCrossed,
  ArrowRight,
} from "lucide-react";

import "./globals.css";

// Website Font
const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  display: "swap",
});

// Global Error Props
type GlobalErrorProps = {
  error: Error & { digest?: string };
  retry: () => void;
};

export default function GlobalError({ error, retry }: GlobalErrorProps) {
  // Log Error for debugging
  useEffect(() => {
    console.error("Global Application Error:", error);
  }, [error]);

  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <head>
        <title>Something Went Wrong | Side Kitchen Café</title>
      </head>

      <body className="min-h-screen bg-[#faf7f0] font-sans text-[#052b24] antialiased">
        <main className="flex min-h-svh items-center justify-center overflow-hidden px-4 py-12">
          {/* Background Decoration */}
          <div className="pointer-events-none fixed -left-24 top-10 size-72 rounded-full bg-[#edf7f1] blur-3xl" />

          <div className="pointer-events-none fixed -bottom-24 -right-20 size-80 rounded-full bg-[#fff0c2] blur-3xl" />

          {/* Error Card */}
          <div className="relative z-10 w-full max-w-[760px] rounded-[24px] border border-[#edf0ec] bg-white px-6 py-12 text-center shadow-[0_8px_35px_rgba(5,43,36,0.06)] sm:px-12 sm:py-16">
            {/* Brand */}
            <div className="mb-8">
              <h2 className="text-3xl font-extrabold tracking-tight text-[#031f14]">
                Side Kitchen
                <span className="text-[#ffcc00]">.</span>
              </h2>

              <p className="mt-2 text-[10px] font-semibold tracking-[3px] text-[#73817b]">
                CAFÉ MANAGEMENT SYSTEM
              </p>
            </div>

            {/* Error Icon */}
            <div className="relative mx-auto flex size-[100px] items-center justify-center rounded-full bg-[#fff0e8]">
              <AlertTriangle
                size={46}
                strokeWidth={1.7}
                className="text-[#e76b32]"
                aria-hidden="true"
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
              Sorry! Something unexpected happened while loading Side Kitchen
              Café. Please try again in a moment. We appreciate your patience.
            </p>

            {/* Error Reference */}
            {error.digest && (
              <p className="mt-4 break-all text-xs text-[#73817b]">
                Error Reference: {error.digest}
              </p>
            )}

            {/* Action Buttons */}
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              {/* Try Again */}
              <button
                type="button"
                onClick={() => retry()}
                className="inline-flex h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#08613f] px-7 text-[14px] font-bold text-white transition hover:bg-[#064d33] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#08613f] sm:w-auto"
              >
                <RefreshCw size={18} aria-hidden="true" />
                Try Again
              </button>

              {/* Back Home */}
              <a
                href="/"
                className="inline-flex h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#ffcc00] px-7 text-[14px] font-bold text-[#052b24] transition hover:bg-[#f2c200] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#08613f] sm:w-auto"
              >
                <Home size={18} aria-hidden="true" />
                Back to Home
              </a>
            </div>

            {/* Helpful Links */}
            <div className="mt-10 border-t border-[#edf0ec] pt-7">
              <p className="text-[13px] font-medium text-[#73817b]">
                You can also explore our website
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
                {/* Explore Menu */}
                <a
                  href="/foods"
                  className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#08613f] transition hover:text-[#052b24] hover:underline"
                >
                  <UtensilsCrossed size={17} aria-hidden="true" />
                  Explore Menu
                </a>

                {/* Contact */}
                <a
                  href="/contact"
                  className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#08613f] transition hover:text-[#052b24] hover:underline"
                >
                  Contact Us
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
