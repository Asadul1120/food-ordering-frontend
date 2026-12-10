import type { Metadata } from "next";
import InfoPageLayout from "@/components/share/info-page-layout";

export const metadata: Metadata = {
  title: "About Us | Side Kitchen",
  description: "Learn more about Side Kitchen.",
};

export default function AboutPage() {
  return <InfoPageLayout slug="about" />;
}