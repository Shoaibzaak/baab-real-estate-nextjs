import type { Metadata } from "next";
import { agency, instagramChannel, reels } from "@/data/projects";
import InstagramReel from "@/components/InstagramReel";

export const metadata: Metadata = {
  title: "Watch on Instagram | BAAB Real Estate",
  description:
    "Watch BAAB Real Estate on Instagram — @dhagujranwala_baab_real_estate. Gujranwala property figures, the Metro bus project, and more from Khawaja Shoaib Lone.",
};

export default function VideosPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <p className="text-sm font-bold uppercase tracking-widest text-gold-600">Instagram · @dhagujranwala_baab_real_estate</p>
      <h1 className="mt-2 text-3xl font-extrabold text-slate-900 md:text-4xl">Watch on Instagram</h1>
      <p className="mt-2 max-w-2xl text-slate-600">
        Our latest videos from Instagram — property figures for Gujranwala, the upcoming Metro bus project, and
        moments from Khawaja Shoaib Lone. Tap any card to watch the Reel on Instagram.
      </p>
      <p className="mt-4">
        <a
          href={instagramChannel}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-full bg-brand-600 px-6 py-3 font-bold text-white hover:bg-brand-700"
        >
          Follow @dhagujranwala_baab_real_estate →
        </a>
      </p>

      <div className="mt-10 grid items-start gap-6 md:grid-cols-2 lg:grid-cols-3">
        {reels.map((r, i) => (
          <div
            key={r.url}
            className="overflow-hidden rounded-[20px] bg-white shadow-[0_2px_12px_rgba(15,23,42,0.06)] ring-1 ring-slate-200/80"
          >
            <div className="p-4 pb-0">
              <span className="inline-block rounded-full bg-gold-500 px-3 py-1 text-xs font-bold text-brand-900">
                {i === 0 ? "★ Latest property video" : "Reel"}
              </span>
              <p className="mt-2 text-lg font-extrabold leading-snug text-slate-900">{r.title}</p>
              <p className="mt-1 text-xs font-bold uppercase tracking-wide text-gold-600">{r.date}</p>
            </div>
            <div className="px-2 pb-2 pt-3">
              <InstagramReel url={r.url} title={r.title} />
            </div>
            <div className="px-5 pb-5">
              <p className="text-sm text-slate-600">{r.note}</p>
              <p className="mt-3 font-bold text-brand-600">
                <a href={r.url} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  Watch on Instagram →
                </a>
              </p>
            </div>
          </div>
        ))}
        <a
          href={instagramChannel}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center rounded-[20px] border-2 border-dashed border-gold-500/60 bg-gold-100/50 p-8 text-center transition hover:bg-gold-100"
        >
          <p className="text-4xl">📸</p>
          <p className="mt-3 text-lg font-extrabold text-brand-600">See all videos</p>
          <p className="mt-1 text-sm text-slate-600">
            More Reels and posts on our Instagram channel — follow {agency.name} for daily updates from GT Road.
          </p>
          <p className="mt-3 font-bold text-brand-600">Open the channel →</p>
        </a>
      </div>
    </div>
  );
}
