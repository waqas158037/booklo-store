import type { Metadata } from "next";
import { legal } from "@/content/legal";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Terms",
  alternates: { canonical: "/terms" },
};

export default function Page() {
  return <LegalPage doc={legal.terms} />;
}
