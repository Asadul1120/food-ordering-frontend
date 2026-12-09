
import type { Metadata } from "next";

import InfoPageLayout, {
  InfoSection,
} from "@/components/share/InfoPageLayout";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy | Side Kitchen",
  description:
    "Learn how order cancellations and refund requests are handled by Side Kitchen.",
};

export default function RefundPolicyPage() {
  return (
    <InfoPageLayout
      eyebrow="ORDER SUPPORT"
      title="Refund & Cancellation Policy"
      description="Please review this policy before placing an order. Cancellation options depend on the order stage and payment status."
    >

      <InfoSection title="1. Before Requesting a Cancellation">
        <p>
          Please check your selected items, quantities, phone
          number and delivery address carefully before submitting
          an order.
        </p>

        <p>
          If you notice a mistake after placing an order,
          contact us as soon as possible and provide your
          order number.
        </p>
      </InfoSection>

      <InfoSection title="2. Regular Order Cancellation">
        <p>
          Customer cancellation is available for eligible
          orders while the order is in Pending or Confirmed
          status and no successful payment has been recorded.
        </p>

        <p>
          If your account provides a Cancel Order option,
          you can use it from your order details.
        </p>

        <p>
          Once an order moves into preparation or a later
          stage, customer self-cancellation is not available
          through the website.
        </p>

        <p>
          Please contact us immediately if you need assistance.
          We will review the request, but cancellation may
          no longer be possible after preparation has started.
        </p>
      </InfoSection>

      <InfoSection title="3. Pre-Order Cancellation">
        <p>
          A customer may cancel an eligible pre-order before
          the booking deadline shown for that pre-order event.
        </p>

        <p>
          After the booking deadline has passed, customer
          cancellation is no longer available through the
          website.
        </p>

        <p>
          Please check the booking deadline and cooking
          date before reserving.
        </p>
      </InfoSection>

      <InfoSection title="4. Online Payment and Refund Requests">
        <p>
          If you paid online, the payment must be checked
          before an order can be cancelled. An active online
          payment may need to be resolved first.
        </p>

        <p>
          If a payment has already been marked as successful,
          the refund must be reviewed and processed before
          the order can be cancelled in our system.
        </p>

        <p>
          Refunds are not automatic. Please contact us with
          your order number and the relevant payment
          transaction details.
        </p>

        <p>
          We will verify the payment and inform you of the
          next steps. If a refund is approved, the processing
          time may depend on the payment provider and the
          relevant financial institution.
        </p>

        <p>
          For Cash on Delivery orders, no online payment
          refund is due unless a payment was actually
          collected. Any payment-related concern will be
          reviewed against the order record.
        </p>
      </InfoSection>

      <InfoSection title="5. Missing, Incorrect or Unsatisfactory Items">
        <p>
          If your delivered order is missing an item,
          contains an incorrect item or has another issue,
          contact us as soon as possible.
        </p>

        <p>
          Please provide your order number and a clear
          description of the issue. Photos may help us
          review the request where relevant.
        </p>

        <p>
          Each request will be reviewed based on the order
          details and the information provided. Our team
          will contact you about the available resolution,
          if any.
        </p>
      </InfoSection>

      <InfoSection title="6. How to Contact Us">
        <p>
          To request help with a cancellation or refund,
          visit our Contact Us page and include your
          order number, contact number and payment
          transaction details where applicable.
        </p>

        <p>
          Please do not send your payment PIN, password
          or one-time verification code.
        </p>
      </InfoSection>

    </InfoPageLayout>
  );
}
