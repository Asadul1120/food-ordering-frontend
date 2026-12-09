import type { Metadata } from "next";
import Link from "next/link";

import InfoPageLayout, { InfoSection } from "@/components/share/InfoPageLayout";

export const metadata: Metadata = {
  title: "Terms & Conditions | Side Kitchen",
  description:
    "Read the terms and conditions for using the Side Kitchen website and placing an order.",
};

export default function TermsPage() {
  return (
    <InfoPageLayout
      eyebrow="PLEASE READ BEFORE ORDERING"
      title="Terms & Conditions"
      description="These terms explain the basic rules for using the Side Kitchen website and placing an order."
    >
      <InfoSection title="1. Acceptance of These Terms">
        <p>
          By accessing or using the Side Kitchen website, creating an account or
          placing an order, you agree to these Terms & Conditions and the
          related Refund & Cancellation Policy and Privacy Policy. If you do not
          agree with these terms, please do not use the ordering service.
        </p>
      </InfoSection>

      <InfoSection title="2. Customer Information and Accounts">
        <p>
          You are responsible for providing accurate and up-to-date information
          when creating an account or placing an order. This includes your name,
          contact number and complete delivery address.
        </p>

        <p>
          Please keep your account login details private and contact us if you
          believe someone has accessed your account without permission.
        </p>
      </InfoSection>

      <InfoSection title="3. Menu, Prices and Availability">
        <p>
          Menu items, descriptions, images, prices and availability may change
          without prior notice. An item shown on the website may become
          unavailable.
        </p>

        <p>
          Please review the order summary before submitting your order. Any
          applicable discount or delivery charge will be shown in the order
          summary. The final amount confirmed by the website is the amount
          applicable to that order.
        </p>
      </InfoSection>

      <InfoSection title="4. Orders and Confirmation">
        <p>
          When you submit an order, you must check that the selected items,
          quantities, contact number and delivery address are correct.
        </p>

        <p>
          An order may initially appear as pending while it is being reviewed or
          while payment is being completed or verified.
        </p>

        <p>
          If an item or service cannot be provided, we may contact you using the
          details supplied with the order to discuss the available next steps.
        </p>
      </InfoSection>

      <InfoSection title="5. Delivery">
        <p>
          Delivery availability depends on the service area and the information
          displayed on the website. You must provide a complete and reachable
          delivery address and a valid contact number.
        </p>

        <p>
          Delivery estimates may be affected by traffic, weather, operational
          conditions or other circumstances outside our reasonable control.
        </p>

        <p>
          Please make sure someone is available to receive the order at the
          provided address.
        </p>
      </InfoSection>

      <InfoSection title="6. Payments">
        <p>
          The payment methods available for an order are the methods displayed
          at checkout. Online payments may require verification by the relevant
          payment provider.
        </p>

        <p>
          An order with an incomplete or unsuccessful online payment may remain
          pending and may not be processed as a paid order.
        </p>

        <p>
          Do not share your payment PIN, password or one-time verification code
          with anyone. Complete online payment only through the payment page
          opened from the Side Kitchen checkout process.
        </p>
      </InfoSection>

      <InfoSection title="7. Coupons and Promotions">
        <p>
          Coupons and promotional offers are subject to their stated validity
          period, eligibility, minimum order value and other conditions.
        </p>

        <p>
          A coupon may be rejected if it is expired, invalid or does not meet
          its conditions. Any applicable discount will be shown in the checkout
          summary.
        </p>
      </InfoSection>

      <InfoSection title="8. Pre-Orders">
        <p>
          Pre-order items may have specific booking opening and closing times,
          cooking dates, quantity limits and reservation conditions.
        </p>

        <p>
          Please review these details before making a reservation. A pre-order
          cancellation request must be made before the booking deadline where
          the website allows customer cancellation.
        </p>
      </InfoSection>

      <InfoSection title="9. Order Cancellation and Refunds">
        <p>
          Order cancellation and refund requests are handled according to our
          Refund & Cancellation Policy. Cancellation availability depends on the
          current order status and payment status.
        </p>

        <p>Please read that policy before placing an order.</p>
      </InfoSection>

      <InfoSection title="10. Website Use and Changes to These Terms">
        <p>
          You must not misuse the website, interfere with its operation or use
          it for unlawful activity.
        </p>

        <p>
          We may update website content, services or these terms when necessary.
          The updated version will be published on this page.
        </p>
      </InfoSection>

      <InfoSection title="11. Contact">
        <p>
          If you have a question about these Terms & Conditions, please contact
          us through the{" "}
          <Link
            href="/contact"
            className="font-semibold text-[#08613f] underline"
          >
            Contact Us
          </Link>{" "}
          page.
        </p>
      </InfoSection>
    </InfoPageLayout>
  );
}
