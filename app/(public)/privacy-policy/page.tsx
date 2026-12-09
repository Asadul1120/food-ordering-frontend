
import type { Metadata } from "next";

import InfoPageLayout, {
  InfoSection,
} from "@/components/share/InfoPageLayout";

export const metadata: Metadata = {
  title: "Privacy Policy | Side Kitchen",
  description:
    "Learn what information Side Kitchen collects and how it is used to provide our services.",
};

export default function PrivacyPolicyPage() {
  return (
    <InfoPageLayout
      eyebrow="YOUR INFORMATION"
      title="Privacy Policy"
      description="This policy explains what information may be collected when you use the Side Kitchen website and how that information is used."
    >

      <InfoSection title="1. Information We Collect">
        <p>
          Depending on how you use our website, we may
          collect the following information:
        </p>

        <ul className="list-disc space-y-2 pl-5 marker:text-[#08613f]">
          <li>
            Account information, such as your name,
            email address and phone number.
          </li>

          <li>
            Order information, including selected items,
            quantities, order notes and order history.
          </li>

          <li>
            Delivery information, such as your delivery
            address and contact details.
          </li>

          <li>
            Pre-order or wishlist information that
            you choose to submit.
          </li>

          <li>
            Payment information needed to identify and
            verify a transaction, such as its status
            and transaction reference.
          </li>

          <li>
            Information stored by essential website
            technologies, such as cart and checkout-related
            browser storage.
          </li>
        </ul>
      </InfoSection>

      <InfoSection title="2. How We Use Your Information">
        <p>We use the information we collect to:</p>

        <ul className="list-disc space-y-2 pl-5 marker:text-[#08613f]">
          <li>Create and manage customer accounts.</li>

          <li>Receive, process and deliver orders.</li>

          <li>
            Contact you about order updates, delivery
            issues and customer support requests.
          </li>

          <li>
            Verify payments and help prevent fraudulent
            or unauthorised activity.
          </li>

          <li>
            Manage pre-orders, wishlists, coupons and
            other website features.
          </li>

          <li>
            Maintain, protect and improve the website
            and our services.
          </li>
        </ul>
      </InfoSection>

      <InfoSection title="3. Payments">
        <p>
          When you choose an online payment method,
          you may be redirected to a payment provider
          to complete the transaction.
        </p>

        <p>
          Payment verification information, such as
          transaction references and payment status,
          may be received and stored so that we can
          manage your order.
        </p>

        <p>
          Side Kitchen will not ask you to share your
          payment PIN, password or one-time verification
          code through our website, phone or support
          messages.
        </p>

        <p>
          Enter payment credentials only on the official
          payment provider page.
        </p>
      </InfoSection>

      <InfoSection title="4. Cookies and Browser Storage">
        <p>
          Our website uses essential browser technologies
          to support core features.
        </p>

        <p>
          For example, cart items may be saved in your
          browser so you can continue an order, and
          temporary checkout information may be kept
          during a browsing session.
        </p>

        <p>
          Authentication cookies may also be used to
          keep your account signed in and protect
          access to account features.
        </p>

        <p>
          Clearing cookies or browser storage may
          remove saved cart or session information
          and may require you to sign in again.
        </p>
      </InfoSection>

      <InfoSection title="5. When Information May Be Shared">
        <p>
          We may share the information needed to
          provide our services with authorised team
          members and service providers who support
          functions such as payment processing,
          website hosting, email delivery and
          technical operations.
        </p>

        <p>
          We may also disclose information when
          required to comply with applicable law
          or a valid legal request.
        </p>

        <p>
          We do not need your account password,
          payment PIN or one-time verification code
          to provide customer support.
        </p>
      </InfoSection>

      <InfoSection title="6. Data Security and Retention">
        <p>
          We use reasonable technical and organisational
          measures to help protect personal information.
        </p>

        <p>
          No website or electronic storage system can
          be guaranteed to be completely secure, so
          please keep your login details private and
          contact us if you notice suspicious activity.
        </p>

        <p>
          We retain information for as long as it is
          reasonably needed to provide our services,
          maintain order and payment records, resolve
          disputes, and meet applicable legal or
          operational requirements.
        </p>
      </InfoSection>

      <InfoSection title="7. Your Choices and Requests">
        <p>
          You may contact us to ask about the personal
          information associated with your account
          or to request a correction.
        </p>

        <p>
          Some information may need to be retained
          where it is required for order records,
          payment reconciliation, security or
          legal obligations.
        </p>
      </InfoSection>

      <InfoSection title="8. Changes to This Policy">
        <p>
          We may update this Privacy Policy when
          our website or services change.
        </p>

        <p>
          The latest version will be published on
          this page. Please review this page from
          time to time to stay informed.
        </p>
      </InfoSection>

      <InfoSection title="9. Contact Us">
        <p>
          If you have a privacy-related question
          or request, please contact us through
          the Contact Us page.
        </p>

        <p>
          Include enough information for us to
          understand your request, but do not send
          passwords, payment PINs or one-time
          verification codes.
        </p>
      </InfoSection>

    </InfoPageLayout>
  );
}
