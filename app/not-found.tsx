import Link from "next/link";

import {
  Home,
  UtensilsCrossed,
  ArrowRight,
  Search,
  PackageSearch,
} from "lucide-react";

import Header from "@/components/share/Header";
import Footer from "@/components/share/Footer";

export default function NotFound() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-[#faf7f0] text-[#052b24]">
      {/* Existing Website Header */}
      <Header />

      {/* Main Content */}
      <main className="flex flex-1 flex-col pt-[111px]">
        <section className="relative flex flex-1 items-center justify-center overflow-hidden bg-[#faf7f0] px-4 py-14">
          {/* Background Decoration */}
          <div className="pointer-events-none absolute -left-24 top-10 size-72 rounded-full bg-[#edf7f1] blur-3xl" />

          <div className="pointer-events-none absolute -bottom-24 -right-20 size-80 rounded-full bg-[#fff0c2] blur-3xl" />

          {/* Not Found Card */}
          <div className="relative z-10 w-full max-w-[760px] rounded-[24px] border border-[#edf0ec] bg-white px-6 py-12 text-center shadow-[0_8px_35px_rgba(5,43,36,0.06)] sm:px-12 sm:py-16">
            {/* 404 Icon */}
            <div className="relative mx-auto flex size-[100px] items-center justify-center rounded-full bg-[#edf7f1]">
              <UtensilsCrossed
                size={43}
                strokeWidth={1.7}
                className="text-[#08613f]"
              />

              <span className="absolute -right-2 -top-2 flex size-9 items-center justify-center rounded-full border-[3px] border-white bg-[#ffcc00] text-[11px] font-extrabold text-[#052b24]">
                !
              </span>
            </div>

            {/* Error Code */}
            <p className="mt-7 text-[15px] font-bold tracking-[4px] text-[#08613f]">
              ERROR 404
            </p>

            {/* Heading */}
            <h1 className="mt-3 text-[32px] font-extrabold leading-tight tracking-tight text-[#052b24] sm:text-[42px]">
              Oops! Page Not Found
            </h1>

            {/* Description */}
            <p className="mx-auto mt-4 max-w-[470px] text-[14px] leading-7 text-[#73817b] sm:text-[15px]">
              Looks like this page has gone missing from our menu. The page you
              are looking for may have been moved, deleted, or the link might be
              incorrect.
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              {/* Back to Home */}
              <Link
                href="/"
                className="inline-flex h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#ffcc00] px-7 text-[14px] font-bold text-[#052b24] transition hover:bg-[#f2c200] sm:w-auto"
              >
                <Home size={18} />
                Back to Home
              </Link>

              {/* Explore Menu */}
              <Link
                href="/foods"
                className="inline-flex h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#08613f] px-7 text-[14px] font-bold text-white transition hover:bg-[#064d33] sm:w-auto"
              >
                <UtensilsCrossed size={18} />
                Explore Menu
                <ArrowRight size={16} />
              </Link>
            </div>

            {/* Helpful Links */}
            <div className="mt-10 border-t border-[#edf0ec] pt-7">
              <p className="text-[13px] font-medium text-[#73817b]">
                Looking for something else?
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
                {/* Track Order */}
                <Link
                  href="/track-order"
                  className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#08613f] transition hover:text-[#052b24] hover:underline"
                >
                  <PackageSearch size={17} />
                  Track Order
                </Link>

                {/* Contact */}
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#08613f] transition hover:text-[#052b24] hover:underline"
                >
                  <Search size={16} />
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Existing Website Footer */}
      <Footer />
    </div>
  );
}
