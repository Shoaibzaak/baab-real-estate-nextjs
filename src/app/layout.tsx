import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AiAssistant from "@/components/AiAssistant";
import WhatsAppButton from "@/components/WhatsAppButton";
import { getDhaPrices } from "@/lib/prices";

// Google Search Console verification — only included when the env var
// NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION is set in Vercel. Unset = no tag.
const siteVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  title: "BAAB Real Estate | DHA Gujranwala Plots, Houses & Files",
  description:
    "BAAB Real Estate — Realtors & Builders on Main GT Road, Rahwali Cantt, Gujranwala. Plots, houses and files in DHA Gujranwala and on the GT Road side: Sectors A and B, Commercial Zones 1 & 2, Executive Block, Rachna Villas.",
  keywords: ["BAAB Real Estate", "DHA Gujranwala GT Road", "DHA Gujranwala plots", "Sector A DHA Gujranwala", "Sector B DHA Gujranwala", "Rahwali Cantt real estate", "buy plot Gujranwala"],
  ...(siteVerification ? { verification: { google: siteVerification } } : {}),
  openGraph: {
    title: "BAAB Real Estate | DHA Gujranwala Plots, Houses & Files",
    description: "Buy plots, houses and files in DHA Gujranwala and on the GT Road side, Rahwali Cantt, with BAAB Real Estate — Legacy Built, Values Upheld.",
    type: "website",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/logo.jpg",
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Live DHA prices for the chat assistant — from the Google Sheet when it
  // is connected, code fallback otherwise (re-checked hourly).
  const { sectors, allSectors, checkedOn } = await getDhaPrices();
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        {/* Free AI chat assistant — trained on the DHA rate sheet, no API key needed */}
        <AiAssistant priceData={{ sectors, allSectors, checkedOn }} />
        {/* WhatsApp — floating bottom-left, opposite the chat assistant */}
        <WhatsAppButton />
      </body>
    </html>
  );
}
