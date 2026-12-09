
import type { ReactNode } from "react";
import Link from "next/link";

type InfoPageLayoutProps = {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
};

// Shared layout for information pages.
export default function InfoPageLayout({
  eyebrow,
  title,
  description,
  children,
}: InfoPageLayoutProps) {
  return (
    <div className="bg-[#faf7f0] text-[#052b24]">

      {/* Page Heading */}
      <section className="border-b border-[#dce8e0] bg-[#edf7f1]">
        <div className="mx-auto max-w-[1166px] px-4 py-10 md:py-12">

          <p className="text-[11px] font-bold tracking-[2px] text-[#08613f]">
            {eyebrow}
          </p>

          <h1 className="mt-2 text-[30px] font-bold leading-tight tracking-tight text-[#052b24] md:text-[36px]">
            {title}
          </h1>

          <p className="mt-2 max-w-[760px] text-[14px] leading-6 text-[#73817b]">
            {description}
          </p>

        </div>
      </section>

      {/* Page Content */}
      <main className="px-4 py-10 md:py-14">
        <div className="mx-auto max-w-[900px] space-y-5">

          {children}

          {/* Contact Section */}
          <section className="flex flex-col gap-5 rounded-[18px] bg-[#052b24] p-6 text-white sm:flex-row sm:items-center sm:justify-between md:p-8">

            <div>
              <h2 className="text-[19px] font-bold">
                Need more information?
              </h2>

              <p className="mt-2 max-w-[560px] text-[13px] leading-6 text-white/75">
                If you have a question about our service, an order
                or any of these policies, please contact the Side
                Kitchen team.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex h-[44px] shrink-0 items-center justify-center rounded-full bg-[#ffcc00] px-6 text-[13px] font-bold text-[#052b24] transition hover:bg-[#f2c200]"
            >
              Contact Us
            </Link>

          </section>

        </div>
      </main>
    </div>
  );
}

// Reusable content section.
export function InfoSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-[17px] border border-[#e7ece7] bg-white p-5 shadow-[0_1px_3px_rgba(15,45,30,0.07)] sm:p-7">

      <h2 className="text-[17px] font-bold leading-6 text-[#052b24]">
        {title}
      </h2>

      <div className="mt-3 space-y-3 text-[13px] leading-7 text-[#58665f]">
        {children}
      </div>

    </section>
  );
}
