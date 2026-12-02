import type { Metadata } from "next";
import { allListings } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";

export const metadata: Metadata = {
  title: "GT Road Side Projects | BAAB Real Estate",
  description: "Plots and files on the GT Road side of DHA Gujranwala — Sectors A and B, Commercial Zones 1 & 2, Executive Block, Rachna Villas — from BAAB Real Estate."
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <p className="text-sm font-bold uppercase tracking-widest text-brand-600">All Listings · {allListings.length} properties</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">Trending Projects</h1>
      <p className="mt-2 max-w-2xl text-slate-600">
        Plots and files on the GT Road side of DHA Gujranwala only — Sectors A and B, Commercial Zones 1 & 2, Executive Block and Rachna Villas. Prices are indicative starting prices — WhatsApp us for the latest availability and payment plans.
      </p>
      <p className="mt-3">
        <a href="/gt-road" className="font-bold text-brand-600 hover:underline">See the GT Road price guide →</a>
      </p>
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {allListings.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </div>
  );
}
