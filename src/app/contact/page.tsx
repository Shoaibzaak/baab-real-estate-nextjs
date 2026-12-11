import type { Metadata } from "next";
import Image from "next/image";
import { agency, team } from "@/data/projects";
import ContactForm from "@/components/ContactForm";
import { WhatsAppCta } from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "Contact Us | BAAB Real Estate",
  description: "Contact BAAB Real Estate on Main GT Road, Rahwali Cantt, Gujranwala — WhatsApp, hours and enquiry form.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <p className="text-sm font-bold uppercase tracking-widest text-gold-600">Contact Us</p>
      <h1 className="mt-2 text-3xl font-extrabold text-slate-900 md:text-4xl">Talk to a consultant</h1>
      <p className="mt-2 max-w-2xl text-slate-600">Share your requirements and we will get back to you — usually within one working day.</p>
      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <div>
          <div className="space-y-4 rounded-[24px] bg-white p-6 shadow-[0_2px_12px_rgba(15,23,42,0.06)] ring-1 ring-slate-200/80">
            <p><strong>Office:</strong> {agency.address}</p>
            <p><strong>Phone / WhatsApp:</strong> {agency.phoneDisplay}</p>
            <p><strong>Email:</strong> <a className="text-brand-600 hover:underline" href={`mailto:${agency.email}`}>{agency.email}</a></p>
            <p><strong>Instagram:</strong> <a className="text-brand-600 hover:underline" href={agency.instagram} target="_blank" rel="noopener noreferrer">@dhagujranwala_baab_real_estate</a></p>
            <p><strong>Hours:</strong> {agency.hours}</p>
            <WhatsAppCta message="Hello BAAB Real Estate, I want to ask about a property on the GT Road side of DHA Gujranwala." />
            <p className="text-xs text-slate-500">Fastest reply is usually on WhatsApp ({agency.phoneDisplay}) — or use the form.</p>
            <p className="text-sm text-slate-600">
              Find us at {agency.address}.{" "}
              <a
                className="font-bold text-brand-600 hover:underline"
                href="https://www.openstreetmap.org/?mlat=32.282&mlon=74.14#map=14/32.282/74.14"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in OpenStreetMap →
              </a>
              {" "}The interactive DHA map is on our{" "}
              <a className="font-bold text-brand-600 hover:underline" href="/">
                home page
              </a>
              .
            </p>
          </div>
          <div className="mt-6 rounded-[24px] bg-white p-6 shadow-[0_2px_12px_rgba(15,23,42,0.06)] ring-1 ring-slate-200/80">
            <h2 className="text-lg font-bold text-slate-900">Meet the founder</h2>
            <div className="mt-4 space-y-4">
              {team.map((m) => (
                <div key={m.name} className="flex gap-4">
                  {m.photo ? (
                    <Image
                      src={m.photo}
                      alt={`${m.name} — ${m.role}, BAAB Real Estate`}
                      width={48}
                      height={48}
                      className="h-12 w-12 shrink-0 rounded-full object-cover ring-2 ring-gold-500"
                    />
                  ) : (
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-600 text-sm font-black text-gold-300">
                      {m.initials}
                    </span>
                  )}
                  <div>
                    <p className="font-bold text-slate-900">{m.name} <span className="font-semibold text-gold-600">· {m.role}</span></p>
                    <p className="text-sm text-slate-600">{m.bio}</p>
                    {m.phoneDisplay && (
                      <p className="mt-1 text-sm font-semibold">
                        <a className="text-brand-600 hover:underline" href={`tel:+${m.phone}`}>{m.phoneDisplay}</a>
                        {" · "}
                        <a className="text-brand-600 hover:underline" href={`https://wa.me/${m.phone}`} target="_blank" rel="noopener noreferrer">WhatsApp {m.name.split(" ")[0]}</a>
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <ContactForm />
      </div>
    </div>
  );
}
