import Link from "next/link";

import RestaurantSettingsForm from "@/components/admin/restaurant-settings-form";

export const instant = false;

// Website pages.
const websitePages = [
  {
    slug: "about",
    name: "About Us",
    description: "Manage your restaurant introduction and information.",
  },
  {
    slug: "terms",
    name: "Terms & Conditions",
    description: "Manage your website terms and customer rules.",
  },
  {
    slug: "refund-policy",
    name: "Refund & Cancellation",
    description: "Manage cancellation and refund information.",
  },
  {
    slug: "privacy-policy",
    name: "Privacy Policy",
    description: "Manage customer privacy and data information.",
  },
];

export default function RestaurantSettingsPage() {
  return (
    <div className="space-y-10">
      {/* Restaurant Settings */}
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-[#052b24]">
            Restaurant Settings
          </h1>

          <p className="mt-2 text-sm text-[#73817b]">
            Manage your restaurant information and opening hours.
          </p>
        </div>

        <RestaurantSettingsForm />
      </div>

      {/* Website Content Management */}
      <section className="space-y-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-[2px] text-[#08613f]">
            Website Management
          </p>

          <h2 className="mt-2 text-2xl font-bold text-[#052b24]">
            Website Pages
          </h2>

          <p className="mt-2 text-sm text-[#73817b]">
            Edit the content of your website pages without changing their
            existing design.
          </p>
        </div>

        {/* Page Cards */}
        <div className="grid gap-4 sm:grid-cols-2">
          {websitePages.map((page) => (
            <Link
              key={page.slug}
              href={`/dashboard/admin/restaurant-settings/pages/${page.slug}`}
              className="group rounded-2xl border border-[#e3eae4] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#08613f]/40 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-base font-bold text-[#052b24] transition group-hover:text-[#08613f]">
                    {page.name}
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-[#73817b]">
                    {page.description}
                  </p>
                </div>

                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#edf7f1] text-[#08613f] transition group-hover:bg-[#08613f] group-hover:text-white">
                  →
                </span>
              </div>

              <div className="mt-5 border-t border-[#edf0ed] pt-4">
                <span className="text-xs font-bold tracking-wide text-[#08613f]">
                  EDIT PAGE →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
