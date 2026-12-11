import Image from "next/image";
import Link from "next/link";
import { agency } from "@/data/projects";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4">
        <div>
          <p className="flex items-center gap-2 text-lg font-extrabold text-white">
            <Image src="/logo.jpg" alt="BAAB Real Estate logo" width={36} height={36} className="h-9 w-9 rounded-full object-cover ring-2 ring-gold-500" />
            BAAB <span className="text-gold-400">Real Estate</span>
          </p>
          <p className="mt-2 text-sm">{agency.tagline}. Realtors &amp; Builders — DHA Gujranwala GT Road side plots and files, from our office on Main GT Road, Rahwali Cantt.</p>
          <p className="mt-3 text-sm">{agency.address}</p>
        </div>
        <div>
          <h3 className="font-bold text-white">Quick Links</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link className="hover:text-white" href="/">Home</Link></li>
            <li><Link className="hover:text-white" href="/dha-plots-files">DHA Plots</Link></li>
            <li><Link className="hover:text-white" href="/gt-road">GT Road Plots & Files</Link></li>
            <li><Link className="hover:text-white" href="/dha-sectors">DHA Sectors — Official Maps</Link></li>
            <li><Link className="hover:text-white" href="/videos">Watch on Instagram</Link></li>
            <li><Link className="hover:text-white" href="/services">Services</Link></li>
            <li><Link className="hover:text-white" href="/about">About Us</Link></li>
            <li><Link className="hover:text-white" href="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-white">Our Services</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link className="hover:text-white" href="/services">Consultancy</Link></li>
            <li><Link className="hover:text-white" href="/services">Buying</Link></li>
            <li><Link className="hover:text-white" href="/services">Selling</Link></li>
            <li><Link className="hover:text-white" href="/dha-plots-files">DHA Plots</Link></li>
            <li><Link className="hover:text-white" href="/videos">Instagram Videos</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-white">Contact</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li>{agency.address}</li>
            <li>{agency.phoneDisplay}</li>
            <li><a className="hover:text-white" href={`mailto:${agency.email}`}>{agency.email}</a></li>
            <li><a className="hover:text-white" href={agency.instagram} target="_blank" rel="noopener noreferrer">Instagram: @dhagujranwala_baab_real_estate</a></li>
            <li>{agency.hours}</li>
            <li className="pt-1 text-xs text-slate-400">WhatsApp: {agency.phoneDisplay} — tap the green WhatsApp button on any page.</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800 py-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} {agency.name}. All rights reserved.
      </div>
    </footer>
  );
}
