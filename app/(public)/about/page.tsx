
import type { Metadata } from "next";
import Link from "next/link";

import InfoPageLayout, {
  InfoSection,
} from "@/components/share/InfoPageLayout";

export const metadata: Metadata = {
  title: "About Us | Side Kitchen",
  description:
    "Learn about Side Kitchen, our online food ordering service and how to order from our menu.",
};

export default function AboutPage() {
  return (
    <InfoPageLayout
      eyebrow="GET TO KNOW US"
      title="About Side Kitchen"
      description="Good food, convenient ordering and a simple way to enjoy your favourites."
    >

      <InfoSection title="Who We Are">

        <p>
          Side Kitchen is an online food ordering service where
          customers can explore our menu, choose their favourite
          items and place orders through our website. We bring
          restaurant meals and café favourites together in one
          convenient place.
        </p>

        <p>
          Our aim is to make the food ordering experience simple
          and clear — from browsing the menu and checking item
          details to submitting an order and following its progress.
        </p>

      </InfoSection>

      <InfoSection title="What You Can Do on Our Website">

        <ul className="list-disc space-y-2 pl-5 marker:text-[#08613f]">
          <li>Browse the available food and café menu.</li>
          <li>View product details, prices and availability.</li>
          <li>Add items to your cart and place an online order.</li>
          <li>Choose an available payment method at checkout.</li>
          <li>Track your order using the information requested on the website.</li>
          <li>Explore pre-order items and reservations when available.</li>
        </ul>

      </InfoSection>

      <InfoSection title="Our Service">

        <p>
          We process orders using the details submitted by
          customers. Menu items, prices, opening hours, delivery
          areas and pre-order details may change from time to time.
          The information displayed on the website at the time
          of ordering should be checked before an order is submitted.
        </p>

        <p>
          We want every customer to have a smooth experience.
          If you need help with an order, delivery information
          or any other service-related question, our team is
          available through the Contact Us page.
        </p>

      </InfoSection>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3 pt-1">

        <Link
          href="/foods"
          className="inline-flex h-[46px] items-center justify-center rounded-full bg-[#08613f] px-7 text-[13px] font-semibold text-white transition hover:bg-[#064d34]"
        >
          Explore Our Menu
        </Link>

        <Link
          href="/contact"
          className="inline-flex h-[46px] items-center justify-center rounded-full border border-[#cbd9cf] bg-white px-7 text-[13px] font-semibold text-[#08613f] transition hover:bg-[#edf7f1]"
        >
          Get in Touch
        </Link>

      </div>

    </InfoPageLayout>
  );
}
