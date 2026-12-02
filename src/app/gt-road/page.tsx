import type { Metadata } from "next";
import Link from "next/link";
import { agency, dhaFacts, dhaPriceGuide, dhaSectors, formatLakh, gtRoadAreas, gtRoadListings } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";
import dynamic from "next/dynamic";
const GtRoadLeafletMap = dynamic(() => import("@/components/GtRoadLeafletMap"), { ssr: false });
import { WhatsAppCta } from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "DHA Gujranwala GT Road Side — Sectors A & B, Executive Block | BAAB Real Estate",
  description:
    "DHA Gujranwala GT Road side plots and files — Sectors A and B, Commercial Zones 1 & 2, Executive Block, Rachna Villas. Indicative prices by sector, checked 3 Dec 2026. BAAB Real Estate, Main GT Road, Rahwali Cantt.",
};

export default function GtRoadPage() {
  const checkedOn = dhaFacts.checkedOn;
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <p className="text-sm font-bold uppercase tracking-widest text-gold-600">DHA Gujranwala · Main GT Road</p>
      <h1 className="mt-2 text-3xl font-extrabold text-slate-900 md:text-4xl">GT Road side — plots &amp; files</h1>
      <p className="mt-3 max-w-3xl text-slate-600">
        BAAB Real Estate covers <strong className="text-slate-900">only the GT Road side</strong> of DHA
        Gujranwala: Sectors A and B, Commercial Zones 1 &amp; 2, Executive Block and Rachna Villas. DHA Gujranwala
        sits on Main GT Road (N-5) near Rahwali Cantt at Chenab Gate, about 8–10 km from Gujranwala city centre —
        and our office is right here on Main GT Road, Rahwali Cantt, near Breakout.
      </p>

      <div className="mt-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
        <strong>Indicative prices — checked {checkedOn}.</strong> These are asking ranges from public
        market guides, not live quotes and not official DHA prices. Rates move daily and depend on the exact sector,
        block, possession status, corner/park-facing position and dues. Confirm the live rate with our office on
        WhatsApp {agency.phoneDisplay} before paying anything.
      </div>

      {/* Key facts */}
      <div className="mt-8 grid gap-4 md:grid-cols-4">
        <div className="rounded-xl bg-brand-600 p-5 text-white">
          <p className="text-2xl font-black text-gold-300">PKR 16.5 lakh</p>
          <p className="mt-1 text-sm text-slate-200">from — 5 Marla residential file, the cheapest way into a DHA scheme in Punjab</p>
        </div>
        <div className="rounded-xl bg-brand-600 p-5 text-white">
          <p className="text-2xl font-black text-gold-300">PKR 40 lakh</p>
          <p className="mt-1 text-sm text-slate-200">from — a located 5 Marla plot on the GT Road side (Sector B1)</p>
        </div>
        <div className="rounded-xl bg-brand-600 p-5 text-white">
          <p className="text-2xl font-black text-gold-300">3 entrances</p>
          <p className="mt-1 text-sm text-slate-200">all from GT Road — Northern, Main (near Commercial Zone 2) and Southern (near Sector B)</p>
        </div>
        <div className="rounded-xl bg-brand-600 p-5 text-white">
          <p className="text-2xl font-black text-gold-300">A &amp; B</p>
          <p className="mt-1 text-sm text-slate-200">the two sectors that front Main GT Road — plus Executive Block, CZ-1 &amp; CZ-2, Rachna Villas</p>
        </div>
      </div>

      {/* About the GT Road side */}
      <section className="mt-12">
        <h2 className="text-2xl font-extrabold text-slate-900">About the GT Road side</h2>
        <ul className="mt-4 space-y-2 text-slate-600">
          <li><strong className="text-slate-900">Location:</strong> {dhaFacts.location}.</li>
          <li><strong className="text-slate-900">Size:</strong> {dhaFacts.size}.</li>
          <li><strong className="text-slate-900">Possession:</strong> {dhaFacts.possession}.</li>
          <li><strong className="text-slate-900">Ballots:</strong> {dhaFacts.ballots}.</li>
          <li><strong className="text-slate-900">Development charges:</strong> {dhaFacts.developmentCharges}.</li>
          <li><strong className="text-slate-900">Market trend:</strong> {dhaFacts.zameenAverage}.</li>
        </ul>
        <p className="mt-4 text-slate-600">
          <strong className="text-slate-900">Sector B</strong> is bounded by GT Road on the east and Chenab Road
          on the south. <strong className="text-slate-900">Sector A</strong> sits near the Northern Entrance,
          adjoining Rachna Villas and Commercial Zone 1. The <strong className="text-slate-900">Main Entrance</strong>{" "}
          near Commercial Zone 2 opens onto the 200-ft Main Boulevard.
        </p>
        <p className="mt-4 text-slate-600">
          A file is <strong className="text-slate-900">not</strong> a located plot. Before you pay token money, verify
          the allocation letter and ballot result against DHA&apos;s record, confirm development charges are paid, and
          get the NDC before transfer.
        </p>
      </section>

      {/* GT Road areas */}
      <section className="mt-12">
        <h2 className="text-2xl font-extrabold text-slate-900">The six GT Road side areas we cover</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {gtRoadAreas.map((a) => (
            <div key={a.key} className="rounded-xl border border-gold-500/40 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-slate-900">{a.name}</h3>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-xs font-black text-gold-300">{a.short}</span>
              </div>
              <p className="mt-2 text-sm text-slate-600">{a.blurb}</p>
              <p className="mt-2 text-sm text-slate-500">{a.sizes}</p>
              <p className="mt-1 text-sm font-semibold text-slate-800">{a.priceNote}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Price guide */}
      <section className="mt-12">
        <h2 className="text-2xl font-extrabold text-slate-900">Indicative price guide — GT Road side</h2>
        <p className="mt-2 text-sm text-slate-500">
          Asking ranges from public market guides, checked {checkedOn}. Not official DHA prices.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="bg-brand-600 text-white">
                <th className="px-4 py-3">Size</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Indicative range</th>
                <th className="px-4 py-3">Note</th>
              </tr>
            </thead>
            <tbody>
              {dhaPriceGuide.map((r) => (
                <tr key={`${r.size}-${r.category}`} className="border-t">
                  <td className="px-4 py-3 font-bold">{r.size}</td>
                  <td className="px-4 py-3">{r.category}</td>
                  <td className="px-4 py-3 font-bold text-brand-600">
                    {formatLakh(r.lowLakh)} – {formatLakh(r.highLakh)}
                  </td>
                  <td className="px-4 py-3 text-slate-600">{r.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Sectors */}
      <section className="mt-12">
        <h2 className="text-2xl font-extrabold text-slate-900">Prices by sector</h2>
        <p className="mt-2 text-sm text-slate-500">The sector decides the price. P = possession, NP = non-possession.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {dhaSectors.map((s) => (
            <div key={s.sector} className="rounded-xl border p-5">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-slate-900">{s.sector}</h3>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">{s.status}</span>
              </div>
              <p className="mt-1 text-sm text-slate-500">{s.sizes}</p>
              <p className="mt-2 text-sm font-semibold text-slate-800">{s.priceNote}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Listings */}
      <section className="mt-12">
        <h2 className="text-2xl font-extrabold text-slate-900">GT Road side listings from our office</h2>
        <p className="mt-2 text-sm text-slate-500">
          Starting prices are the low end of the indicative ranges above. WhatsApp us for the live rate on a specific
          sector, block or plot.
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {gtRoadListings.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>

      {/* Map */}
      <section className="mt-12">
        <h2 className="text-2xl font-extrabold text-slate-900">GT Road side map</h2>
        <p className="mt-2 max-w-3xl text-slate-600">
          See where the sectors sit — Main GT Road, the sector blocks and the commercial
          zones — on the map below. It works on mobile too: pinch to zoom and drag to
          explore before you visit our office at {agency.address}.
        </p>
        <div className="mt-4">
          <GtRoadLeafletMap sectors={dhaSectors} checkedOn={checkedOn} />
        </div>
        <p className="mt-3 text-sm text-slate-500">
          Switch between satellite and street view with the layer button, top right.
          For DHA Gujranwala itself, also see the{" "}
          <a className="font-bold text-brand-600 hover:underline" href="https://www.dhagwa.com/" target="_blank" rel="noopener noreferrer">
            official DHA Gujranwala site — dhagwa.com
          </a>{" "}
          (360 virtual tour).
        </p>
      </section>

      {/* Sources + CTA */}
      <section className="mt-12 rounded-2xl bg-brand-600 px-6 py-10 text-center text-white">
        <h2 className="text-2xl font-extrabold">Want the live rate for a specific plot or file?</h2>
        <p className="mx-auto mt-2 max-w-xl text-slate-200">
          Tell us the sector, size and budget and we will check the live market rate and verify allocation, dues and
          transfer status with DHA before you pay anything.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <WhatsAppCta message="Hello BAAB Real Estate, I want the live rate for a GT Road side plot or file in DHA Gujranwala." className="px-6" />
          <Link href="/contact" className="rounded-full border-2 border-gold-400 px-6 py-3 font-bold text-white">
            Visit the Office
          </Link>
        </div>
        <p className="mx-auto mt-6 max-w-2xl text-left text-xs text-slate-300">
          Sources: {dhaFacts.sources.map((s) => s.name).join(" · ")}. Prices checked {checkedOn} from those
          public guides; Zameen.com averages via which.pk. No listing text or photo was copied from those sites.
        </p>
      </section>
    </div>
  );
}
