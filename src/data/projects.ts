/**
 * STATIC DATA LAYER — the single source of truth for all listings.
 *
 * BAAB Real Estate — DHA Gujranwala GT ROAD SIDE only:
 * Sectors A and B, Commercial Zones 1 & 2, Executive Block, Rachna Villas.
 * No other DHA sectors, no other Gujranwala societies.
 *
 * Everything on the site reads from this file. No page or component
 * fetches data anywhere else.
 *
 * Prices below are indicative "from" prices in PKR, taken from the
 * owner-supplied sector rates (7 Dec 2026, in the DHA Prices Google
 * Sheet — see src/lib/prices.ts). Treat them as starting-price
 * guides, not live quotes. No listing or price was invented.
 */

export type Purpose = "buy" | "rent";
export type PropertyType = "Apartment" | "House" | "Plot" | "Commercial";

export interface Project {
  slug: string;
  name: string;
  location: string;
  city: "Gujranwala";
  country: string;
  developer: string;
  type: PropertyType;
  purpose: Purpose;
  /** Starting price in PKR. */
  priceFrom: number;
  currency: "PKR";
  /** e.g. "5 Marla Residential Plot" */
  configuration: string;
  beds: string;
  baths: number;
  area: string;
  status: "New Launch" | "Under Construction" | "Ready" | "For Sale" | "For Rent";
  handover: string;
  paymentPlan: string;
  /** Plots carry no image — plots carry no images. */
  image?: string;
  tagline: string;
  description: string;
  amenities: string[];
  featured?: boolean;
  trending?: boolean;
}

export interface Service {
  slug: string;
  title: string;
  image: string;
  summary: string;
  points: string[];
}

const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`;

/**
 * DHA GUJRANWALA GT ROAD SIDE — sector rates supplied by the owner,
 * 7 Dec 2026, in the DHA Prices Google Sheet (src/lib/prices.ts reads
 * it live; these code values are the fallback if the Sheet fails).
 * Only the GT Road side rows are used here (Sectors A and B,
 * Commercial Zones 1 & 2, Executive Block).
 *
 * Prices below are INDICATIVE asking ranges from that rate sheet.
 * They move daily and depend on the exact sector, block,
 * corner/park-facing position and dues. They are NOT live quotes
 * and NOT official DHA prices. Every page that shows them carries the
 * disclaimer "Indicative prices — checked 7 December 2026. Confirm the live
 * rate with the office before paying anything."
 * No listing text or photo was copied from any of those sites.
 */

export interface DhaPriceRow {
  size: string;
  category: string;
  lowLakh: number;
  highLakh: number;
  note: string;
}

/** No file/plot guide rows — the owner removed the Guide table (Dec 2026). Kept as an empty list so the GT Road page hides the guide table. */
export const dhaPriceGuide: DhaPriceRow[] = [];

export interface DhaSector {
  sector: string;
  status: string;
  sizes: string;
  priceNote: string;
}

/** GT Road side sectors only — Sector A, Sector B, Commercial Zones 1 & 2, Executive Block (sector-level rates supplied by the owner, 7 Dec 2026). */
export const dhaSectors: DhaSector[] = [
  { sector: "Sector A", status: "", sizes: "5, 10 Marla", priceNote: "5 Marla PKR 45–55 lakh · 10 Marla PKR 75–95 lakh" },
  { sector: "Sector B", status: "", sizes: "5, 10 Marla, 1 Kanal", priceNote: "5 Marla PKR 40–45 lakh · 10 Marla PKR 70–85 lakh · 1 Kanal PKR 1.05–1.25 crore" },
  { sector: "Commercial Zone 1", status: "", sizes: "4 Marla", priceNote: "4 Marla PKR 2.25–2.35 crore" },
  { sector: "Commercial Zone 2", status: "", sizes: "4 Marla", priceNote: "4 Marla PKR 2.25–3.5 crore" },
  { sector: "Executive Block", status: "", sizes: "1, 2 Kanal", priceNote: "1 Kanal PKR 2.5–3 crore · 2 Kanal PKR 4–4.5 crore" },
];

/**
 * ALL DHA Gujranwala sectors — MAP REFERENCE ONLY.
 * Used only for the popups on the home-page map, so visitors can see
 * every sector's indicative price. These rows are NOT listings and do
 * NOT appear in the GT Road price guide or any listing — BAAB deals in
 * the GT Road side only (dhaSectors above). Values from the owner-supplied
 * sector rates, 7 Dec 2026 (DHA Prices Google Sheet).
 */
export const dhaAllSectors: DhaSector[] = [
  { sector: "Sector A", status: "", sizes: "5, 10 Marla", priceNote: "5 Marla PKR 45–55 lakh · 10 Marla PKR 75–95 lakh" },
  { sector: "Sector B", status: "", sizes: "5, 10 Marla, 1 Kanal", priceNote: "5 Marla PKR 40–45 lakh · 10 Marla PKR 70–85 lakh · 1 Kanal PKR 1.05–1.25 crore" },
  { sector: "Sector C", status: "", sizes: "5, 10 Marla", priceNote: "5 Marla PKR 32–55 lakh · 10 Marla PKR 95 lakh–1.05 crore" },
  { sector: "Sector D", status: "", sizes: "1, 2 Kanal", priceNote: "1 Kanal PKR 1.25–1.35 crore · 2 Kanal PKR 2.5–3 crore" },
  { sector: "Sector E", status: "", sizes: "5, 10 Marla, 1 Kanal", priceNote: "5 Marla PKR 30–35 lakh · 10 Marla PKR 65–75 lakh · 1 Kanal PKR 1.05–1.25 crore" },
  { sector: "Sector G", status: "", sizes: "10 Marla, 1 Kanal", priceNote: "10 Marla PKR 85 lakh–1.25 crore · 1 Kanal PKR 1.05–1.35 crore" },
  { sector: "Sector J", status: "", sizes: "10 Marla, 1, 2 Kanal", priceNote: "10 Marla PKR 75–95 lakh · 1 Kanal PKR 1.20–1.35 crore · 2 Kanal PKR 1.5–3 crore" },
  { sector: "Sector K", status: "", sizes: "5, 8 Marla", priceNote: "5 Marla PKR 23–35 lakh · 8 Marla PKR 46–55 lakh" },
  { sector: "Sector L", status: "", sizes: "10 Marla, 1 Kanal", priceNote: "10 Marla PKR 65–75 lakh · 1 Kanal PKR 95 lakh–2.25 crore" },
  { sector: "Sector M", status: "", sizes: "1, 2 Kanal", priceNote: "1 Kanal PKR 72–85 lakh · 2 Kanal PKR 1.75–2.25 crore" },
  { sector: "Sector Q", status: "", sizes: "10 Marla, 1 Kanal", priceNote: "10 Marla PKR 35–90 lakh · 1 Kanal PKR 50–55 lakh" },
  { sector: "Executive Block", status: "", sizes: "1, 2 Kanal", priceNote: "1 Kanal PKR 2.5–3 crore · 2 Kanal PKR 4–4.5 crore" },
  { sector: "Commercial Zone 1", status: "", sizes: "4 Marla", priceNote: "4 Marla PKR 2.25–2.35 crore" },
  { sector: "Commercial Zone 2 North", status: "", sizes: "4 Marla", priceNote: "4 Marla PKR 2.25–3 crore" },
  { sector: "Commercial Zone 2 South", status: "", sizes: "4 Marla", priceNote: "4 Marla PKR 2.25–3.5 crore" },
  { sector: "Commercial Zone 3", status: "", sizes: "4 Marla", priceNote: "4 Marla PKR 2.35–3.5 crore" },
];

export const dhaFacts = {
  location: "Main GT Road (N-5), Rahwali Cantt, Gujranwala — at Chenab Gate",
  size: "About 11,000 kanal, Phase 1 — BAAB covers only the GT Road side: Sectors A & B, Commercial Zones 1 & 2, Executive Block, Rachna Villas",
  ballots:
    "3rd location ballot held late April 2026; 4th Smart Ballot on 17 September 2026 allotted plots to 2016 file holders in new blocks B6 and A2",
  developmentCharges: "Rs 13 lakh (5 Marla), Rs 18 lakh (10 Marla), Rs 32 lakh (1 Kanal) — DHA FAQ, Oct 2026",
  zameenAverage:
    "Zameen.com average asking price, Aug 2026: 5 Marla plot PKR 41.6 lakh; 10 Marla plot PKR 77.2 lakh",
  checkedOn: "7 December 2026",
  sources: [
    { name: "Sector rates supplied by the owner (7 December 2026)", url: "https://docs.google.com/spreadsheets/d/1UNGhN2PTgzCJayK6jAZtzALcGop-pIfgC1jM74dxXAg/edit" },
    { name: "DHA Gujranwala official site (dhagwa.com)", url: "https://www.dhagwa.com/" },
    { name: "Zameen.com average asking prices via which.pk", url: "https://which.pk/property/gujranwala/dha-gujranwala/" },
  ],
};

/**
 * GT ROAD SIDE — the areas this site covers.
 * Sector B is bounded by GT Road on the east and Chenab Road on the south.
 * Sector A sits near the Northern Entrance, adjoining Rachna Villas and
 * Commercial Zone 1. Three entrances, all from GT Road: Northern, Main
 * (near Commercial Zone 2, onto the 200-ft Main Boulevard) and Southern
 * (near Sector B). DHA Gujranwala sits on Main GT Road (N-5) near
 * Rahwali Cantt at Chenab Gate, ~8–10 km from Gujranwala city centre.
 */
export interface GtRoadArea {
  key: string;
  name: string;
  short: string;
  blurb: string;
  sizes: string;
  priceNote: string;
}

export const gtRoadAreas: GtRoadArea[] = [
  {
    key: "sector-a",
    name: "Sector A",
    short: "A",
    blurb: "Near the Northern Entrance, adjoining Rachna Villas and Commercial Zone 1. The dearest 5 Marla sector on the GT Road side.",
    sizes: "5, 10 Marla",
    priceNote: "5 Marla PKR 45–55 lakh · 10 Marla PKR 75–95 lakh",
  },
  {
    key: "sector-b",
    name: "Sector B",
    short: "B",
    blurb: "Bounded by GT Road on the east and Chenab Road on the south, near the Southern Entrance. The most affordable GT Road side sector.",
    sizes: "5, 10 Marla",
    priceNote: "5 Marla PKR 40–45 lakh · 10 Marla PKR 70–85 lakh · 1 Kanal PKR 1.05–1.25 crore",
  },
  {
    key: "commercial-zone-1",
    name: "Commercial Zone 1",
    short: "CZ1",
    blurb: "Commercial plots near the Northern Entrance, adjoining Sector A.",
    sizes: "4, 8 Marla (commercial)",
    priceNote: "4 Marla commercial plot PKR 2.25–2.35 crore",
  },
  {
    key: "commercial-zone-2",
    name: "Commercial Zone 2",
    short: "CZ2",
    blurb: "Commercial plots on the 200-ft Main Boulevard, by the Main Entrance from GT Road.",
    sizes: "4, 8 Marla (commercial)",
    priceNote: "4 Marla commercial plot PKR 2.25–2.35 crore",
  },
  {
    key: "executive-block",
    name: "Executive Block",
    short: "EX",
    blurb: "Premium block on the GT Road side, adjacent to Cantt. 1 and 2 Kanal plots.",
    sizes: "1, 2 Kanal",
    priceNote: "1 Kanal PKR 2.5–3 crore · 2 Kanal PKR 4–4.5 crore",
  },
  {
    key: "rachna-villas",
    name: "Rachna Villas",
    short: "RV",
    blurb: "Gated villa community on the GT Road side, near Sector A and the Northern Entrance.",
    sizes: "Villas",
    priceNote: "Ask the office for the live rate",
  },
];

/**
 * DHA GUJRANWALA — OFFICIAL SECTOR & ZONE MAPS.
 * Every entry below is one item from DHA Gujranwala's official location
 * map page (https://dhagwa.com/Home/LocationMap), linked out to the
 * official sector map file on dhagwa.com. No map image is copied or
 * hotlinked into this site — each card links to DHA's own file.
 * Location notes are written ONLY where DHA's Provisional Master Plan
 * clearly supports them (Sectors A & B front GT Road; CZ-2 sits by the
 * Main Entrance; Executive Block and Rachna Villas are GT Road side).
 * Everything else gets an honest "shown on the official master plan"
 * line — no per-sector facts were invented.
 * Rachna Villas has no separate map on the LocationMap page, so it
 * links to the Provisional Master Plan PDF, where it is labelled.
 */
export const DHA_LOCATION_MAP_URL = "https://dhagwa.com/Home/LocationMap";
export const DHA_MASTER_PLAN_URL =
  "https://dhagwa.com/Content/LocationMap/ProvisionalMasterPlan_updated1.pdf";

export interface DhaOfficialMap {
  name: string;
  kind: string;
  /** True only for the GT Road side areas BAAB deals in. */
  baabDeals: boolean;
  note: string;
  mapUrl: string;
  mapLabel: string;
}

export const dhaOfficialMaps: DhaOfficialMap[] = [
  // GT Road side — BAAB deals here
  {
    name: "Sector A",
    kind: "Residential sector",
    baabDeals: true,
    note: "Fronts Main GT Road, near the Northern Entrance, next to Rachna Villas and Commercial Zone 1.",
    mapUrl: "https://dhagwa.com/Content/LocationMap/SEC%20A_UPDATED_SEP%202026.jpg",
    mapLabel: "Official sector map (JPG)",
  },
  {
    name: "Sector B",
    kind: "Residential sector",
    baabDeals: true,
    note: "Fronts Main GT Road on the east, bounded by Chenab Road on the south, near the Southern Entrance.",
    mapUrl: "https://dhagwa.com/Content/LocationMap/SEC%20B_UPDATED_SEP%202026.jpg",
    mapLabel: "Official sector map (JPG)",
  },
  {
    name: "Commercial Zone 1",
    kind: "Commercial zone",
    baabDeals: true,
    note: "Commercial zone on the GT Road side, adjoining Sector A near the Northern Entrance.",
    mapUrl: "https://dhagwa.com/Content/LocationMap/CZ-01_updated.pdf",
    mapLabel: "Official zone map (PDF)",
  },
  {
    name: "Commercial Zone 2",
    kind: "Commercial zone",
    baabDeals: true,
    note: "Commercial zone on the 200-ft Main Boulevard, by the Main Entrance from GT Road.",
    mapUrl: "https://dhagwa.com/Content/LocationMap/CZ-02_updated.pdf",
    mapLabel: "Official zone map (PDF)",
  },
  {
    name: "Executive Block",
    kind: "Residential block",
    baabDeals: true,
    note: "Premium block on the GT Road side, adjacent to Cantt. Possession is live here.",
    mapUrl: "https://dhagwa.com/Content/Images/executive_block_map.jpeg",
    mapLabel: "Official block map (JPG)",
  },
  {
    name: "Rachna Villas",
    kind: "Villa community",
    baabDeals: true,
    note: "Gated villa community on the GT Road side, near Sector A and the Northern Entrance. Shown on the Provisional Master Plan.",
    mapUrl: DHA_MASTER_PLAN_URL,
    mapLabel: "See it on the Provisional Master Plan (PDF)",
  },
  // All other sectors & zones — for reference only
  {
    name: "Sector C",
    kind: "Residential sector",
    baabDeals: false,
    note: "Residential sector shown on DHA Gujranwala's official master plan — see its official sector map.",
    mapUrl: "https://dhagwa.com/Content/LocationMap/Sec%20C%20Updated%2008%20Jul%2026.jpg",
    mapLabel: "Official sector map (JPG)",
  },
  {
    name: "Sector K & L",
    kind: "Residential sectors",
    baabDeals: false,
    note: "Residential sectors shown on DHA Gujranwala's official master plan — see their official sector map.",
    mapUrl: "https://dhagwa.com/Content/LocationMap/SEC%20K%20&%20L_Updated_30%20JUL%2026.jpg",
    mapLabel: "Official sector map (JPG)",
  },
  {
    name: "Sector G",
    kind: "Residential sector",
    baabDeals: false,
    note: "Residential sector shown on DHA Gujranwala's official master plan — see its official sector map.",
    mapUrl: "https://dhagwa.com/Content/LocationMap/Sec%20G%20Updated%20Map%2011%20Oct%2024.pdf",
    mapLabel: "Official sector map (PDF)",
  },
  {
    name: "Sector D",
    kind: "Residential sector",
    baabDeals: false,
    note: "Residential sector shown on DHA Gujranwala's official master plan — see its official sector map.",
    mapUrl: "https://dhagwa.com/Content/LocationMap/Sector%20D.jpg",
    mapLabel: "Official sector map (JPG)",
  },
  {
    name: "Sector J",
    kind: "Residential sector",
    baabDeals: false,
    note: "Residential sector shown on DHA Gujranwala's official master plan — see its official sector map.",
    mapUrl: "https://dhagwa.com/Content/LocationMap/SEC%20J_UPDATED_SEP%202026.jpg",
    mapLabel: "Official sector map (JPG)",
  },
  {
    name: "Sector Q",
    kind: "Residential sector",
    baabDeals: false,
    note: "Residential sector shown on DHA Gujranwala's official master plan — see its official sector map.",
    mapUrl: "https://dhagwa.com/Content/LocationMap/SectorQ.jpg",
    mapLabel: "Official sector map (JPG)",
  },
  {
    name: "Sector E",
    kind: "Residential sector",
    baabDeals: false,
    note: "Residential sector shown on DHA Gujranwala's official master plan — see its official sector map.",
    mapUrl: "https://dhagwa.com/Content/LocationMap/SEC%20E_UPDATED_SEP%202026.jpg",
    mapLabel: "Official sector map (JPG)",
  },
  {
    name: "Villa Sector A",
    kind: "Villa sector",
    baabDeals: false,
    note: "Villa sector shown on DHA Gujranwala's official master plan — see its official sector map.",
    mapUrl: "https://dhagwa.com/Content/LocationMap/VillaMap.jpg",
    mapLabel: "Official sector map (JPG)",
  },
  {
    name: "Sector M",
    kind: "Residential sector",
    baabDeals: false,
    note: "Residential sector shown on DHA Gujranwala's official master plan — see its official sector map.",
    mapUrl: "https://dhagwa.com/Content/LocationMap/SEC-M_UPDATED_SEP-2026.jpg",
    mapLabel: "Official sector map (JPG)",
  },
  {
    name: "Commercial Zone 3",
    kind: "Commercial zone",
    baabDeals: false,
    note: "Commercial zone shown on DHA Gujranwala's official master plan — see its official zone map.",
    mapUrl: "https://dhagwa.com/Content/LocationMap/CZ-3.jpg",
    mapLabel: "Official zone map (JPG)",
  },
  {
    name: "Sector K Main Commercial",
    kind: "Commercial area",
    baabDeals: false,
    note: "Main commercial area of Sector K, shown on DHA Gujranwala's official master plan.",
    mapUrl: "https://dhagwa.com/Content/LocationMap/SEC%20K_MAIN%20COMMERCIAL.jpg",
    mapLabel: "Official commercial map (JPG)",
  },
  {
    name: "Sector L Main Commercial",
    kind: "Commercial area",
    baabDeals: false,
    note: "Main commercial area of Sector L, shown on DHA Gujranwala's official master plan.",
    mapUrl: "https://dhagwa.com/Content/LocationMap/SEC%20L_MAIN%20COMMERCIAL.jpg",
    mapLabel: "Official commercial map (JPG)",
  },
  {
    name: "Sector M Main Commercial",
    kind: "Commercial area",
    baabDeals: false,
    note: "Main commercial area of Sector M, shown on DHA Gujranwala's official master plan.",
    mapUrl: "https://dhagwa.com/Content/LocationMap/SEC%20M_MAIN%20COMMERCIAL.jpg",
    mapLabel: "Official commercial map (JPG)",
  },
  {
    name: "Dealer's Enclave — Commercial Zone 4",
    kind: "Commercial zone",
    baabDeals: false,
    note: "Commercial zone (Dealer's Enclave) shown on DHA Gujranwala's official master plan — see its official zone map.",
    mapUrl: "https://dhagwa.com/Content/LocationMap/DEALER-ENCLAVE_SEP-2026.jpg",
    mapLabel: "Official zone map (JPG)",
  },
];

/** Popular places around GT Road, Rahwali Cantt — names only, no distances. */
export interface NearbyPlace {
  name: string;
  note: string;
}

export const nearbyPlaces: NearbyPlace[] = [
  { name: "Rahwali Cantt", note: "The cantonment our office sits next to, on Main GT Road." },
  { name: "Chenab Gate", note: "The GT Road gate into DHA Gujranwala and Rahwali Cantt." },
  { name: "Fun Dunya Amusement Park", note: "Family amusement park at Fazal Centre, GT Road, Rahwali Cantt." },
  { name: "Cantt Golf Course", note: "Golf course inside Rahwali Cantt, minutes from the GT Road side." },
  { name: "DC Colony", note: "Settled residential colony next to DHA Gujranwala." },
  { name: "Askari Housing", note: "Army housing scheme near Rahwali Cantt." },
  { name: "Trust Plaza", note: "Commercial plaza on GT Road, Rahwali Cantt." },
  { name: "Breakout", note: "Clothing outlet on Main GT Road, right near our office." },
  { name: "DHQ Hospital Gujranwala", note: "District Headquarters hospital in Gujranwala city." },
  { name: "Army Public School", note: "School in Rahwali Cantt." },
  { name: "Combined Military Hospital", note: "CMH in Rahwali Cantt." },
];

/** Instagram videos — link cards only, videos are never downloaded or copied. */
export interface Reel {
  date: string;
  title: string;
  note: string;
  url: string;
}

export const instagramChannel = "https://www.instagram.com/dhagujranwala_baab_real_estate/";

export const reels: Reel[] = [
  {
    date: "4 Dec 2026",
    title: "Just one glance, and that says it all",
    note: "A quick look that says it all — the latest Reel from the channel.",
    url: "https://www.instagram.com/reel/DghuP6yIbD-/",
  },
  {
    date: "29 Nov 2026",
    title: "Gujranwala figures + Metro bus project",
    note: "Breaking down the exact figures you need to secure your spot in Gujranwala — plus the upcoming Gujranwala Metro bus project.",
    url: "https://www.instagram.com/reel/DgVJDk8ore-/",
  },
  {
    date: "26 Nov 2026",
    title: "Show up, stay patient, keep going",
    note: "Motivation from Khawaja Shoaib Lone — show up, stay patient, keep going.",
    url: "https://www.instagram.com/reel/DgOTcafIlIZ/",
  },
  {
    date: "31 Oct 2026",
    title: "Built on bad decisions and good memories",
    note: "A look back — built on bad decisions and good memories.",
    url: "https://www.instagram.com/reel/DfLFFeVoMW5/",
  },
  {
    date: "17 Oct 2026",
    title: "Kashmir point",
    note: "Kashmir point — a travel moment from the channel.",
    url: "https://www.instagram.com/reel/DenRLqpIYnU/",
  },
];

/**
 * GT ROAD SIDE LISTINGS — plots only, no houses, no files.
 * Every row comes from the A/B + Executive Block prices above
 * (checked 7 Dec 2026). Nothing invented.
 */
export const gtRoadListings: Project[] = [
  {
    slug: "dha-gujranwala-5-marla-plot-sector-a1",
    name: "5 Marla Residential Plot, Sector A1 — DHA Gujranwala",
    location: "Sector A1, DHA Gujranwala",
    city: "Gujranwala",
    country: "Pakistan",
    developer: "DHA Gujranwala",
    type: "Plot",
    purpose: "buy",
    priceFrom: 4500000,
    currency: "PKR",
    configuration: "5 Marla Residential Plot",
    beds: "—",
    baths: 0,
    area: "5 Marla",
    status: "For Sale",
    handover: "Non-possession",
    paymentPlan: "Full payment",
    tagline: "GT Road side — the dearest 5 Marla block in Sector A.",
    description:
      "A 5 Marla residential plot in Sector A1, DHA Gujranwala, on the GT Road side near the Northern Entrance. Indicative asking range PKR 45–55 lakh (checked 7 Dec 2026) — confirm the live rate with the office before paying anything.",
    amenities: ["Gated DHA community", "Wide roads", "Parks nearby", "Near Main GT Road"],
  },
  {
    slug: "dha-gujranwala-10-marla-plot-sector-a1",
    name: "10 Marla Residential Plot, Sector A1 — DHA Gujranwala",
    location: "Sector A1, DHA Gujranwala",
    city: "Gujranwala",
    country: "Pakistan",
    developer: "DHA Gujranwala",
    type: "Plot",
    purpose: "buy",
    priceFrom: 7500000,
    currency: "PKR",
    configuration: "10 Marla Residential Plot",
    beds: "—",
    baths: 0,
    area: "10 Marla",
    status: "For Sale",
    handover: "Non-possession",
    paymentPlan: "Full payment",
    tagline: "GT Road side — a full 10 Marla in Sector A1.",
    description:
      "A 10 Marla residential plot in Sector A1, DHA Gujranwala, on the GT Road side near the Northern Entrance. Indicative asking range PKR 75–95 lakh (checked 7 Dec 2026).",
    amenities: ["Gated DHA community", "Wide roads", "Parks nearby", "Near Main GT Road"],
  },
  {
    slug: "dha-gujranwala-5-marla-plot-sector-a2",
    name: "5 Marla Residential Plot, Sector A2 — DHA Gujranwala",
    location: "Sector A2, DHA Gujranwala",
    city: "Gujranwala",
    country: "Pakistan",
    developer: "DHA Gujranwala",
    type: "Plot",
    purpose: "buy",
    priceFrom: 4500000,
    currency: "PKR",
    configuration: "5 Marla Residential Plot",
    beds: "—",
    baths: 0,
    area: "5 Marla",
    status: "For Sale",
    handover: "Non-possession",
    paymentPlan: "Full payment",
    tagline: "GT Road side — Sector A2, the dearest 5 Marla block.",
    description:
      "A 5 Marla residential plot in Sector A2, DHA Gujranwala, on the GT Road side. Indicative asking range PKR 45–55 lakh (checked 7 Dec 2026).",
    amenities: ["Gated DHA community", "Wide roads", "Parks nearby", "Near Main GT Road"],
  },
  {
    slug: "dha-gujranwala-10-marla-plot-sector-a2",
    name: "10 Marla Residential Plot, Sector A2 — DHA Gujranwala",
    location: "Sector A2, DHA Gujranwala",
    city: "Gujranwala",
    country: "Pakistan",
    developer: "DHA Gujranwala",
    type: "Plot",
    purpose: "buy",
    priceFrom: 7500000,
    currency: "PKR",
    configuration: "10 Marla Residential Plot",
    beds: "—",
    baths: 0,
    area: "10 Marla",
    status: "For Sale",
    handover: "Non-possession",
    paymentPlan: "Full payment",
    tagline: "GT Road side — a full 10 Marla in Sector A2.",
    description:
      "A 10 Marla residential plot in Sector A2, DHA Gujranwala, on the GT Road side. Indicative asking range PKR 75–95 lakh (checked 7 Dec 2026).",
    amenities: ["Gated DHA community", "Wide roads", "Parks nearby", "Near Main GT Road"],
  },
  {
    slug: "dha-gujranwala-5-marla-plot-sector-b1",
    name: "5 Marla Residential Plot, Sector B1 — DHA Gujranwala",
    location: "Sector B1, DHA Gujranwala",
    city: "Gujranwala",
    country: "Pakistan",
    developer: "DHA Gujranwala",
    type: "Plot",
    purpose: "buy",
    priceFrom: 4000000,
    currency: "PKR",
    configuration: "5 Marla Residential Plot",
    beds: "—",
    baths: 0,
    area: "5 Marla",
    status: "For Sale",
    handover: "Non-possession",
    paymentPlan: "Full payment",
    tagline: "GT Road side — the most affordable 5 Marla on GT Road.",
    description:
      "A 5 Marla residential plot in Sector B1, DHA Gujranwala — Sector B is bounded by GT Road on the east and Chenab Road on the south, near the Southern Entrance. Indicative asking range PKR 40–45 lakh (checked 7 Dec 2026).",
    amenities: ["Gated DHA community", "Near Southern Entrance", "Parks nearby", "On GT Road side"],
  },
  {
    slug: "dha-gujranwala-10-marla-plot-sector-b1",
    name: "10 Marla Residential Plot, Sector B1 — DHA Gujranwala",
    location: "Sector B1, DHA Gujranwala",
    city: "Gujranwala",
    country: "Pakistan",
    developer: "DHA Gujranwala",
    type: "Plot",
    purpose: "buy",
    priceFrom: 7000000,
    currency: "PKR",
    configuration: "10 Marla Residential Plot",
    beds: "—",
    baths: 0,
    area: "10 Marla",
    status: "For Sale",
    handover: "Non-possession",
    paymentPlan: "Full payment",
    tagline: "GT Road side — a full 10 Marla in Sector B1.",
    description:
      "A 10 Marla residential plot in Sector B1, DHA Gujranwala, on the GT Road side near the Southern Entrance. Indicative asking range PKR 70–85 lakh (checked 7 Dec 2026).",
    amenities: ["Gated DHA community", "Near Southern Entrance", "Parks nearby", "On GT Road side"],
  },
  {
    slug: "dha-gujranwala-5-marla-plot-sector-b4",
    name: "5 Marla Residential Plot, Sector B4 — DHA Gujranwala",
    location: "Sector B4, DHA Gujranwala",
    city: "Gujranwala",
    country: "Pakistan",
    developer: "DHA Gujranwala",
    type: "Plot",
    purpose: "buy",
    priceFrom: 4000000,
    currency: "PKR",
    configuration: "5 Marla Residential Plot",
    beds: "—",
    baths: 0,
    area: "5 Marla",
    status: "For Sale",
    handover: "Non-possession",
    paymentPlan: "Full payment",
    tagline: "GT Road side — Sector B4, near the Southern Entrance.",
    description:
      "A 5 Marla residential plot in Sector B4, DHA Gujranwala, on the GT Road side. Indicative asking range PKR 40–45 lakh (checked 7 Dec 2026).",
    amenities: ["Gated DHA community", "Wide roads", "Parks nearby", "On GT Road side"],
  },
  {
    slug: "dha-gujranwala-10-marla-plot-sector-b4",
    name: "10 Marla Residential Plot, Sector B4 — DHA Gujranwala",
    location: "Sector B4, DHA Gujranwala",
    city: "Gujranwala",
    country: "Pakistan",
    developer: "DHA Gujranwala",
    type: "Plot",
    purpose: "buy",
    priceFrom: 7000000,
    currency: "PKR",
    configuration: "10 Marla Residential Plot",
    beds: "—",
    baths: 0,
    area: "10 Marla",
    status: "For Sale",
    handover: "Non-possession",
    paymentPlan: "Full payment",
    tagline: "GT Road side — a full 10 Marla in Sector B4.",
    description:
      "A 10 Marla residential plot in Sector B4, DHA Gujranwala, on the GT Road side. Indicative asking range PKR 70–85 lakh (checked 7 Dec 2026).",
    amenities: ["Gated DHA community", "Wide roads", "Parks nearby", "On GT Road side"],
  },
  {
    slug: "dha-gujranwala-5-marla-plot-sector-b5",
    name: "5 Marla Residential Plot, Sector B5 — DHA Gujranwala",
    location: "Sector B5, DHA Gujranwala",
    city: "Gujranwala",
    country: "Pakistan",
    developer: "DHA Gujranwala",
    type: "Plot",
    purpose: "buy",
    priceFrom: 4000000,
    currency: "PKR",
    configuration: "5 Marla Residential Plot",
    beds: "—",
    baths: 0,
    area: "5 Marla",
    status: "For Sale",
    handover: "Non-possession",
    paymentPlan: "Full payment",
    tagline: "GT Road side — Sector B5, near the Southern Entrance.",
    description:
      "A 5 Marla residential plot in Sector B5, DHA Gujranwala, on the GT Road side. Indicative asking range PKR 40–45 lakh (checked 7 Dec 2026).",
    amenities: ["Gated DHA community", "Wide roads", "Parks nearby", "On GT Road side"],
  },
  {
    slug: "dha-gujranwala-10-marla-plot-sector-b5",
    name: "10 Marla Residential Plot, Sector B5 — DHA Gujranwala",
    location: "Sector B5, DHA Gujranwala",
    city: "Gujranwala",
    country: "Pakistan",
    developer: "DHA Gujranwala",
    type: "Plot",
    purpose: "buy",
    priceFrom: 7000000,
    currency: "PKR",
    configuration: "10 Marla Residential Plot",
    beds: "—",
    baths: 0,
    area: "10 Marla",
    status: "For Sale",
    handover: "Non-possession",
    paymentPlan: "Full payment",
    tagline: "GT Road side — a full 10 Marla in Sector B5.",
    description:
      "A 10 Marla residential plot in Sector B5, DHA Gujranwala, on the GT Road side. Indicative asking range PKR 70–85 lakh (checked 7 Dec 2026).",
    amenities: ["Gated DHA community", "Wide roads", "Parks nearby", "On GT Road side"],
  },
  {
    slug: "dha-gujranwala-1-kanal-plot-executive-block",
    name: "1 Kanal Residential Plot, Executive Block — DHA Gujranwala",
    location: "Executive Block, DHA Gujranwala",
    city: "Gujranwala",
    country: "Pakistan",
    developer: "DHA Gujranwala",
    type: "Plot",
    purpose: "buy",
    priceFrom: 25000000,
    currency: "PKR",
    configuration: "1 Kanal Residential Plot",
    beds: "—",
    baths: 0,
    area: "1 Kanal",
    status: "For Sale",
    handover: "Possession live",
    paymentPlan: "Full payment",
    tagline: "Premium Executive Block living.",
    description:
      "A 1 Kanal residential plot in the Executive Block, DHA Gujranwala — the premium block on the GT Road side, adjacent to Cantt. Indicative asking range PKR 2.5–3 crore (checked 7 Dec 2026).",
    amenities: ["Premium block", "Wide boulevards", "Gated DHA community"],
  },
  {
    slug: "dha-gujranwala-2-kanal-plot-executive-block",
    name: "2 Kanal Residential Plot, Executive Block — DHA Gujranwala",
    location: "Executive Block, DHA Gujranwala",
    city: "Gujranwala",
    country: "Pakistan",
    developer: "DHA Gujranwala",
    type: "Plot",
    purpose: "buy",
    priceFrom: 40000000,
    currency: "PKR",
    configuration: "2 Kanal Residential Plot",
    beds: "—",
    baths: 0,
    area: "2 Kanal",
    status: "For Sale",
    handover: "Possession live",
    paymentPlan: "Full payment",
    tagline: "A full 2 Kanal in the premium Executive Block.",
    description:
      "A 2 Kanal residential plot in the Executive Block, DHA Gujranwala — the premium block on the GT Road side, adjacent to Cantt. Indicative asking range PKR 4–4.5 crore (checked 7 Dec 2026).",
    amenities: ["Premium block", "Wide boulevards", "Gated DHA community"],
  },




];

/** Every listing on the site — GT Road side only (16). */
export const allListings: Project[] = [...gtRoadListings];

export const services: Service[] = [
  {
    slug: "consultancy",
    title: "Consultancy",
    image: img("photo-1560518883-ce09059eeffa"),
    summary:
      "Talk to Khawaja Shoaib Lone and his team for honest advice on GT Road side plots — market rates and which sector fits your budget.",
    points: [
      "Market analysis and investment trends",
      "Short-term and long-term investment advice",
      "Guidance on DHA files, ballots and dues",
      "Overseas Pakistani buyer support",
    ],
  },
  {
    slug: "buying",
    title: "Buying",
    image: img("photo-1582407947304-fd86f028f716"),
    summary:
      "Share your budget and requirements, and we will find you a plot or file on the GT Road side of DHA Gujranwala — Sectors A and B, Executive Block, or the Commercial Zones.",
    points: [
      "Plots and files on the GT Road side only",
      "Verified listings only — no disputed files",
      "Price negotiation on your behalf",
      "Complete documentation support",
    ],
  },
  {
    slug: "selling",
    title: "Selling",
    image: img("photo-1486406146926-c627a92ad1ab"),
    summary:
      "Selling your GT Road side plot or file through BAAB Real Estate means it reaches buyers who already want this side of DHA — get in touch today.",
    points: [
      "Free property valuation",
      "Marketing to our buyer network in Pakistan and abroad",
      "Buyer screening and verification",
      "Fast, transparent closing",
    ],
  },
];

export const agency = {
  name: "BAAB Real Estate",
  shortName: "BAAB",
  tagline: "Legacy Built, Values Upheld",
  // Owner's phone / WhatsApp number, supplied 2026-12-03:
  // local format 0334 4614710 → international +92 334 4614710.
  phoneDisplay: "+92 334 4614710",
  // WHATSAPP — live. International format, no +, no spaces:
  // 0334 4614710 → 923344614710. The WhatsApp button and all detail-page
  // CTAs link to https://wa.me/923344614710?text=<prefilled message>.
  // If this is ever emptied, the button falls back to the /contact page
  // instead of a broken wa.me link.
  whatsappNumber: "923344614710",
  // No email on file — do not invent one. Email is omitted from the site.
  address: "Main GT Road, Rahwali Cantt, Gujranwala, Pakistan (near Breakout)",
  addressShort: "Main GT Road, Rahwali Cantt",
  hours: "Open 7 days a week",
  instagram: "https://www.instagram.com/dhagujranwala_baab_real_estate/",
  vision:
    "BAAB Real Estate was not founded merely for the buying and selling of land or plots, but to give rise to a strong relationship built on trust, transparency, and long-term value. Our aim is to provide our clients not merely property, but a secure future, quality construction, and trustworthy consultation.",
};

export interface TeamMember {
  name: string;
  role: string;
  initials: string;
  bio: string;
  phoneDisplay?: string;
  phone?: string;
}

export const team: TeamMember[] = [
  {
    name: "Khawaja Shoaib Lone",
    role: "Founder & CEO",
    initials: "KS",
    phoneDisplay: "+92 334 4614710",
    phone: "923344614710",
    bio: "Founder of BAAB Real Estate — Realtors & Builders on Main GT Road, Rahwali Cantt. He deals in DHA Gujranwala GT Road side plots and files, and leads every deal from first call to final transfer.",
  },
];

export const values = [
  {
    title: "Trust",
    text: "A strong relationship built on trust — our word is our bond, from the first call to the final transfer.",
  },
  {
    title: "Transparency",
    text: "Clear rates, clear dues, clear paperwork. No hidden charges, no surprises at transfer time.",
  },
  {
    title: "Long-term value",
    text: "We guide you to plots that hold their value — not just the cheapest deal today.",
  },
  {
    title: "Quality & consultation",
    text: "Quality construction advice and trustworthy consultation, so you buy a secure future — not just a property.",
  },
];

export function formatPrice(p: Project): string {
  return `PKR ${p.priceFrom.toLocaleString("en-US")}`;
}

export function getProject(slug: string): Project | undefined {
  return allListings.find((p) => p.slug === slug);
}

export function formatLakh(lakh: number): string {
  if (lakh >= 100) return `PKR ${(lakh / 100).toFixed(2).replace(/\.00$/, "")} crore`;
  return `PKR ${lakh} lakh`;
}
