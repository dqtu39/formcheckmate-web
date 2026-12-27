import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { privacyPolicy } from "@/legal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How FormCheckMate handles your data. Videos are analyzed on-device and never uploaded.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return <LegalPage doc={privacyPolicy} />;
}
