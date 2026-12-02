import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AiAssistant from "@/components/AiAssistant";
import WhatsAppButton from "@/components/WhatsAppButton";

// Google Search Console verification — only included when the env var
// NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION is set in Vercel. Unset = no tag.
const siteVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  title: "BAAB Real Estate | DHA Gujranwala GT Road Side Plots & Files",
  description:
    "BAAB Real Estate — Realtors & Builders on Main GT Road, Rahwali Cantt, Gujranwala. DHA Gujranwala GT Road side plots and files: Sectors A and B, Commercial Zones 1 & 2, Executive Block, Rachna Villas.",
  keywords: ["BAAB Real Estate", "DHA Gujranwala GT Road", "DHA Gujranwala plots", "Sector A DHA Gujranwala", "Sector B DHA Gujranwala", "Rahwali Cantt real estate", "buy plot Gujranwala"],
  ...(siteVerification ? { verification: { google: siteVerification } } : {}),
  openGraph: {
    title: "BAAB Real Estate | DHA Gujranwala GT Road Side Plots & Files",
    description: "Buy GT Road side plots and files in DHA Gujranwala with BAAB Real Estate — Legacy Built, Values Upheld.",
    type: "website",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/logo.jpg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        {/* Free AI chat assistant — answers from the site's static data, no API key needed */}
        <AiAssistant />
        {/* WhatsApp — floating bottom-left, opposite the chat assistant */}
        <WhatsAppButton />
      </body>
    </html>
  );
}
