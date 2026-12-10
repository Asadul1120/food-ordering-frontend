import type { Metadata } from "next";
import InfoPageLayout from "@/components/share/info-page-layout";

export const metadata: Metadata = {
  title: "Terms & Conditions | Side Kitchen",
  description: "Side Kitchen terms and conditions.",
};

export default function TermsPage() {
  return <InfoPageLayout slug="terms" />;
}
