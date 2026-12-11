import type { Metadata } from "next";
import { getListings } from "@/lib/listings";
import DhaPlotsTable from "@/components/DhaPlotsTable";

export const metadata: Metadata = {
  title: "DHA Plots | BAAB Real Estate",
  description:
    "DHA Gujranwala plots for sale — sector price ranges from our DHA rate sheet. BAAB Real Estate, Main GT Road, Rahwali Cantt.",
};

export const revalidate = 3600;

export default async function DhaPlotsFilesPage() {
  const listings = await getListings();
  const dhaListings = listings.filter((p) => p.zone === "DHA Gujranwala");
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <p className="text-sm font-bold uppercase tracking-widest text-gold-600">DHA Plots · {dhaListings.length} listings</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">DHA plots</h1>
      <p className="mt-2 max-w-2xl text-slate-600">
        Plots in DHA Gujranwala. Prices are the sector ranges from our DHA rate sheet — WhatsApp us for the
        latest availability before you visit.
      </p>

      <DhaPlotsTable listings={dhaListings} />

      <p className="mt-4 text-sm text-slate-500">
        Prices are indicative sector ranges from our DHA Sector Pricing Ranges sheet.
        Confirm the live rate with our office before paying anything.
      </p>
    </div>
  );
}
