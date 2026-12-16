
"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import Link from "next/link";

import { ShoppingCart, Menu, PhoneCall } from "lucide-react";

import Logo from "./logo";
import CartCount from "./cart-count";
import HeaderAccount from "./header-account";
import MobileMenu from "./mobile-menu";

import HeaderSearchForm from "@/components/share/HeaderSearchForm";
import { useRestaurantSetting } from "@/hooks/restaurant-setting.hook";
import RestaurantStatus from "./restaurant-status";

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffcc00]";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const menuButton = useRef<HTMLButtonElement>(null);

  const setting = useRestaurantSetting().data?.data;

  const phone = setting?.phone;

  // Close Mobile Menu
  const closeMenu = useCallback(() => {
    setMenuOpen(false);

    menuButton.current?.focus({
      preventScroll: true,
    });
  }, []);

  // Close Mobile Menu on Desktop
  useEffect(() => {
    if (!menuOpen) return;

    const desktop = window.matchMedia("(min-width: 768px)");

    const handleResize = () => {
      if (desktop.matches) {
        setMenuOpen(false);
      }
    };

    desktop.addEventListener("change", handleResize);

    return () => desktop.removeEventListener("change", handleResize);
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 text-white shadow-[0_4px_18px_rgba(3,31,20,0.14)]">
      {/* ================= TOP BAR ================= */}

      <div className="bg-[#02170f]">
        <div className="relative mx-auto flex min-h-[33px] max-w-[1220px] items-center justify-between gap-2 px-3 text-[11px] font-medium text-[#dcebe2] sm:px-4 sm:text-xs">
          {/* Left Information */}
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5">
              <RestaurantStatus />
            </span>
          </div>

          {/* Center Information */}
          {setting?.deliveryArea && (
            <span className="absolute left-1/2 hidden -translate-x-1/2 whitespace-nowrap md:block">
              {setting.deliveryArea}
            </span>
          )}

          {/* Right Information */}
          {phone && (
            <a
              href={`tel:${phone}`}
              aria-label="Call now"
              className={`group ml-auto inline-flex min-h-[33px] items-center gap-1.5 rounded-sm transition hover:text-white ${focusRing}`}
            >
              <span>bKash · Cash on Delivery</span>

              {/* Call Now */}
              <span className="ml-1 inline-flex items-center gap-2 text-[#ffcc00] sm:ml-3 sm:border-l sm:border-white/20 sm:pl-4">
                <PhoneCall size={14} aria-hidden="true" />

                <span className="hidden font-semibold group-hover:underline sm:inline">
                  Call now
                </span>
              </span>
            </a>
          )}
        </div>
      </div>
      {/* ================= MAIN HEADER ================= */}

      <div className="bg-gradient-to-r from-[#031f14] via-[#093e2a] to-[#031f14]">
        <div className="mx-auto flex max-w-[1220px] flex-wrap items-center gap-x-3 px-3 py-2.5 sm:px-4 md:min-h-[78px] md:flex-nowrap md:gap-x-5 md:py-0 lg:gap-x-8">
          {/* ================= MOBILE MENU ================= */}

          <button
            ref={menuButton}
            type="button"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-haspopup="dialog"
            onClick={() => setMenuOpen(true)}
            className={`
              grid
              h-11
              w-11
              shrink-0
              place-items-center
              rounded-full
              border
              border-white/15
              bg-white/5
              transition
              hover:bg-white/10
              md:hidden
              ${focusRing}
            `}
          >
            <Menu size={23} aria-hidden="true" />
          </button>

          {/* ================= LOGO ================= */}

          <div className="flex min-w-0 flex-1  md:flex-none md:justify-start">
            <Logo />
          </div>

          {/* ================= SEARCH BAR ================= */}

          <div className="order-last mt-2.5 flex w-full min-w-0 justify-center md:order-none md:mx-auto md:mt-0 md:max-w-[570px] md:flex-1">
            <HeaderSearchForm placeholder="Search biryani, coffee, sandwich..." />
          </div>

          {/* ================= RIGHT ACTIONS ================= */}

          <div className="flex shrink-0 items-center gap-5">
            {/* User Account */}
            <div className="hidden items-center gap-5 md:flex">
              <HeaderAccount />

              {/* Vertical Divider */}
              <span aria-hidden="true" className="h-6 w-px bg-white/15" />
            </div>

            {/* ================= CART BUTTON ================= */}

            <Link
              href="/cart"
              aria-label="Shopping cart"
              className={`
                group
                relative
                inline-flex
                h-11
                min-w-11
                items-center
                justify-center
                gap-2
                rounded-full
                border
                border-[#3e6752]
                bg-[#183e2e]
                transition
                hover:border-[#ffcc00]
                hover:bg-[#24513c]
                lg:px-5
                ${focusRing}
              `}
            >
              {/* Cart Icon */}
              <ShoppingCart
                size={21}
                className="text-[#ffda47]"
                aria-hidden="true"
              />

              {/* Cart Text */}
              <span className="hidden text-sm font-semibold lg:inline">
                Cart
              </span>

              {/* Dynamic Cart Count */}
              <CartCount />
            </Link>
          </div>
        </div>
      </div>

      {/* ================= MOBILE DRAWER ================= */}

      {menuOpen && <MobileMenu onClose={closeMenu} />}
    </header>
  );
}
