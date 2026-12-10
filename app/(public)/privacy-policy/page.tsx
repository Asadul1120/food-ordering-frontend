import type { Metadata } from "next";
import InfoPageLayout from "@/components/share/info-page-layout";

export const metadata: Metadata = {
  title: "Privacy Policy | Side Kitchen",
  description: "Side Kitchen privacy policy.",
};

export default function PrivacyPolicyPage() {
  return <InfoPageLayout slug="privacy-policy" />;
}