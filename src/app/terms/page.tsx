import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { termsOfService } from "@/legal";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms for using FormCheckMate. Automated feedback for information only, not medical advice.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return <LegalPage doc={termsOfService} />;
}
