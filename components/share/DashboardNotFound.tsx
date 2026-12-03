import Link from "next/link";

import {
  ArrowLeft,
  ArrowRight,
  Home,
  LayoutDashboard,
  ShieldCheck,
  ClipboardList,
  SearchX,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

type DashboardRole = "admin" | "staff";

interface DashboardNotFoundProps {
  role: DashboardRole;
}

const roleContent: Record<
  DashboardRole,
  {
    label: string;
    dashboardName: string;
    dashboardHref: string;
    description: string;
    Icon: LucideIcon;
  }
> = {
  admin: {
    label: "ADMIN WORKSPACE",
    dashboardName: "Admin Dashboard",
    dashboardHref: "/dashboard/admin",
    description:
      "The page you are looking for may have been moved, deleted, or the URL might be incorrect. Let's get you back to your admin workspace.",
    Icon: ShieldCheck,
  },

  staff: {
    label: "STAFF WORKSPACE",
    dashboardName: "Staff Dashboard",
    dashboardHref: "/dashboard/staff",
    description:
      "This page is not available in your staff workspace. It may have been moved, deleted, or the URL might be incorrect.",
    Icon: ClipboardList,
  },
};

export default function DashboardNotFound({ role }: DashboardNotFoundProps) {
  const content = roleContent[role];
  const Icon = content.Icon;

  return (
    <section className="relative flex min-h-[65vh] items-center justify-center overflow-hidden rounded-[22px] bg-[#faf7f0] px-4 py-10 text-[#052b24]">
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-20 top-0 size-64 rounded-full bg-[#edf7f1] blur-3xl" />

      <div className="pointer-events-none absolute -bottom-20 -right-20 size-64 rounded-full bg-[#fff0c2] blur-3xl" />

      {/* Main Card */}
      <div className="relative z-10 w-full max-w-[650px] rounded-[24px] border border-[#edf0ec] bg-white px-6 py-10 text-center shadow-[0_8px_35px_rgba(5,43,36,0.06)] sm:px-12 sm:py-14">
        {/* Workspace Brand */}
        <div className="mb-7">
          <h2 className="text-2xl font-extrabold tracking-tight text-[#031f14]">
            Side Kitchen
            <span className="text-[#ffcc00]">.</span>
          </h2>

          <p className="mt-1 text-[9px] font-semibold tracking-[3px] text-[#73817b]">
            CAFÉ MANAGEMENT SYSTEM
          </p>
        </div>

        {/* Role Badge */}
        <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-[#e1eee4] bg-[#f7faf7] px-4 py-2">
          <Icon size={15} className="text-[#08613f]" />

          <span className="text-[10px] font-bold tracking-[2px] text-[#08613f]">
            {content.label}
          </span>
        </div>

        {/* 404 Icon */}
        <div className="relative mx-auto mt-7 flex size-[105px] items-center justify-center rounded-full bg-[#edf7f1]">
          <SearchX size={48} strokeWidth={1.6} className="text-[#08613f]" />

          <span className="absolute -right-1 -top-1 flex size-9 items-center justify-center rounded-full border-[3px] border-white bg-[#ffcc00] text-xs font-extrabold text-[#052b24]">
            !
          </span>
        </div>

        {/* Error Code */}
        <p className="mt-7 text-[15px] font-extrabold tracking-[5px] text-[#08613f]">
          ERROR 404
        </p>

        {/* Heading */}
        <h1 className="mt-3 text-[29px] font-extrabold leading-tight tracking-tight text-[#052b24] sm:text-[38px]">
          Page Not Found!
        </h1>

        {/* Description */}
        <p className="mx-auto mt-4 max-w-[440px] text-[13px] leading-7 text-[#73817b] sm:text-sm">
          {content.description}
        </p>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          {/* Back to Dashboard */}
          <Link
            href={content.dashboardHref}
            className="inline-flex h-[48px] items-center justify-center gap-2 rounded-full bg-[#08613f] px-7 text-sm font-bold text-white transition hover:bg-[#064d33] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#08613f]"
          >
            <LayoutDashboard size={17} />
            Back to {role === "admin" ? "Admin" : "Staff"}
          </Link>

          {/* Back to Home */}
          <Link
            href="/"
            className="inline-flex h-[48px] items-center justify-center gap-2 rounded-full bg-[#ffcc00] px-7 text-sm font-bold text-[#052b24] transition hover:bg-[#f2c200] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#08613f]"
          >
            <Home size={17} />
            Back to Website
            <ArrowRight size={15} />
          </Link>
        </div>

        {/* Footer */}
        <div className="mt-9 border-t border-[#edf0ec] pt-6">
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-[#73817b]">
            <ArrowLeft size={14} />

            <span>
              Return to your {content.dashboardName} and continue working.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
