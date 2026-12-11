import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { agency, team, values } from "@/data/projects";

export const metadata: Metadata = {
  title: "About Us | BAAB Real Estate",
  description: "Who we are — BAAB Real Estate, Realtors & Builders on Main GT Road, Rahwali Cantt, Gujranwala. Our vision, our founder Khawaja Shoaib Lone, and what we do.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <p className="text-sm font-bold uppercase tracking-widest text-gold-600">About Us</p>
      <h1 className="mt-2 text-3xl font-extrabold text-slate-900 md:text-4xl">Who We Are</h1>
      <div className="mt-6 grid gap-10 md:grid-cols-2">
        <div>
          <p className="text-slate-600">
            BAAB Real Estate — Realtors &amp; Builders — works from Main GT Road, Rahwali Cantt, Gujranwala.
            We deal in DHA Gujranwala GT Road side plots and files: Sectors A and B, Commercial Zones 1 &amp; 2,
            Executive Block and Rachna Villas.
          </p>
          <h2 className="mt-8 text-2xl font-bold text-slate-900">Our Vision</h2>
          <blockquote className="mt-3 rounded-2xl border-l-4 border-gold-500 bg-gold-100/50 p-5 text-slate-700">
            &ldquo;{agency.vision}&rdquo;
          </blockquote>
          <h2 className="mt-8 text-2xl font-bold text-slate-900">What We Do</h2>
          <p className="mt-3 text-slate-600">
            We provide consultancy about the best investment opportunities on the GT Road side of DHA Gujranwala.
            We investigate profitable opportunities for our clients and keep them updated on market rates
            and ballots — be it short-term opportunities or the long haul.
            BAAB Real Estate is your one-stop shop for GT Road side property.
          </p>
          <h2 className="mt-8 text-2xl font-bold text-slate-900">Our Services</h2>
          <ul className="mt-3 space-y-2 text-slate-600">
            <li>✓ By-the-book methodology — fair, smooth and efficient transactions.</li>
            <li>✓ Residential plots and files, and commercial property on the GT Road side.</li>
            <li>✓ We only work with authentic housing societies such as the Defence Housing Authority (DHA).</li>
            <li>✓ Current market analysis, investment trends, and updates on the latest developments and projects.</li>
            <li>✓ We help you locate the right buyers to conclude your transactions.</li>
          </ul>
        </div>
        <div>
          <div className="relative flex flex-col items-center justify-center rounded-2xl bg-brand-600 p-8 text-center shadow-xl">
            <Image src="/logo.jpg" alt="BAAB Real Estate logo" width={140} height={140} className="h-36 w-36 rounded-full object-cover ring-4 ring-gold-500" />
            <p className="mt-5 text-xl font-extrabold text-white">BAAB Real Estate</p>
            <p className="mt-1 text-sm font-bold uppercase tracking-widest text-gold-300">Legacy Built, Values Upheld</p>
          </div>
          <div className="mt-6 rounded-2xl bg-brand-900 p-6 text-white">
            <p className="text-lg font-bold">{agency.name}</p>
            <p className="mt-2 text-sm text-slate-300">{agency.address}</p>
            <p className="mt-1 text-sm text-slate-300">{agency.hours}</p>
            <p className="mt-1 text-sm text-slate-300">WhatsApp: {agency.phoneDisplay}</p>
            <p className="mt-1 text-sm text-slate-300">Email: <a className="text-gold-300 hover:text-white hover:underline" href={`mailto:${agency.email}`}>{agency.email}</a></p>
            <Link href="/contact" className="mt-4 inline-block rounded-full bg-gold-500 px-5 py-2.5 font-bold text-brand-900 hover:bg-gold-400">Visit or call us →</Link>
          </div>
        </div>
      </div>
      <h2 className="mt-16 text-2xl font-extrabold text-slate-900">Meet the founder</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {team.map((m) => (
          <div key={m.name} className="flex gap-5 rounded-2xl border bg-white p-6 shadow-sm">
            {m.photo ? (
              <Image
                src={m.photo}
                alt={`${m.name} — ${m.role}, BAAB Real Estate`}
                width={96}
                height={96}
                className="h-24 w-24 shrink-0 rounded-full object-cover ring-2 ring-gold-500"
              />
            ) : (
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-brand-600 text-xl font-black text-gold-300">
                {m.initials}
              </span>
            )}
            <div>
              <h3 className="text-lg font-bold text-slate-900">{m.name}</h3>
              <p className="text-sm font-bold text-gold-600">{m.role}</p>
              <p className="mt-2 text-sm text-slate-600">{m.bio}</p>
              {m.phoneDisplay && (
                <p className="mt-3 text-sm font-semibold text-slate-800">
                  <a className="text-brand-600 hover:underline" href={`tel:+${m.phone}`}>{m.phoneDisplay}</a>
                  {" · "}
                  <a className="text-brand-600 hover:underline" href={`https://wa.me/${m.phone}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
      <h2 className="mt-16 text-2xl font-extrabold text-slate-900">Our Values</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-4">
        {values.map((v) => (
          <div key={v.title} className="rounded-xl border border-gold-500/40 p-6">
            <h3 className="font-bold text-gold-600">{v.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{v.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
