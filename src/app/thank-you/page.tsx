import type { Metadata } from "next";
import { ThankYou } from "@/components/sections/ThankYou";

export const metadata: Metadata = {
  title: "Order Instructions",
  description: "How to complete your order for The Life Left Behind ebook on WhatsApp.",
  alternates: { canonical: "/thank-you" },
  robots: { index: false, follow: true },
};

export default function ThankYouPage() {
  return (
    <ThankYou />
  );
}
