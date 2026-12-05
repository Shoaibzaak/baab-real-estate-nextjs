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
 * public DHA Gujranwala market data checked 3 Dec 2026 (see the
 * dhaPriceGuide / dhaSectors notes). Treat them as starting-price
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
 * DHA GUJRANWALA GT ROAD SIDE — public market data, checked 2026-12-03.
 *
 * Source: the daily-updated DHA Gujranwala plot-rates board at
 * emanholdings.pk (updated 3 Dec 2026, 00:04 PKT; 80 rates across
 * 13 sectors). The official DHA Gujranwala site dhagwa.com publishes
 * no rates table in text, so rates are NOT claimed from dhagwa.com.
 * Only the GT Road side rows are used here (Sectors A and B,
 * Executive Block, plus files). File prices come from the same board
 * and older public guides.
 *
 * Prices below are INDICATIVE asking ranges from those public sources.
 * They move daily and depend on the exact sector, block, possession
 * status, corner/park-facing position and dues. They are NOT live quotes
 * and NOT official DHA prices. Every page that shows them carries the
 * disclaimer "Indicative prices — checked 3 Dec 2026. Confirm the live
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

export const dhaPriceGuide: DhaPriceRow[] = [
  { size: "5 Marla", category: "Residential file (unallocated)", lowLakh: 16.5, highLakh: 17, note: "Cheapest way into any DHA scheme in Punjab" },
  { size: "10 Marla", category: "Residential file (unallocated)", lowLakh: 29, highLakh: 31, note: "Allocation files trade higher" },
  { size: "1 Kanal", category: "Residential file (unallocated)", lowLakh: 54, highLakh: 55, note: "Allocation files trade higher" },
  { size: "4 Marla", category: "Commercial file", lowLakh: 82.5, highLakh: 85, note: "8 Marla commercial file ~PKR 1.6–1.7 crore" },
  { size: "5 Marla", category: "Located residential plot — GT Road side", lowLakh: 40, highLakh: 60, note: "Sector B1 cheapest (40–45 lakh); Sector A2 dearest (52–60 lakh)" },
  { size: "10 Marla", category: "Located residential plot — GT Road side", lowLakh: 70, highLakh: 95, note: "Sector B1 cheapest (70–78 lakh); Sector A2 dearest (85–95 lakh)" },
  { size: "1 Kanal", category: "Located residential plot — Executive Block", lowLakh: 275, highLakh: 325, note: "Premium Executive Block, possession live" },
  { size: "2 Kanal", category: "Located residential plot — Executive Block", lowLakh: 480, highLakh: 610, note: "Premium Executive Block, possession live" },
];

export interface DhaSector {
  sector: string;
  status: string;
  sizes: string;
  priceNote: string;
}

/** GT Road side sectors only — A1, A2, B1, B4, B5, Executive Block. */
export const dhaSectors: DhaSector[] = [
  { sector: "Sector A1", status: "Non-possession", sizes: "5, 10 Marla", priceNote: "5 Marla PKR 45–56 lakh · 10 Marla PKR 75–82 lakh" },
  { sector: "Sector A2", status: "Non-possession", sizes: "5, 10 Marla", priceNote: "5 Marla PKR 52–60 lakh · 10 Marla PKR 85–95 lakh" },
  { sector: "Sector B1", status: "Non-possession", sizes: "5, 10 Marla", priceNote: "5 Marla PKR 40–45 lakh · 10 Marla PKR 70–78 lakh" },
  { sector: "Sector B4", status: "Non-possession", sizes: "5, 10 Marla", priceNote: "5 Marla PKR 42–48 lakh · 10 Marla PKR 82–88 lakh" },
  { sector: "Sector B5", status: "Non-possession", sizes: "5, 10 Marla", priceNote: "5 Marla PKR 45–52 lakh · 10 Marla PKR 80–88 lakh" },
  { sector: "Executive Block", status: "Possession live", sizes: "1, 2 Kanal", priceNote: "1 Kanal PKR 2.75–3.25 crore · 2 Kanal PKR 4.8–6.1 crore" },
];

/**
 * ALL DHA Gujranwala sectors — MAP REFERENCE ONLY.
 * Used only for the popups on the home-page map, so visitors can see
 * every sector's indicative price. These rows are NOT listings and do
 * NOT appear in the GT Road price guide or any listing — BAAB deals in
 * the GT Road side only (dhaSectors above). Values copied from the DHA
 * Gujranwala guide, checked 3 Dec 2026 (emanholdings.pk daily board).
 */
export const dhaAllSectors: DhaSector[] = [
  { sector: "Sector A1", status: "Non-possession", sizes: "5, 10 Marla", priceNote: "5 Marla PKR 45–56 lakh · 10 Marla PKR 75–82 lakh" },
  { sector: "Sector A2", status: "Non-possession", sizes: "5, 10 Marla", priceNote: "5 Marla PKR 52–60 lakh · 10 Marla PKR 85–95 lakh" },
  { sector: "Sector B1", status: "Non-possession", sizes: "5, 10 Marla", priceNote: "5 Marla PKR 40–45 lakh · 10 Marla PKR 70–78 lakh" },
  { sector: "Sector B4", status: "Non-possession", sizes: "5, 10 Marla", priceNote: "5 Marla PKR 42–48 lakh · 10 Marla PKR 82–88 lakh" },
  { sector: "Sector B5", status: "Non-possession", sizes: "5, 10 Marla", priceNote: "5 Marla PKR 45–52 lakh · 10 Marla PKR 80–88 lakh" },
  { sector: "Sector C1", status: "Possession live", sizes: "5 Marla", priceNote: "5 Marla PKR 37–42 lakh" },
  { sector: "Sector C2", status: "Possession live", sizes: "5 Marla", priceNote: "5 Marla PKR 35–40 lakh" },
  { sector: "Sector C3", status: "Non-possession", sizes: "5 Marla", priceNote: "5 Marla PKR 40–46 lakh" },
  { sector: "Sector C4", status: "Non-possession", sizes: "5 Marla", priceNote: "5 Marla PKR 42–48 lakh" },
  { sector: "Sector C5", status: "Possession live", sizes: "10 Marla", priceNote: "10 Marla PKR 88–96.5 lakh" },
  { sector: "Sector C6", status: "Non-possession", sizes: "10 Marla", priceNote: "10 Marla PKR 92 lakh–1.05 crore" },
  { sector: "Sector D1", status: "Non-possession", sizes: "1 Kanal", priceNote: "1 Kanal PKR 1.08–1.10 crore" },
  { sector: "Sector G", status: "Possession live", sizes: "10 Marla, 1 Kanal", priceNote: "10 Marla PKR 66–72 lakh · 1 Kanal PKR 1.05–1.22 crore" },
  { sector: "Sector K", status: "Construction ready", sizes: "5, 8 Marla", priceNote: "5 Marla PKR 27–38 lakh — cheapest entry for a located plot" },
  { sector: "Sector L", status: "Construction ready", sizes: "10 Marla, 1 Kanal", priceNote: "10 Marla PKR 62–73 lakh · 1 Kanal PKR 92 lakh–1.15 crore" },
  { sector: "Sector Q", status: "Non-possession", sizes: "10 Marla, 1 Kanal", priceNote: "10 Marla PKR 42–55 lakh · 1 Kanal PKR 64–75 lakh — lowest entry for a located plot" },
  { sector: "Executive Block", status: "Possession live", sizes: "1, 2 Kanal", priceNote: "1 Kanal PKR 2.75–3.25 crore · 2 Kanal PKR 4.8–6.1 crore" },
];

export const dhaFacts = {
  location: "Main GT Road (N-5), Rahwali Cantt, Gujranwala — at Chenab Gate",
  size: "About 11,000 kanal, Phase 1 — BAAB covers only the GT Road side: Sectors A & B, Commercial Zones 1 & 2, Executive Block, Rachna Villas",
  possession: "Possession live in the Executive Block; Sectors A and B are non-possession",
  ballots:
    "3rd location ballot held late April 2026; 4th Smart Ballot on 17 September 2026 allotted plots to 2016 file holders in new blocks B6 and A2",
  developmentCharges: "Rs 13 lakh (5 Marla), Rs 18 lakh (10 Marla), Rs 32 lakh (1 Kanal) — DHA FAQ, Oct 2026",
  zameenAverage:
    "Zameen.com average asking price, Aug 2026: 5 Marla plot PKR 41.6 lakh; 10 Marla plot PKR 77.2 lakh",
  checkedOn: "3 December 2026",
  sources: [
    { name: "emanholdings.pk — DHA Gujranwala daily plot rates board (updated 3 Dec 2026)", url: "https://emanholdings.pk/dha-gujranwala/plot-rates-2026" },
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
    priceNote: "5 Marla PKR 45–60 lakh · 10 Marla PKR 75–95 lakh",
  },
  {
    key: "sector-b",
    name: "Sector B",
    short: "B",
    blurb: "Bounded by GT Road on the east and Chenab Road on the south, near the Southern Entrance. The most affordable GT Road side sector.",
    sizes: "5, 10 Marla",
    priceNote: "5 Marla PKR 40–52 lakh · 10 Marla PKR 70–88 lakh",
  },
  {
    key: "commercial-zone-1",
    name: "Commercial Zone 1",
    short: "CZ1",
    blurb: "Commercial plots near the Northern Entrance, adjoining Sector A.",
    sizes: "4, 8 Marla (commercial)",
    priceNote: "4 Marla commercial file PKR 82.5–85 lakh",
  },
  {
    key: "commercial-zone-2",
    name: "Commercial Zone 2",
    short: "CZ2",
    blurb: "Commercial plots on the 200-ft Main Boulevard, by the Main Entrance from GT Road.",
    sizes: "4, 8 Marla (commercial)",
    priceNote: "4 Marla commercial file PKR 82.5–85 lakh",
  },
  {
    key: "executive-block",
    name: "Executive Block",
    short: "EX",
    blurb: "Premium block on the GT Road side, adjacent to Cantt. Possession live — 1 and 2 Kanal plots.",
    sizes: "1, 2 Kanal",
    priceNote: "1 Kanal PKR 2.75–3.25 crore · 2 Kanal PKR 4.8–6.1 crore",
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
  {
    date: "16 Oct 2026",
    title: "Sakoooon",
    note: "Peace — a travel moment from the channel.",
    url: "https://www.instagram.com/reel/DeklMhyI5y6/",
  },
];

/**
 * GT ROAD SIDE LISTINGS — plots and files only, no houses.
 * Every row comes from the A/B + Executive Block + file prices above
 * (checked 3 Dec 2026). Nothing invented.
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
      "A 5 Marla residential plot in Sector A1, DHA Gujranwala, on the GT Road side near the Northern Entrance. Indicative asking range PKR 45–56 lakh (checked 3 Dec 2026) — confirm the live rate with the office before paying anything.",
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
      "A 10 Marla residential plot in Sector A1, DHA Gujranwala, on the GT Road side near the Northern Entrance. Indicative asking range PKR 75–82 lakh (checked 3 Dec 2026).",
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
    priceFrom: 5200000,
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
      "A 5 Marla residential plot in Sector A2, DHA Gujranwala, on the GT Road side. Indicative asking range PKR 52–60 lakh (checked 3 Dec 2026).",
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
    priceFrom: 8500000,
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
      "A 10 Marla residential plot in Sector A2, DHA Gujranwala, on the GT Road side. Indicative asking range PKR 85–95 lakh (checked 3 Dec 2026).",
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
      "A 5 Marla residential plot in Sector B1, DHA Gujranwala — Sector B is bounded by GT Road on the east and Chenab Road on the south, near the Southern Entrance. Indicative asking range PKR 40–45 lakh (checked 3 Dec 2026).",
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
      "A 10 Marla residential plot in Sector B1, DHA Gujranwala, on the GT Road side near the Southern Entrance. Indicative asking range PKR 70–78 lakh (checked 3 Dec 2026).",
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
    priceFrom: 4200000,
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
      "A 5 Marla residential plot in Sector B4, DHA Gujranwala, on the GT Road side. Indicative asking range PKR 42–48 lakh (checked 3 Dec 2026).",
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
    priceFrom: 8200000,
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
      "A 10 Marla residential plot in Sector B4, DHA Gujranwala, on the GT Road side. Indicative asking range PKR 82–88 lakh (checked 3 Dec 2026).",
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
    priceFrom: 4500000,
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
      "A 5 Marla residential plot in Sector B5, DHA Gujranwala, on the GT Road side. Indicative asking range PKR 45–52 lakh (checked 3 Dec 2026).",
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
    priceFrom: 8000000,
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
      "A 10 Marla residential plot in Sector B5, DHA Gujranwala, on the GT Road side. Indicative asking range PKR 80–88 lakh (checked 3 Dec 2026).",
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
    priceFrom: 27500000,
    currency: "PKR",
    configuration: "1 Kanal Residential Plot",
    beds: "—",
    baths: 0,
    area: "1 Kanal",
    status: "For Sale",
    handover: "Possession live",
    paymentPlan: "Full payment",
    tagline: "Premium Executive Block living, possession live.",
    description:
      "A 1 Kanal residential plot in the Executive Block, DHA Gujranwala — the premium block on the GT Road side, adjacent to Cantt. Indicative asking range PKR 2.75–3.25 crore (checked 3 Dec 2026).",
    amenities: ["Possession live", "Premium block", "Wide boulevards", "Gated DHA community"],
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
    priceFrom: 48000000,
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
      "A 2 Kanal residential plot in the Executive Block, DHA Gujranwala — the premium block on the GT Road side, adjacent to Cantt. Indicative asking range PKR 4.8–6.1 crore (checked 3 Dec 2026).",
    amenities: ["Possession live", "Premium block", "Wide boulevards", "Gated DHA community"],
  },
  {
    slug: "dha-gujranwala-5-marla-file",
    name: "5 Marla Residential File — DHA Gujranwala",
    location: "DHA Gujranwala",
    city: "Gujranwala",
    country: "Pakistan",
    developer: "DHA Gujranwala",
    type: "Plot",
    purpose: "buy",
    priceFrom: 1650000,
    currency: "PKR",
    configuration: "5 Marla Residential File (unallocated)",
    beds: "—",
    baths: 0,
    area: "5 Marla",
    status: "For Sale",
    handover: "Ballot / allocation pending",
    paymentPlan: "Full payment",
    tagline: "The cheapest way into any DHA scheme in Punjab.",
    description:
      "A 5 Marla residential file in DHA Gujranwala (unallocated). Indicative range PKR 16.5–17 lakh (checked 3 Dec 2026). A file is not a located plot — verify allocation, dues and transfer status with DHA before paying token money.",
    amenities: ["Lowest entry point", "Full paid file", "Ballot eligible", "Transferable"],
  },
  {
    slug: "dha-gujranwala-10-marla-file",
    name: "10 Marla Residential File — DHA Gujranwala",
    location: "DHA Gujranwala",
    city: "Gujranwala",
    country: "Pakistan",
    developer: "DHA Gujranwala",
    type: "Plot",
    purpose: "buy",
    priceFrom: 2900000,
    currency: "PKR",
    configuration: "10 Marla Residential File (unallocated)",
    beds: "—",
    baths: 0,
    area: "10 Marla",
    status: "For Sale",
    handover: "Ballot / allocation pending",
    paymentPlan: "Full payment",
    tagline: "A 10 Marla file at the lowest entry price.",
    description:
      "A 10 Marla residential file in DHA Gujranwala (unallocated). Indicative range PKR 29–31 lakh (checked 3 Dec 2026). A file is not a located plot — verify allocation, dues and transfer status with DHA before paying token money.",
    amenities: ["Lowest entry point", "Full paid file", "Ballot eligible", "Transferable"],
  },
  {
    slug: "dha-gujranwala-1-kanal-file",
    name: "1 Kanal Residential File — DHA Gujranwala",
    location: "DHA Gujranwala",
    city: "Gujranwala",
    country: "Pakistan",
    developer: "DHA Gujranwala",
    type: "Plot",
    purpose: "buy",
    priceFrom: 5400000,
    currency: "PKR",
    configuration: "1 Kanal Residential File (unallocated)",
    beds: "—",
    baths: 0,
    area: "1 Kanal",
    status: "For Sale",
    handover: "Ballot / allocation pending",
    paymentPlan: "Full payment",
    tagline: "A full Kanal file at the lowest entry price.",
    description:
      "A 1 Kanal residential file in DHA Gujranwala (unallocated). Indicative range PKR 54–55 lakh (checked 3 Dec 2026). A file is not a located plot — verify allocation, dues and transfer status with DHA before paying token money.",
    amenities: ["Lowest entry point", "Full paid file", "Ballot eligible", "Transferable"],
  },
  {
    slug: "dha-gujranwala-4-marla-commercial-file",
    name: "4 Marla Commercial File — DHA Gujranwala",
    location: "DHA Gujranwala",
    city: "Gujranwala",
    country: "Pakistan",
    developer: "DHA Gujranwala",
    type: "Commercial",
    purpose: "buy",
    priceFrom: 8250000,
    currency: "PKR",
    configuration: "4 Marla Commercial File (unallocated)",
    beds: "—",
    baths: 0,
    area: "4 Marla",
    status: "For Sale",
    handover: "Ballot / allocation pending",
    paymentPlan: "Full payment",
    tagline: "Commercial file on the GT Road side — 8 Marla ~PKR 1.6–1.7 crore.",
    description:
      "A 4 Marla commercial file in DHA Gujranwala (unallocated). Indicative range PKR 82.5–85 lakh (checked 3 Dec 2026). A file is not a located plot — verify allocation, dues and transfer status with DHA before paying token money.",
    amenities: ["Lowest entry point", "Full paid file", "Ballot eligible", "Transferable"],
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
      "Talk to Khawaja Shoaib Lone and his team for honest advice on GT Road side plots and files — market rates, possession status, and which sector fits your budget.",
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
