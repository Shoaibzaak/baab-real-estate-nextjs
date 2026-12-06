import Image from "next/image";
import Link from "next/link";
import { agency, gtRoadAreas, nearbyPlaces, reels, services, values } from "@/data/projects";
import { getListings } from "@/lib/listings";
import { getDhaPrices } from "@/lib/prices";
import ProjectCard from "@/components/ProjectCard";
import InstagramReel from "@/components/InstagramReel";
import dynamic from "next/dynamic";
const GtRoadLeafletMap = dynamic(() => import("@/components/GtRoadLeafletMap"), { ssr: false });
import SearchFilter from "@/components/SearchFilter";
import { WhatsAppCta } from "@/components/WhatsAppButton";

export const revalidate = 3600; // Re-check the Google Sheet rate sheet every hour.

export default async function Home() {
  const { allSectors, checkedOn } = await getDhaPrices();
  const listings = await getListings();
  const trending = listings.slice(0, 6);
  const featured = listings.filter((p) => p.area === "5 Marla").slice(0, 2);

  return (
    <>
      {/* Hero — navy + gold, GT Road focus */}
      <section className="relative">
        <div className="relative min-h-[480px] w-full md:h-[620px] md:min-h-0">
          <Image
            src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=2000&q=80"
            alt="City skyline at dusk — DHA Gujranwala, Main GT Road"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-900/80 via-brand-900/60 to-brand-900/90" />
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500" />
          <div className="relative mx-auto flex min-h-[480px] w-full max-w-7xl flex-col items-center justify-center px-4 pb-20 text-center text-white md:h-full md:pb-24">
            <p className="inline-flex items-center gap-2 rounded-full border border-gold-500/60 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-gold-200 backdrop-blur">
              ★ Main GT Road · Rahwali Cantt · Open 7 days
            </p>
            <h1 className="mt-4 max-w-3xl text-3xl font-black leading-[1.05] tracking-tight sm:text-4xl md:text-6xl">
              DHA Gujranwala &amp; <span className="text-gold-400">GT Road Rahwali Cantt</span> — plots, houses &amp; files
            </h1>
            <p className="mt-3 max-w-xl text-base text-slate-200 md:text-lg">
              {agency.tagline}. Plots in every DHA sector and houses on the GT Road side, Rahwali Cantt —
              with honest consultancy at every step.
            </p>
            {/* Trust signals */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-semibold text-white/90">
              <span><strong className="text-white">{listings.length}</strong> listings</span>
              <span className="hidden h-4 w-px bg-white/30 sm:block" />
              <span><strong className="text-white">DHA Gujranwala</strong> &amp; GT Road Rahwali Cantt</span>
              <span className="hidden h-4 w-px bg-white/30 sm:block" />
              <span><strong className="text-white">100%</strong> transparent deals</span>
              <span className="hidden h-4 w-px bg-white/30 sm:block" />
              <span className="hidden sm:inline">{agency.addressShort}</span>
            </div>
          </div>
        </div>
        {/* Search card overlapping the hero */}
        <div className="relative z-10 mx-auto -mt-16 max-w-7xl px-4 md:-mt-24">
          <SearchFilter variant="hero" listings={listings} />
        </div>
      </section>

      {/* GT Road side banner */}
      <section className="mx-auto max-w-7xl px-4 pb-4 pt-10">
        <div className="flex flex-col items-start justify-between gap-4 rounded-[24px] bg-brand-600 px-6 py-8 text-white shadow-xl ring-1 ring-gold-500/40 md:flex-row md:items-center md:px-10">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-gold-300">DHA Gujranwala · GT Road side</p>
            <h2 className="mt-2 text-2xl font-extrabold">Sectors A &amp; B, Executive Block — live price guide</h2>
            <p className="mt-2 max-w-xl text-slate-200">
              Located 5 Marla plots from PKR 40 lakh (Sector B) · prices by sector, checked {checkedOn}.
            </p>
          </div>
          <Link href="/gt-road" className="shrink-0 rounded-full bg-gold-500 px-6 py-3 font-bold text-brand-900 hover:bg-gold-400">
            See GT Road Guide →
          </Link>
        </div>
      </section>

      {/* GT Road areas */}
      <section className="mx-auto max-w-7xl px-4 py-10">
        <p className="text-sm font-bold uppercase tracking-widest text-gold-600">The GT Road side</p>
        <h2 className="mt-2 text-2xl font-extrabold text-slate-900 md:text-3xl">
          Six areas — all on Main GT Road
        </h2>
        <p className="mt-2 max-w-3xl text-slate-600">
          We cover only the GT Road side of DHA Gujranwala. Pick an area to see its plots, sizes and indicative prices.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {gtRoadAreas.map((a) => (
            <Link key={a.key} href="/gt-road" className="group rounded-[20px] border border-gold-500/40 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-brand-600">{a.name}</h3>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 text-xs font-black text-gold-300">{a.short}</span>
              </div>
              <p className="mt-2 text-sm text-slate-600">{a.blurb}</p>
              <p className="mt-2 text-sm font-semibold text-slate-800">{a.priceNote}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Map */}
      {/* Map — every DHA sector, at a glance */}
      <section id="map" className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-4 pt-6">
        <p className="text-sm font-bold uppercase tracking-widest text-gold-600">DHA Gujranwala · Main GT Road</p>
        <h2 className="mt-2 text-2xl font-extrabold text-slate-900 md:text-3xl">
          DHA Gujranwala map — every sector, at a glance
        </h2>
        <p className="mt-2 max-w-3xl text-slate-600">
          Find a sector first, then the price. Tap any marker on the interactive map
          below to see its plot sizes and indicative prices, checked {checkedOn}.
          Switch between satellite and street view with the layer button, top right.
        </p>
        <div className="mt-6">
          <GtRoadLeafletMap checkedOn={checkedOn} sectors={allSectors} />
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/gt-road" className="inline-block rounded-full bg-brand-600 px-6 py-3 font-bold text-white hover:bg-brand-700">
            See the full GT Road price guide →
          </Link>
          <Link href="/dha-sectors" className="inline-block rounded-full border-2 border-brand-600 px-6 py-3 font-bold text-brand-600 hover:bg-brand-50">
            All DHA sectors &amp; official maps →
          </Link>
        </div>
      </section>

      {/* About DHA Gujranwala */}
      <section className="mx-auto max-w-7xl px-4 py-10">
        <p className="text-sm font-bold uppercase tracking-widest text-gold-600">About DHA Gujranwala</p>
        <h2 className="mt-2 text-2xl font-extrabold text-slate-900 md:text-3xl">
          A planned DHA city, right on Main GT Road
        </h2>
        <p className="mt-2 max-w-3xl text-slate-600">
          DHA Gujranwala sits on Main GT Road (N-5), near Rahwali Cantt at Chenab Gate — about 8–10 km from
          Gujranwala city centre, with direct access to Lahore, Sialkot and Wazirabad.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-[20px] bg-white p-5 shadow-sm ring-1 ring-slate-200/80">
            <p className="font-bold text-slate-900">🛣️ Three entrances, all from GT Road</p>
            <p className="mt-1 text-sm text-slate-600">
              Northern, Main and Southern entrances all open onto Main GT Road. The Main Entrance leads onto the
              200-ft Main Boulevard; the Southern Entrance sits near Sector B.
            </p>
          </div>
          <div className="rounded-[20px] bg-white p-5 shadow-sm ring-1 ring-slate-200/80">
            <p className="font-bold text-slate-900">📍 Sectors A &amp; B front the GT Road</p>
            <p className="mt-1 text-sm text-slate-600">
              The two GT Road side sectors. Sector B is bounded by GT Road on the east and Chenab Road on the
              south; Sector A sits near the Northern Entrance, next to Rachna Villas.
            </p>
          </div>
          <div className="rounded-[20px] bg-white p-5 shadow-sm ring-1 ring-slate-200/80">
            <p className="font-bold text-slate-900">🏙️ A planned community</p>
            <p className="mt-1 text-sm text-slate-600">
              Wide carpeted roads, green belts, and plots reserved for schools, parks, mosques and a hospital site —
              with 24/7 security and underground utilities.
            </p>
          </div>
        </div>
      </section>

      {/* Our vision */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 md:grid-cols-2">
          <div className="relative flex h-80 w-full flex-col items-center justify-center overflow-hidden rounded-[24px] bg-brand-600 p-8 text-center shadow-xl md:h-96">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500" />
            <Image src="/logo.jpg" alt="BAAB Real Estate logo" width={120} height={120} className="h-28 w-28 rounded-full object-cover ring-4 ring-gold-500" />
            <p className="mt-5 text-xl font-extrabold text-white">BAAB Real Estate</p>
            <p className="mt-1 text-sm font-bold uppercase tracking-widest text-gold-300">Legacy Built, Values Upheld</p>
            <p className="mt-3 text-sm text-slate-200">Realtors &amp; Builders · Khawaja Shoaib Lone</p>
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-gold-600">Our Vision</p>
            <h2 className="mt-2 text-3xl font-extrabold text-slate-900">More than land — a relationship</h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              &ldquo;{agency.vision}&rdquo;
            </p>
            <Link href="/about" className="mt-6 inline-block rounded-full bg-brand-600 px-6 py-3 font-bold text-white hover:bg-brand-700">
              Learn More About Us
            </Link>
          </div>
        </div>
      </section>

      {/* Trending Projects */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:py-20">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-gold-600">Trending Projects</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">Most in-demand right now</h2>
            <p className="mt-2 text-slate-500">Hand-picked plots and houses — priced from our rate sheet, verified by our office.</p>
          </div>
          <Link href="/projects" className="hidden font-bold text-brand-600 hover:underline md:block">View all projects →</Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {trending.slice(0, 6).map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="bg-brand-900 py-16 text-white md:py-20">
        <div className="mx-auto max-w-7xl px-4">
          <p className="text-sm font-bold uppercase tracking-widest text-gold-300">Why BAAB</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight md:text-4xl">Why clients trust BAAB Real Estate</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="rounded-[20px] bg-brand-800/80 p-6 ring-1 ring-gold-500/30 transition hover:bg-brand-800">
                <h3 className="text-lg font-bold text-gold-300">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{v.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 grid gap-6 text-center md:grid-cols-4">
            <div><p className="text-3xl font-black text-gold-400">GT Road</p><p className="text-sm text-slate-300">Main GT Road, Rahwali Cantt office</p></div>
            <div><p className="text-3xl font-black text-gold-400">100%</p><p className="text-sm text-slate-300">Transparent transactions</p></div>
            <div><p className="text-3xl font-black text-gold-400">7 days</p><p className="text-sm text-slate-300">Open every week</p></div>
            <div><p className="text-3xl font-black text-gold-400">2 areas</p><p className="text-sm text-slate-300">DHA Gujranwala &amp; GT Road Rahwali Cantt</p></div>
          </div>
        </div>
      </section>

      {/* Around GT Road */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:py-20">
        <p className="text-sm font-bold uppercase tracking-widest text-gold-600">Around GT Road</p>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">What&apos;s near our office</h2>
        <p className="mt-2 max-w-2xl text-slate-500">Popular places around Main GT Road, Rahwali Cantt — the neighbourhood your plot sits in.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {nearbyPlaces.map((p) => (
            <div key={p.name} className="rounded-[20px] bg-white p-5 shadow-sm ring-1 ring-slate-200/80">
              <p className="font-bold text-slate-900">📍 {p.name}</p>
              <p className="mt-1 text-sm text-slate-600">{p.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* What We Offer */}
      <section className="mx-auto max-w-7xl px-4 pb-16 md:pb-20">
        <p className="text-sm font-bold uppercase tracking-widest text-gold-600">What We Offer</p>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">Consultancy, buying &amp; selling — under one roof</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {services.map((s) => (
            <article key={s.slug} className="group overflow-hidden rounded-[20px] bg-white shadow-[0_2px_12px_rgba(15,23,42,0.06)] ring-1 ring-slate-200/80 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="relative h-48 w-full overflow-hidden">
                <Image src={s.image} alt={s.title} fill className="object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <div className="p-5">
                <h3 className="text-xl font-bold text-slate-900">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{s.summary}</p>
                <Link href="/services" className="mt-4 inline-block font-bold text-brand-600 hover:underline">Learn more →</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4">
          <p className="text-sm font-bold uppercase tracking-widest text-gold-600">Featured</p>
          <h2 className="mt-2 text-3xl font-extrabold text-slate-900">5 Marla plots — the most asked-for size</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {featured.slice(0, 2).map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Videos — real Instagram Reels, with their real thumbnails */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-gold-600">Watch our videos</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">Watch our videos</h2>
            <p className="mt-2 text-slate-500">Real videos from our Instagram — Gujranwala property figures, the Metro bus project, and more from @dhagujranwala_baab_real_estate. Tap any video to watch it on Instagram.</p>
          </div>
          <Link href="/videos" className="hidden font-bold text-brand-600 hover:underline md:block">All videos →</Link>
        </div>
        <div className="mt-8 grid items-start gap-6 md:grid-cols-3">
          {reels.slice(0, 5).map((r, i) => (
            <div key={r.url} className="overflow-hidden rounded-[20px] bg-white shadow-sm ring-1 ring-slate-200/80">
              <div className="p-4 pb-0">
                <span className="inline-block rounded-full bg-gold-500 px-3 py-1 text-xs font-bold text-brand-900">{i === 0 ? "★ Latest property video" : "Reel"}</span>
                <p className="mt-2 text-lg font-extrabold leading-snug text-slate-900">{r.title}</p>
                <p className="mt-1 text-xs font-bold uppercase tracking-wide text-gold-600">{r.date}</p>
              </div>
              <div className="px-2 pb-2 pt-3">
                <InstagramReel url={r.url} title={r.title} />
              </div>
              <p className="px-5 pb-5 text-sm text-slate-600">{r.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-16">
        <div className="rounded-[24px] bg-gradient-to-br from-brand-600 to-brand-800 px-6 py-12 text-center text-white shadow-xl ring-1 ring-gold-500/40 md:px-12">
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">Looking to buy, sell or invest?</h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-200">Tell us your budget and requirements. We will shortlist verified GT Road side options and arrange viewings.</p>
          <div className="mx-auto mt-6 flex max-w-lg flex-col gap-3 sm:flex-row sm:justify-center">
            <WhatsAppCta message="Hello BAAB Real Estate, I want to buy / sell / invest in property on the GT Road side of DHA Gujranwala. Please help me." className="flex-1 px-6" />
            <Link href="/contact" className="flex-1 rounded-full border-2 border-gold-400 px-6 py-3 text-center font-bold text-white transition hover:bg-white/10">Contact Us</Link>
          </div>
          <p className="mt-4 text-sm text-slate-200">
            Or WhatsApp {agency.phoneDisplay} · {agency.hours}
          </p>
        </div>
      </section>
    </>
  );
}
