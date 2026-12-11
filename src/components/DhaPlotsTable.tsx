"use client";

import Link from "next/link";
import { agency, type Project } from "@/data/projects";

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

export default function DhaPlotsTable({ listings }: { listings: Project[] }) {
  return (
    <>
      <p className="mt-6 text-sm font-semibold text-slate-500">
        {listings.length} {listings.length === 1 ? "listing" : "listings"}
      </p>

      <div className="mt-4 overflow-x-auto rounded-[20px] border border-slate-200 bg-white shadow-sm">
        <table className="w-full min-w-[820px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b-2 border-brand-900/20 bg-brand-900 text-white">
              <th className="px-4 py-3 font-bold">Plot</th>
              <th className="px-4 py-3 font-bold">Asking Price</th>
              <th className="px-4 py-3 font-bold">Area</th>
              <th className="px-4 py-3 font-bold">Details</th>
              <th className="px-4 py-3 font-bold">Enquire</th>
            </tr>
          </thead>
          <tbody>
            {listings.map((p) => (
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
    </>
  );
}
