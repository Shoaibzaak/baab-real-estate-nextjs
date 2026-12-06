import type { Metadata } from "next";
import { getListings } from "@/lib/listings";
import ProjectCard from "@/components/ProjectCard";

export const metadata: Metadata = {
  title: "GT Road Side Projects | BAAB Real Estate",
  description: "Plots, houses and files in DHA Gujranwala and on the GT Road side, Rahwali Cantt — from BAAB Real Estate."
};

export default async function ProjectsPage() {
  const listings = await getListings();
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <p className="text-sm font-bold uppercase tracking-widest text-brand-600">All Listings · {listings.length} properties</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">Trending Projects</h1>
      <p className="mt-2 max-w-2xl text-slate-600">
        Plots, houses and files in DHA Gujranwala and on the GT Road side, Rahwali Cantt. Prices are indicative starting prices — WhatsApp us for the latest availability and payment plans.
      </p>
      <p className="mt-3">
        <a href="/gt-road" className="font-bold text-brand-600 hover:underline">See the GT Road price guide →</a>
      </p>
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {listings.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </div>
  );
}
