import type { Metadata } from "next";
import Link from "next/link";
import { agency } from "@/data/projects";
import { getListings } from "@/lib/listings";

export const metadata: Metadata = {
  title: "GT Road Rahwali Cantt — Plots & Files | BAAB Real Estate",
  description:
    "Plots and files on the GT Road side of DHA Gujranwala — Sectors A and B, Commercial Zones 1 & 2, Executive Block, Rachna Villas. Prices from our DHA sector rate sheet. BAAB Real Estate, Main GT Road, Rahwali Cantt.",
};

export const revalidate = 3600;

/** "4500000" -> "45 lakh", "25000000" -> "2.5 crore" */
function fmt(n: number): string {
  const lakh = n / 100000;
  if (lakh >= 100) {
    const crore = lakh / 100;
    return `${Number(crore.toFixed(2))} crore`;
  }
  return `${Number(lakh.toFixed(2))} lakh`;
}

function priceRange(from: number, to?: number): string {
  return to && to !== from ? `PKR ${fmt(from)} – ${fmt(to)}` : `PKR ${fmt(from)}`;
}

export default async function GtRoadPage() {
  const listings = await getListings();
  const gtRoadListings = listings.filter((p) => p.zone === "GT Road Rahwali Cantt");
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <p className="text-sm font-bold uppercase tracking-widest text-gold-600">GT Road Rahwali Cantt · {gtRoadListings.length} listings</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">GT Road plots &amp; files</h1>
      <p className="mt-2 max-w-2xl text-slate-600">
        Plots and files on the GT Road side of DHA Gujranwala — Sectors A and B, Commercial Zones 1 &amp; 2,
        Executive Block and Rachna Villas, right on Main GT Road, Rahwali Cantt. Prices are the sector
        ranges from our DHA rate sheet — WhatsApp us for the latest availability before you visit.
      </p>
      <p className="mt-3">
        <Link href="/dha-plots-files" className="font-bold text-brand-600 hover:underline">See DHA plots →</Link>
      </p>

      {gtRoadListings.length === 0 ? (
        <div className="mt-8 rounded-[20px] border border-slate-200 bg-white p-10 text-center shadow-sm">
          <p className="text-xl font-extrabold text-slate-900">No GT Road plots uploaded yet</p>
          <p className="mx-auto mt-2 max-w-xl text-slate-600">
            We have not uploaded any GT Road side plots or files yet. WhatsApp our office and we will check the
            live rate for the sector and size you want.
          </p>
          <a
            href={`https://wa.me/${agency.whatsappNumber}?text=${encodeURIComponent("Hello BAAB Real Estate, I want the live rate for a GT Road side plot or file in DHA Gujranwala. Please help me.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block rounded-full bg-green-600 px-6 py-3 font-bold text-white hover:bg-green-700"
          >
            WhatsApp {agency.phoneDisplay} →
          </a>
        </div>
      ) : (
        <div className="mt-8 overflow-x-auto rounded-[20px] border border-slate-200 bg-white shadow-sm">
          <table className="w-full min-w-[820px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b-2 border-brand-900/20 bg-brand-900 text-white">
                <th className="px-4 py-3 font-bold">Plot / File</th>
                <th className="px-4 py-3 font-bold">Asking Price</th>
                <th className="px-4 py-3 font-bold">Area</th>
                <th className="px-4 py-3 font-bold">Details</th>
                <th className="px-4 py-3 font-bold">Enquire</th>
              </tr>
            </thead>
            <tbody>
              {gtRoadListings.map((p) => (
                <tr key={p.slug} className="border-b border-slate-200 align-top transition hover:bg-brand-50/60">
                  <td className="px-4 py-4">
                    <Link href={`/projects/${p.slug}`} className="font-bold leading-snug text-slate-900 hover:text-brand-600 hover:underline">
                      {p.name}
                    </Link>
                    <p className="mt-1 text-xs text-slate-500">
                      {p.configuration} · {p.location}
                    </p>
                  </td>
                  <td className="whitespace-nowrap px-4 py-4 font-bold text-slate-900">{priceRange(p.priceFrom, p.priceTo)}</td>
                  <td className="whitespace-nowrap px-4 py-4 text-slate-700">{p.zone}</td>
                  <td className="px-4 py-4 text-slate-600">{p.tagline}</td>
                  <td className="whitespace-nowrap px-4 py-4">
                    <a
                      href={`https://wa.me/${agency.whatsappNumber}?text=${encodeURIComponent(`Hello BAAB Real Estate, I want details of ${p.name} (${priceRange(p.priceFrom, p.priceTo)}).`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block rounded-full bg-green-600 px-4 py-2 text-xs font-bold text-white hover:bg-green-700"
                    >
                      WhatsApp →
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <p className="mt-4 text-sm text-slate-500">
        Prices are indicative sector ranges from our DHA Sector Pricing Ranges sheet.
        Confirm the live rate with our office before paying anything.
      </p>
    </div>
  );
}
