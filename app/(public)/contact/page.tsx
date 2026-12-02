"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";

import { Phone, MessageCircle, MapPin, ArrowRight } from "lucide-react";

import FoodCategoryNav from "@/components/share/FoodCategoryNav";

import { useRestaurantSetting } from "@/hooks/restaurant-setting.hook";

import {
  weekdays,
  getRestaurantStatus,
  formatRestaurantHours,
  haveSameOpeningHours,
} from "@/lib/restaurant-hours";

// Contact card component
type ContactCardProps = {
  icon: ReactNode;
  iconClass: string;
  title: string;
  value: string;
  href?: string;
  target?: "_blank";
};

function ContactCard({
  icon,
  iconClass,
  title,
  value,
  href,
  target,
}: ContactCardProps) {
  const cardClass =
    "flex min-h-[88px] items-center gap-4 rounded-[16px] border border-[#edf0ec] bg-white px-5 py-4 shadow-[0_1px_3px_rgba(15,45,30,0.12)] transition hover:shadow-md";

  const content = (
    <>
      <span
        className={`flex size-[46px] shrink-0 items-center justify-center rounded-[15px] ${iconClass}`}
      >
        {icon}
      </span>

      <span className="min-w-0">
        <span className="block text-[15px] font-semibold leading-5 text-[#172b25]">
          {title}
        </span>

        <span className="mt-1 block break-words text-[14px] leading-5 text-[#73817b]">
          {value}
        </span>
      </span>
    </>
  );

  if (!href) {
    return <div className={cardClass}>{content}</div>;
  }

  return (
    <a
      href={href}
      target={target}
      rel={target === "_blank" ? "noopener noreferrer" : undefined}
      className={`${cardClass} hover:-translate-y-0.5`}
    >
      {content}
    </a>
  );
}

// Information row component
function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 text-[14px]">
      <span className="text-[#73817b]">{label}</span>

      <span className="text-right font-medium text-[#172b25]">{value}</span>
    </div>
  );
}

// Format phone number for display
function formatPhone(phone: string) {
  const digits = phone.replace(/\D/g, "");

  if (digits.startsWith("880") && digits.length === 13) {
    const localNumber = digits.slice(3);

    return `+880 ${localNumber.slice(0, 4)} ${localNumber.slice(4)}`;
  }

  return phone;
}

// Format WhatsApp number for display
function formatWhatsAppNumber(phone: string) {
  const digits = phone.replace(/\D/g, "");

  if (digits.startsWith("880") && digits.length === 13) {
    return `0${digits.slice(3)}`;
  }

  return phone;
}

// Generate WhatsApp link
function getWhatsAppUrl(phone: string) {
  const digits = phone.replace(/\D/g, "");

  const internationalNumber = digits.startsWith("880")
    ? digits
    : digits.startsWith("0")
      ? `88${digits.slice(1)}`
      : digits;

  return `https://wa.me/${internationalNumber}`;
}

// Get short address for contact card
function getShortAddress(address: string) {
  return address
    .replace(/^Freshlya Fusion Café,\s*/i, "")
    .replace(/,\s*Dhaka$/i, "");
}

// Main Contact Page
export default function ContactPage() {
  const query = useRestaurantSetting();

  const setting = query.data?.data;

  // Current time for opening status
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const updateTime = () => setNow(new Date());

    const firstUpdate = window.setTimeout(updateTime, 0);

    const timer = window.setInterval(updateTime, 15000);

    return () => {
      window.clearTimeout(firstUpdate);
      window.clearInterval(timer);
    };
  }, []);

  // Restaurant hours from backend
  const hours = setting?.hours ?? [];

  const sortedHours = [...hours].sort((a, b) => a.dayOfWeek - b.dayOfWeek);

  // Check if all seven days have the same hours
  const sameHoursEveryDay = haveSameOpeningHours(hours);

  const firstDay = sortedHours[0];

  // Restaurant open/close status
  const isOpen =
    setting && now && hours.length > 0
      ? getRestaurantStatus(setting, now)
      : null;

  // Phone information
  const phone = setting?.phone;

  const phoneUrl = phone ? `tel:${phone.replace(/[^\d+]/g, "")}` : undefined;

  // WhatsApp information
  const whatsappNumber = setting?.whatsappNumber;

  const whatsappUrl = whatsappNumber
    ? getWhatsAppUrl(whatsappNumber)
    : undefined;

  // Address information
  const address = setting?.address ?? "";

  const shortAddress = address
    ? getShortAddress(address)
    : "Address unavailable";

  // Email information from backend
  const emailAddresses = [setting?.supportEmail, setting?.email].filter(
    (email): email is string => Boolean(email),
  );

  // Loading fallback
  const loadingText = query.isPending ? "Loading..." : "Not available";

  return (
    <>
      {/* Category Navigation */}
      <FoodCategoryNav />

      {/* Contact Page Heading */}
      <section className="border-b border-[#dce8e0] bg-[#edf7f1] pt-[60px] md:pt-0">
        <div className="mx-auto flex h-[99px] max-w-[1166px] flex-col justify-center px-4 lg:px-0">
          <h1 className="text-[28px] font-bold leading-[34px] tracking-tight text-[#052b24]">
            Contact Us
          </h1>

          <p className="mt-0.5 text-[14px] leading-5 text-[#73817b]">
            Questions about an order, a party order or delivery? We&apos;re
            happy to help.
          </p>
        </div>
      </section>

      {/* Main Contact Content */}
      <main className="min-h-[532px] bg-[#faf7f0] px-4 pb-[82px] pt-[38px]">
        <div className="mx-auto max-w-[1166px]">
          {/* Error Message */}
          {query.isError && !setting && (
            <div
              role="alert"
              className="mb-5 rounded-xl border border-red-200 bg-white p-4 text-sm text-red-600"
            >
              Could not load restaurant information.
              <button
                type="button"
                onClick={() => void query.refetch()}
                className="ml-2 font-semibold underline"
              >
                Try again
              </button>
            </div>
          )}

          {/* Contact Cards */}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {/* Call Us */}
            <ContactCard
              icon={<Phone size={22} strokeWidth={1.8} />}
              iconClass="bg-[#08613f] text-white"
              title="Call us"
              value={phone ? formatPhone(phone) : loadingText}
              href={phoneUrl}
            />

            {/* WhatsApp */}
            <ContactCard
              icon={
                <MessageCircle
                  size={22}
                  strokeWidth={1.8}
                  fill="currentColor"
                />
              }
              iconClass="bg-[#24c96b] text-white"
              title="WhatsApp"
              value={
                whatsappNumber
                  ? formatWhatsAppNumber(whatsappNumber)
                  : loadingText
              }
              href={whatsappUrl}
              target="_blank"
            />

            {/* Get Directions */}
            <ContactCard
              icon={<MapPin size={23} strokeWidth={2} />}
              iconClass="bg-[#ffdc43] text-[#052b24]"
              title="Get directions"
              value={shortAddress}
              href={setting?.googleMapsUrl ?? undefined}
              target="_blank"
            />
          </div>

          {/* Opening Hours and Other Contact Information */}
          <div className="mt-[22px] grid grid-cols-1 gap-[22px] md:grid-cols-2">
            {/* Opening Hours */}
            <section className="min-h-[302px] rounded-[18px] border border-[#edf0ec] bg-white p-[23px] shadow-[0_1px_3px_rgba(15,45,30,0.12)]">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-[16px] font-bold text-[#172b25]">
                  Opening hours
                </h2>

                {/* Restaurant Status */}
                {isOpen !== null && (
                  <span
                    className={`inline-flex shrink-0 items-center gap-2 rounded-full px-3 py-1 text-[12px] font-semibold ${
                      isOpen
                        ? "bg-[#eaf8ef] text-[#087443]"
                        : "bg-[#fff0f0] text-[#b83232]"
                    }`}
                  >
                    <span
                      className={`size-2 rounded-full ${
                        isOpen ? "bg-[#22b86b]" : "bg-[#ef5555]"
                      }`}
                    />

                    {isOpen ? "Open now" : "Closed now"}
                  </span>
                )}
              </div>

              <div className="mt-6 space-y-3">
                {/* Same Hours Every Day */}
                {sameHoursEveryDay && firstDay ? (
                  <InfoRow
                    label="Every day (Saturday – Friday)"
                    value={formatRestaurantHours(firstDay)}
                  />
                ) : /* Different Hours */
                sortedHours.length > 0 ? (
                  sortedHours.map((day) => (
                    <InfoRow
                      key={day.dayOfWeek}
                      label={getDayName(day.dayOfWeek)}
                      value={formatRestaurantHours(day)}
                    />
                  ))
                ) : (
                  <InfoRow label="Opening hours" value="Not available" />
                )}

                {/* Online Pre-orders */}
                <InfoRow label="Online pre-orders" value="Anytime" />

                {/* Delivery Area */}
                <InfoRow
                  label="Delivery area"
                  value={setting?.deliveryArea ?? "Not available"}
                />
              </div>
            </section>

            {/* Other Ways to Reach Us */}
            <section className="min-h-[302px] rounded-[18px] border border-[#edf0ec] bg-white p-[23px] shadow-[0_1px_3px_rgba(15,45,30,0.12)]">
              <h2 className="text-[16px] font-bold text-[#172b25]">
                Other ways to reach us
              </h2>

              <div className="mt-5 space-y-4">
                {/* Address */}
                <div className="space-y-1">
                  <p className="text-[14px] text-[#73817b]">Address</p>

                  <p className="text-[14px] font-medium leading-5 text-[#172b25]">
                    {setting?.address ?? loadingText}
                  </p>
                </div>

                {/* Email */}
                <div className="space-y-1">
                  <p className="text-[14px] text-[#73817b]">Email</p>

                  {emailAddresses.length > 0 ? (
                    <p className="flex flex-wrap items-center gap-x-2 text-[14px] font-medium leading-5 text-[#08613f]">
                      {emailAddresses.map((email, index) => (
                        <span
                          key={`${email}-${index}`}
                          className="inline-flex items-center gap-2 break-all"
                        >
                          {index > 0 && <span aria-hidden="true">·</span>}

                          <a
                            href={`mailto:${email}`}
                            className="hover:underline"
                          >
                            {email}
                          </a>
                        </span>
                      ))}
                    </p>
                  ) : (
                    <p className="text-[14px] text-[#73817b]">{loadingText}</p>
                  )}
                </div>

                {/* Facebook */}
                <div className="space-y-1">
                  <p className="text-[14px] text-[#73817b]">Facebook</p>

                  {setting?.facebookUrl ? (
                    <a
                      href={setting.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[14px] font-medium text-[#08613f] hover:underline"
                    >
                      Said Kitchen Official
                    </a>
                  ) : (
                    <span className="text-[14px] font-medium text-[#08613f]">
                      Said Kitchen Official
                    </span>
                  )}
                </div>

                {/* Track Order */}
                <div className="space-y-1">
                  <p className="text-[14px] text-[#73817b]">Already ordered?</p>

                  <Link
                    href="/track-order"
                    className="inline-flex items-center gap-1 text-[14px] font-semibold text-[#08613f] hover:underline"
                  >
                    Track your order
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}

// Get weekday name
function getDayName(dayOfWeek: number) {
  const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  return days[dayOfWeek] ?? "Unknown";
}
