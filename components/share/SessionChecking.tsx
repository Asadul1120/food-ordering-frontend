import {
  ShieldCheck,
  ClipboardList,
  UserRound,
  LoaderCircle,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

type SessionRole = "admin" | "staff" | "customer";

interface SessionCheckingProps {
  role: SessionRole;
}

const roleContent: Record<
  SessionRole,
  {
    label: string;
    title: string;
    description: string;
    Icon: LucideIcon;
  }
> = {
  admin: {
    label: "ADMIN WORKSPACE",
    title: "Preparing your admin workspace",
    description:
      "We are securely verifying your admin account and permissions.",
    Icon: ShieldCheck,
  },

  staff: {
    label: "STAFF WORKSPACE",
    title: "Preparing your staff workspace",
    description:
      "We are checking your staff account and preparing your workspace.",
    Icon: ClipboardList,
  },

  customer: {
    label: "CUSTOMER ACCOUNT",
    title: "Welcome back!",
    description:
      "We are securely verifying your account and preparing everything for you.",
    Icon: UserRound,
  },
};

export default function SessionChecking({ role }: SessionCheckingProps) {
  const { label, title, description, Icon } = roleContent[role];

  return (
    <main
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#faf7f0] px-4 py-10"
    >
      <span className="sr-only">{title}</span>

      {/* Background Decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#e6f2e9_0%,_transparent_55%)]"
      />

      {/* Loading Content */}
      <div className="relative w-full max-w-md">
        {/* Brand */}
        <div className="mb-6 text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#031f14]">
            Side Kitchen
            <span className="text-[#ffcc00]">.</span>
          </h2>

          <p className="mt-2 text-[10px] font-semibold tracking-[3px] text-[#73817b]">
            CAFÉ MANAGEMENT SYSTEM
          </p>
        </div>

        {/* Main Card */}
        <div className="rounded-[28px] border border-[#e7ece7] bg-white/95 p-7 text-center shadow-[0_20px_60px_rgba(3,31,20,0.08)] sm:p-9">
          {/* Role Icon */}
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#edf7f1] text-[#08613f]">
            <Icon size={30} strokeWidth={1.8} />
          </div>

          {/* Role Badge */}
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#e1eee4] bg-[#f7faf7] px-3 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4e9a72] opacity-60 motion-reduce:animate-none" />

              <span className="relative h-2 w-2 rounded-full bg-[#08613f]" />
            </span>

            <span className="text-[10px] font-bold tracking-[2px] text-[#08613f]">
              {label}
            </span>
          </div>

          {/* Title */}
          <h1 className="mt-5 text-xl font-bold tracking-tight text-[#052b24] sm:text-2xl">
            {title}
          </h1>

          {/* Description */}
          <p className="mx-auto mt-3 max-w-[310px] text-sm leading-6 text-[#73817b]">
            {description}
          </p>

          {/* Loading Progress */}
          <div className="relative mt-8 h-1.5 overflow-hidden rounded-full bg-[#edf2ed]">
            <div className="absolute inset-y-0 left-0 w-2/5 animate-pulse rounded-full bg-[#08613f] motion-reduce:animate-none" />
          </div>

          {/* Loading Status */}
          <div className="mt-5 flex items-center justify-center gap-2 text-xs font-semibold text-[#08613f]">
            <LoaderCircle
              size={15}
              className="animate-spin motion-reduce:animate-none"
            />

            <span>Checking your secure session...</span>
          </div>
        </div>

        {/* Footer */}
        <p className="mt-6 text-center text-[10px] font-medium tracking-[2px] text-[#91a098]">
          YOUR ACCOUNT IS PROTECTED
        </p>
      </div>
    </main>
  );
}
