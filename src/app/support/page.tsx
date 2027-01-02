import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { support } from "@/support";

export const metadata: Metadata = {
  title: "Support",
  description:
    "Help with FormCheckMate: filming a set, sets that weren’t scored, subscriptions, refunds and deleting your account.",
  alternates: { canonical: "/support" },
};

export default function Support() {
  return <LegalPage doc={support} />;
}
