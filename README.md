# BAAB Real Estate — Next.js Website

**BAAB Real Estate** — Realtors & Builders, Main GT Road, Rahwali Cantt, Gujranwala.
Tagline: *Legacy Built, Values Upheld*. Owner: Khawaja Shoaib Lone.
WhatsApp: **0334 4614710** (+92 334 4614710). No email on file.

This site covers **only the GT Road side of DHA Gujranwala**: Sectors A and B,
Commercial Zones 1 & 2, Executive Block, Rachna Villas. 16 listings (plots and
files, no houses, no photos on plots). Prices are indicative, checked 3 Dec 2026.

## Tech

Next.js 14 App Router + TypeScript + Tailwind. Static data in `src/data/projects.ts`.
Leaflet interactive map (`src/components/GtRoadLeafletMap.tsx`). Free client-side
chat assistant (`src/lib/assistant.ts` — no API key, no cost). Contact form opens
WhatsApp with the enquiry prefilled — no backend, no database, no email service.
Videos page links to the Instagram Reels (never downloads them).

## Run it

```bash
npm install
npm run build
npm run start
```

## Deploy

```bash
npx vercel deploy --prod
```

Live site: see Vercel project `baab-real-estate-nextjs`.

## GitHub

Repo does not exist yet. Create an **empty** repo named `baab-real-estate-nextjs`
on GitHub (user Shoaibzaak), then push this folder's code to it. Do not add
binaries via the connector — `public/logo.jpg` must be uploaded via the GitHub
web UI or git from a local machine.

## Updating prices

Edit the numbers in `src/data/projects.ts` (dhaPriceGuide / dhaSectors /
gtRoadListings), commit, and redeploy. A Google Sheet price source can be added
later, the same way The Capital Real Estate site uses one.
