"use client";

import { useMemo, useState } from "react";
import { agency, type DhaSector } from "@/data/projects";

/** "5, 10 Marla" -> ["5 Marla", "10 Marla"]; "1, 2 Kanal" -> ["1 Kanal", "2 Kanal"]. */
function expandSizes(sizes: string): string[] {
  const parts = sizes.split(",").map((s) => s.trim()).filter(Boolean);
  if (parts.length === 0) return [];
  const lastUnit = parts[parts.length - 1].split(" ").slice(-1)[0];
  return parts.map((p) => (p.includes(" ") ? p : `${p} ${lastUnit}`));
}

/** Sort sizes: Marla first (4, 5, 8, 10), then Kanal (1, 2). */
function sizeOrder(size: string): number {
  const [n, unit] = size.split(" ");
  const num = Number(n) || 0;
  return unit === "Kanal" ? 100 + num : num;
}

export default function DhaRangesTable({ sectors }: { sectors: DhaSector[] }) {
  const [sector, setSector] = useState("All");
  const [size, setSize] = useState("All");

  const allSizes = useMemo(() => {
    const set = new Set<string>();
    sectors.forEach((s) => expandSizes(s.sizes).forEach((x) => set.add(x)));
    return Array.from(set).sort((a, b) => sizeOrder(a) - sizeOrder(b));
  }, [sectors]);

  const filtered = useMemo(
    () =>
      sectors.filter((s) => {
        if (sector !== "All" && s.sector !== sector) return false;
        if (size !== "All" && !expandSizes(s.sizes).includes(size)) return false;
        return true;
      }),
    [sector, size, sectors]
  );

  return (
    <section>
      <p className="text-sm font-bold uppercase tracking-widest text-gold-600">DHA sector price ranges</p>
      <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">
        All DHA sector price ranges
      </h1>
      <p className="mt-2 max-w-2xl text-slate-600">
        Every sector&apos;s indicative price range from our DHA Sector Pricing Ranges sheet — filter by sector
        or size to find the range you want.
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <select
          value={sector}
          onChange={(e) => setSector(e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-800"
        >
          <option value="All">All sectors</option>
          {sectors.map((s) => (
            <option key={s.sector} value={s.sector}>
              {s.sector}
            </option>
          ))}
        </select>
        <select
          value={size}
          onChange={(e) => setSize(e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-800"
        >
          <option value="All">All sizes</option>
          {allSizes.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <span className="ml-auto text-sm font-semibold text-slate-500">
          {filtered.length} {filtered.length === 1 ? "sector" : "sectors"}
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-6 rounded-xl border bg-slate-50 p-8 text-center">
          <p className="text-lg font-bold">No ranges match your filters</p>
          <p className="mt-1 text-sm text-slate-500">Try a different sector or size.</p>
        </div>
      ) : (
        <>
          {/* Mobile: stacked cards — no sideways scrolling, WhatsApp on every row */}
          <div className="mt-6 space-y-4 md:hidden">
            {filtered.map((s) => (
              <div key={s.sector} className="rounded-[20px] border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900">{s.sector}</h3>
                <p className="mt-1 text-sm text-slate-600">{s.sizes}</p>
                <p className="mt-2 text-base font-black leading-snug text-slate-900">{s.priceNote}</p>
                <a
                  href={`https://wa.me/${agency.whatsappNumber}?text=${encodeURIComponent(`Hello BAAB Real Estate, I want the live rate for ${s.sector} (${s.priceNote}).`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block rounded-full bg-green-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-green-700"
                >
                  WhatsApp →
                </a>
              </div>
            ))}
          </div>

          {/* Desktop: table */}
          <div className="mt-6 hidden overflow-x-auto rounded-[20px] border border-slate-200 bg-white shadow-sm md:block">
            <table className="w-full min-w-[820px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b-2 border-brand-900/20 bg-brand-900 text-white">
                  <th className="px-4 py-3 font-bold">Sector</th>
                  <th className="px-4 py-3 font-bold">Sizes</th>
                  <th className="px-4 py-3 font-bold">Price Range</th>
                  <th className="px-4 py-3 font-bold">Enquire</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((s) => (
                  <tr key={s.sector} className="border-b border-slate-200 align-top transition hover:bg-brand-50/60">
                    <td className="whitespace-nowrap px-4 py-4 font-bold text-slate-900">{s.sector}</td>
                    <td className="whitespace-nowrap px-4 py-4 text-slate-700">{s.sizes}</td>
                    <td className="px-4 py-4 font-bold text-slate-900">{s.priceNote}</td>
                    <td className="whitespace-nowrap px-4 py-4">
                      <a
                        href={`https://wa.me/${agency.whatsappNumber}?text=${encodeURIComponent(`Hello BAAB Real Estate, I want the live rate for ${s.sector} (${s.priceNote}).`)}`}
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
        </>
      )}
    </section>
  );
}
