import type { Metadata } from "next";
import InfoPageLayout from "@/components/share/info-page-layout";

export const metadata: Metadata = {
  title: "Refund & Cancellation | Side Kitchen",
  description: "Side Kitchen refund and cancellation policy.",
};

export default function RefundPolicyPage() {
  return <InfoPageLayout slug="refund-policy" />;
}