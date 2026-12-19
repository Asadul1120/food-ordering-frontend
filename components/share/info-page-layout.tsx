"use client";

import Link from "next/link";

import { usePublicContentPage } from "@/hooks/content-page.hook";
import FoodCategoryNav from "./FoodCategoryNav";

interface Props {
  slug: string;
}

export default function InfoPageLayout({ slug }: Props) {
  const query = usePublicContentPage(slug);

  const page = query.data?.data;

  // Loading state.
  if (query.isPending) {
    return (
      <div className="flex min-h-[400px] items-center justify-center bg-[#faf7f0]">
        <p className="text-sm text-[#73817b]">Loading page...</p>
      </div>
    );
  }

  // Error state.
  if (query.isError || !page) {
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center gap-4 bg-[#faf7f0] px-4 text-center text-[#052b24]">
        <h1 className="text-2xl font-bold">Page Unavailable</h1>

        <p className="text-sm text-[#73817b]">
          This page could not be loaded. Please try again.
        </p>

        <button
          type="button"
          onClick={() => void query.refetch()}
          className="rounded-full bg-[#08613f] px-6 py-3 text-sm font-semibold text-white"
        >
          Try Again
        </button>

        <Link
          href="/"
          className="text-sm font-semibold text-[#08613f] underline"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#faf7f0] text-[#052b24] pt-[60px] md:pt-0">
      <FoodCategoryNav />
      {/* Page Heading */}

      <section className="border-b border-[#dce8e0] bg-[#edf7f1]">
        <div className="mx-auto flex max-w-[1166px] flex-col justify-between gap-6 py-10 sm:flex-row sm:items-center md:py-12">
          <div>
            <p className="text-[11px] font-bold tracking-[2px] text-[#08613f]">
              {page.eyebrow}
            </p>

            <h1 className="mt-2 text-[30px] font-bold leading-tight tracking-tight text-[#052b24] md:text-[36px]">
              {page.title}
            </h1>

            <p className="mt-2 max-w-[760px] text-[14px] leading-6 text-[#73817b]">
              {page.description}
            </p>
          </div>

          <div className="shrink-0">
            <Link
              href="/"
              className="inline-flex h-[44px] items-center justify-center rounded-full bg-[#08613f] px-6 text-[13px] font-bold text-white transition hover:bg-[#06512e]"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </section>

      {/* Dynamic Page Sections */}
      <main className="px-4 py-10 md:py-14">
        <div className="mx-auto max-w-[900px] space-y-5">
          {page.sections.map((section, index) => (
            <section
              key={`${section.heading}-${index}`}
              className="rounded-[17px] border border-[#e7ece7] bg-white p-5 shadow-[0_1px_3px_rgba(15,45,30,0.07)] sm:p-7"
            >
              <h2 className="text-[17px] font-bold leading-6 text-[#052b24]">
                {section.heading}
              </h2>

              {/* Paragraphs */}
              <div className="mt-3 space-y-3 text-[13px] leading-7 text-[#58665f]">
                {section.body
                  .split(/\n\s*\n/)
                  .filter((paragraph) => paragraph.trim())
                  .map((paragraph, paragraphIndex) => (
                    <p key={paragraphIndex}>{paragraph}</p>
                  ))}
              </div>

              {/* Bullet Points */}
              {section.bullets.length > 0 && (
                <ul className="mt-3 list-disc space-y-2 pl-5 text-[13px] leading-7 text-[#58665f] marker:text-[#08613f]">
                  {section.bullets.map((bullet, bulletIndex) => (
                    <li key={bulletIndex}>{bullet}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {/* Contact Section */}
          <section className="flex flex-col gap-5 rounded-[18px] bg-[#052b24] p-6 text-white sm:flex-row sm:items-center sm:justify-between md:p-8">
            <div>
              <h2 className="text-[19px] font-bold">Need more information?</h2>

              <p className="mt-2 max-w-[560px] text-[13px] leading-6 text-white/75">
                If you have a question about our service, an order or any of
                these policies, please contact the Side Kitchen team.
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
