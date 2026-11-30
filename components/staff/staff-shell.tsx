
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";

import {
  LayoutDashboard,
  ClipboardList,
  Package,
  ExternalLink,
  LogOut,
  ShieldCheck,
  Menu,
  X,
} from "lucide-react";

import { toast } from "sonner";

import { useGetMe, useLogout } from "@/hooks/auth.hook";
import { getErrorMessage } from "@/lib/utils";

const staffLinks = [
  {
    href: "/dashboard/staff",
    label: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    href: "/dashboard/staff/orders",
    label: "Manage orders",
    icon: ClipboardList,
  },
  {
    href: "/dashboard/staff/products",
    label: "Food availability",
    icon: Package,
  },
  {
    href: "/foods",
    label: "View menu",
    icon: ExternalLink,
  },
];

export default function StaffShell({
  children,
}: {
  children: ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();

  const [mobileOpen, setMobileOpen] = useState(false);

  const userQuery = useGetMe();
  const logout = useLogout();

  const user = userQuery.data?.data;

  // Check active navigation
  const isActiveRoute = (href: string) => {
    if (href === "/dashboard/staff") {
      return pathname === href;
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  // Logout staff
  const handleLogout = async () => {
    try {
      await logout.mutateAsync();

      setMobileOpen(false);
      router.replace("/login");
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  // Close sidebar after navigation
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Lock background scroll
  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;

      window.removeEventListener("keydown", handleEscape);
    };
  }, [mobileOpen]);

  // Session loading
  if (userQuery.isPending) {
    return (
      <div
        role="status"
        className="flex min-h-screen items-center justify-center bg-[#faf7f0] text-[#08613f]"
      >
        Checking staff access...
      </div>
    );
  }

  // Unauthenticated user
  if (userQuery.isError || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#faf7f0] p-6 text-[#052b24]">
        <div className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-sm">
          <h1 className="text-xl font-bold">
            Unable to verify your session
          </h1>

          <p className="mt-3 text-sm text-gray-500">
            Sign in with a staff account to continue.
          </p>

          <div className="mt-6 flex justify-center gap-3">
            <Link
              href="/login"
              className="rounded-full bg-[#08613f] px-5 py-2 text-sm text-white"
            >
              Sign in
            </Link>

            <button
              type="button"
              onClick={() => void userQuery.refetch()}
              className="rounded-full border px-5 py-2 text-sm"
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Staff role protection
  if (user.role !== "STAFF" || !user.isActive) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#faf7f0] p-6 text-[#052b24]">
        <ShieldCheck size={36} />

        <h1 className="text-2xl font-bold">
          Staff access required
        </h1>

        <Link
          href="/"
          className="rounded-full bg-[#08613f] px-6 py-3 text-sm text-white"
        >
          Back to website
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf7f0] text-[#052b24]">
      {/* Mobile Overlay */}
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-[60] bg-[#071b15]/55 lg:hidden"
        />
      )}

      {/* Dashboard Sidebar */}
      <aside
        id="staff-navigation"
        className={`fixed inset-y-0 left-0 z-[70] flex w-[240px] flex-col bg-[#031f14] px-5 py-7 text-white transition-transform duration-300 lg:z-30 lg:visible lg:translate-x-0 ${
          mobileOpen
            ? "visible translate-x-0"
            : "invisible -translate-x-full"
        }`}
      >
        {/* Sidebar Brand */}
        <div className="flex items-center justify-between">
          <Link
            href="/dashboard/staff"
            className="text-2xl font-bold"
          >
            Side Kitchen
            <span className="text-[#ffcc00]">.</span>
          </Link>

          <button
            type="button"
            aria-label="Close sidebar"
            onClick={() => setMobileOpen(false)}
            className="lg:hidden"
          >
            <X size={22} />
          </button>
        </div>

        <p className="mt-1 text-xs tracking-[2px] text-white/50">
          STAFF WORKSPACE
        </p>

        {/* Navigation Links */}
        <nav
          aria-label="Staff navigation"
          className="mt-10 flex-1 space-y-2 overflow-y-auto"
        >
          {staffLinks.map((item) => {
            const Icon = item.icon;
            const active = isActiveRoute(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition-colors ${
                  active
                    ? "bg-[#ffcc00] font-semibold text-[#052b24]"
                    : "text-white hover:bg-white/10"
                }`}
              >
                <Icon size={18} />

                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Staff Profile */}
        <div className="mt-auto border-t border-white/10 pt-5">
          <p className="truncate text-sm font-semibold">
            {user.name}
          </p>

          <p className="mt-1 truncate text-xs text-white/50">
            {user.email}
          </p>

          <button
            type="button"
            onClick={handleLogout}
            disabled={logout.isPending}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-white/20 px-4 py-3 text-sm hover:bg-white/10 disabled:opacity-50 lg:hidden"
          >
            <LogOut size={16} />

            {logout.isPending ? "Signing out..." : "Sign out"}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="min-w-0 lg:pl-[240px]">
        {/* Mobile Header */}
        <header className="sticky top-0 z-40 flex h-16 items-center gap-3 border-b border-[#e4ebe5] bg-white px-4 lg:hidden">
          <button
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="staff-navigation"
            onClick={() => setMobileOpen(true)}
            className="flex h-10 w-10 items-center justify-center rounded-lg hover:bg-[#edf7f1]"
          >
            <Menu size={23} />
          </button>

          <Link
            href="/dashboard/staff"
            className="truncate font-bold"
          >
            Side Kitchen Dashboard
          </Link>
        </header>

        {/* Desktop Header */}
        <header className="hidden border-b border-[#e4ebe5] bg-white px-8 py-4 lg:block">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs text-[#73817b]">
                Side Kitchen Café
              </p>

              <p className="mt-1 text-base font-semibold">
                Staff dashboard
              </p>
            </div>

            <div className="flex items-center gap-4">
              <span className="rounded-full bg-[#edf7f1] px-3 py-1 text-xs font-semibold text-[#08613f]">
                STAFF
              </span>

              <button
                type="button"
                onClick={handleLogout}
                disabled={logout.isPending}
                className="flex items-center gap-2 rounded-full border border-[#d5ddd8] px-4 py-2 text-sm disabled:opacity-50"
              >
                <LogOut size={16} />

                {logout.isPending
                  ? "Signing out..."
                  : "Sign out"}
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="mx-auto max-w-[1500px] p-4 sm:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}


