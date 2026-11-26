import type { Metadata, Viewport } from "next";
import { Poppins, Noto_Nastaliq_Urdu, Noto_Sans_Devanagari, Noto_Serif_Devanagari, Playfair_Display } from "next/font/google";
import "./globals.css";
import { site } from "@/config/site";
import { LanguageProvider } from "@/i18n/LanguageProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { SkipLink } from "@/components/layout/SkipLink";
import { StructuredData } from "@/components/seo/StructuredData";
import { MotionProvider } from "@/components/ui/Motion";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});
// Script fonts are only downloaded when Hindi or Urdu text is actually rendered.
const devaSerif = Noto_Serif_Devanagari({
  subsets: ["devanagari"],
  weight: ["500", "600"],
  variable: "--font-deva-serif",
  display: "swap",
  preload: false,
});
const devaSans = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600"],
  variable: "--font-deva-sans",
  display: "swap",
  preload: false,
});
const nastaliq = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  weight: ["400", "600"],
  variable: "--font-nastaliq",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.seo.title, template: site.seo.titleTemplate },
  description: site.seo.description,
  keywords: [...site.seo.keywords],
  applicationName: site.brandName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.brandName,
    title: site.seo.title,
    description: site.seo.description,
    locale: site.seo.locale,
    alternateLocale: [...site.seo.alternateLocales],
    images: [{ url: site.seo.ogImage, width: 1200, height: 630, alt: "The Life Left Behind ebook cover" }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.seo.title,
    description: site.seo.description,
    images: [site.seo.ogImage],
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
  category: "books",
};

export const viewport: Viewport = {
  themeColor: site.themeColor,
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${playfair.variable} ${poppins.variable} ${devaSerif.variable} ${devaSans.variable} ${nastaliq.variable}`}
      suppressHydrationWarning
    >
      <body>
        <LanguageProvider>
          <MotionProvider>
            <SkipLink />
            <Navbar />
            <main id="main">{children}</main>
            <Footer />
            <FloatingWhatsApp />
          </MotionProvider>
        </LanguageProvider>
        <StructuredData />
      </body>
    </html>
  );
}
