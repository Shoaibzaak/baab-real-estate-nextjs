"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { agency, allListings } from "@/data/projects";

const links = [
  { href: "/", label: "Home" },
  { href: "/dha-plots-files", label: "DHA Plots" },
  { href: "/#map", label: "Map" },
  { href: "/dha-sectors", label: "DHA Sectors" },
  { href: "/gt-road", label: "GT Road Rahwali Cantt" },
  { href: "/videos", label: "Videos" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur">
      {/* Top bar */}
      <div className="hidden bg-brand-900 text-xs text-slate-200 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2">
          <span>{agency.addressShort} · {agency.hours}</span>
          <span className="flex items-center gap-4">
            <span>{allListings.length} listings · DHA Gujranwala &amp; GT Road Rahwali Cantt</span>
            <a className="animate-pulse font-bold text-gold-300 hover:text-white" href={`https://wa.me/${agency.whatsappNumber}`} target="_blank" rel="noopener noreferrer">WhatsApp {agency.phoneDisplay}</a>
          </span>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          {/* BAAB Real Estate logo — circular navy/gold wall sign, cropped in a circle */}
          <Image src="/logo.jpg" alt="BAAB Real Estate logo" width={44} height={44} className="h-11 w-11 rounded-full object-cover ring-2 ring-gold-500" />
          <span className="leading-tight">
            <span className="block text-lg font-extrabold tracking-tight text-brand-600">
              BAAB <span className="text-gold-600">Real Estate</span>
            </span>
            <span className="block text-[11px] font-semibold uppercase tracking-widest text-slate-500">
              Legacy Built, Values Upheld
            </span>
          </span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm font-semibold text-slate-700 hover:text-brand-600">
              {l.label}
            </Link>
          ))}
          <Link href="/contact" className="rounded-full bg-brand-600 px-4 py-2 text-sm font-bold text-white hover:bg-brand-700">
            Contact Us
          </Link>
        </nav>
        <button
          className="rounded border px-3 py-2 text-sm font-bold md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          ☰
        </button>
      </div>
      {open && (
        <nav className="border-t px-4 py-3 md:hidden">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="block py-2 text-sm font-semibold text-slate-700">
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
