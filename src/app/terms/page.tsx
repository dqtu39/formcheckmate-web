import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { termsOfService } from "@/legal";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms for using FormCheckMate. Automated technique feedback for information only, not medical advice.",
};

export default function Terms() {
  return <LegalPage doc={termsOfService} />;
}
