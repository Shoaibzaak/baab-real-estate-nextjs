import type { Metadata } from "next";
import { getDhaPrices } from "@/lib/prices";
import DhaRangesTable from "@/components/DhaRangesTable";

export const metadata: Metadata = {
  title: "DHA Plots | BAAB Real Estate",
  description:
    "Every DHA Gujranwala sector's price range — filter by sector or size. BAAB Real Estate, Main GT Road, Rahwali Cantt.",
};

export const revalidate = 3600;

export default async function DhaPlotsFilesPage() {
  const { allSectors } = await getDhaPrices();
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <p className="text-sm font-bold uppercase tracking-widest text-gold-600">DHA Plots · {allSectors.length} sectors</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">DHA plots</h1>
      <p className="mt-2 max-w-2xl text-slate-600">
        Every DHA sector&apos;s price range in one place — WhatsApp us for the live rate on any sector before
        you visit.
      </p>

      <DhaRangesTable sectors={allSectors} />

      <p className="mt-4 text-sm text-slate-500">
        Prices are indicative sector ranges from our DHA Sector Pricing Ranges sheet.
        Confirm the live rate with our office before paying anything.
      </p>
    </div>
  );
}
