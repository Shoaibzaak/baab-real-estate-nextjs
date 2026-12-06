/**
 * FREE AI CHAT ASSISTANT — client-side knowledge base, no API, no key, no cost.
 *
 * This file is the whole "brain". It answers ONLY from the site's own data:
 * GT Road side listings, DHA sectors and prices, services, office, founder
 * and hours. The price data comes from the DHA Prices Google Sheet
 * (src/lib/prices.ts) when the page passes it in — see `PriceData` below —
 * and falls back to the prices baked into src/data/projects.ts, which are
 * kept in sync with the Sheet. It never invents a price, a phone number or
 * a listing that is not in the data. When it does not know, it says so and
 * points to WhatsApp.
 *
 * The site covers ONLY the GT Road side of DHA Gujranwala: Sectors A and B,
 * Commercial Zones 1 & 2, Executive Block, Rachna Villas. The assistant can
 * still quote any DHA sector's rate (from the Sheet) for reference, and says
 * plainly when a sector is outside the GT Road side.
 */

import { agency, allListings, dhaAllSectors, dhaFacts, dhaSectors, formatPrice, gtRoadAreas, nearbyPlaces, services, team, type DhaSector } from "@/data/projects";

const CHECKED_ON = dhaFacts.checkedOn;

export const QUICK_QUESTIONS = [
  "What is the price of a 5 Marla plot in Sector A?",
  "Which GT Road sectors do you cover?",
  "Where is your office and what are your hours?",
  "What is a DHA file?",
];

function projectAnswer(name: string): string {
  const p = allListings.find((x) => x.name.toLowerCase().includes(name.toLowerCase()));
  if (!p) return "";
  return `${p.name} — ${p.location}, ${p.country}.\n${p.tagline}\nStarting from ${formatPrice(p)} (indicative, checked ${CHECKED_ON}).\n${p.configuration} · ${p.area} · ${p.status} · Handover: ${p.handover}.\n${p.description}\n\nSee it here: /projects/${p.slug}`;
}

function teamAnswer(): string {
  return `Our team:\n${team
    .map((m) => `• ${m.name} — ${m.role}${m.phoneDisplay ? ` — call / WhatsApp ${m.phoneDisplay}` : ""}`)
    .join("\n")}\n\nOffice: ${agency.address}\nOffice phone / WhatsApp: ${agency.phoneDisplay}\nInstagram: ${agency.instagram}\nHours: ${agency.hours}`;
}


/** Live DHA price data — passed in by the page (from the Google Sheet); falls back to the code data. */
export interface PriceData {
  /** GT Road side only — what BAAB deals in. */
  sectors: DhaSector[];
  /** Every sector in the Sheet — for reference answers. */
  allSectors: DhaSector[];
  /** Display date, e.g. "7 December 2026". */
  checkedOn: string;
}

const FALLBACK_DATA: PriceData = { sectors: dhaSectors, allSectors: dhaAllSectors, checkedOn: dhaFacts.checkedOn };

/** "5 marla" / "10 Marla" / "1 kanal" / "2 Kanal" / "4 Marla" / "8 Marla" → "5 Marla" etc. */
function parseSize(q: string): string | null {
  const m = q.match(/(\d+)\s*(marla|kanal)/);
  if (!m) return null;
  const unit = m[2] === "marla" ? "Marla" : "Kanal";
  return `${m[1]} ${unit}`;
}

/** Sector names the visitor might type — mapped to the Sheet's sector names. */
const SECTOR_ALIASES: [RegExp, string][] = [
  [/\bcz\s*-?\s*1\b/, "Commercial Zone 1"],
  [/\bcz\s*-?\s*2\b/, "Commercial Zone 2"],
  [/\bcz\s*-?\s*3\b/, "Commercial Zone 3"],
  [/commercial zone 1/, "Commercial Zone 1"],
  [/commercial zone 2/, "Commercial Zone 2"],
  [/commercial zone 3/, "Commercial Zone 3"],
  [/executive block/, "Executive Block"],
  [/rachna/, "Rachna Villas"],
  [/sector\s+([a-z])\b/, ""],
];
function parseSector(q: string): string | null {
  for (const [re, name] of SECTOR_ALIASES) {
    const m = q.match(re);
    if (!m) continue;
    if (name) return name;
    const letter = m[1].toUpperCase();
    return `Sector ${letter}`;
  }
  return null;
}

/** "5 Marla PKR 45–55 lakh" — the range for one size inside a sector's priceNote. */
function rangeForSector(sector: DhaSector, size: string): string | null {
  const part = sector.priceNote
    .split("·")
    .map((x) => x.trim())
    .find((x) => x.toLowerCase().startsWith(size.toLowerCase()));
  return part ?? null;
}

/** One size across a list of sectors: "• Sector A — 5 Marla PKR 45–55 lakh". */
function sizeAcrossSectors(sectors: DhaSector[], size: string): string[] {
  const lines: string[] = [];
  for (const s of sectors) {
    const r = rangeForSector(s, size);
    if (r) lines.push(`• ${s.sector} — ${r}`);
  }
  return lines;
}

/** Cheapest range for a size across sectors, as "Sector B — 5 Marla PKR 40–45 lakh". */
function cheapestForSize(sectors: DhaSector[], size: string): string | null {
  let best: { n: number; line: string } | null = null;
  for (const s of sectors) {
    const r = rangeForSector(s, size);
    if (!r) continue;
    const m = r.match(/PKR\s+([\d.]+)(?:\s*–\s*[\d.]+)?\s*(lakh|crore)/);
    if (!m) continue;
    const n = Number(m[1]) * (m[2] === "crore" ? 100 : 1);
    if (!best || n < best.n) best = { n, line: `${s.sector} — ${r}` };
  }
  return best?.line ?? null;
}

export function answerQuestion(raw: string, data?: PriceData): string {
  const q = raw.toLowerCase().trim();
  const { sectors, allSectors, checkedOn } = data ?? FALLBACK_DATA;
  const disclaimer = ` (Indicative prices, checked ${checkedOn} — confirm the live rate with our office before paying anything.)`;
  if (!q) return "Ask me about a GT Road side plot or file, a sector, our office, or our services — or tap one of the quick questions below.";

  // Greeting
  if (/^(hi|hello|salam|assalam|hey|aoa)\b/.test(q) || q === "hi" || q === "hello") {
    return "Hello! I'm the BAAB Real Estate assistant. I can help with GT Road side plots and files in DHA Gujranwala — Sectors A and B, Executive Block, Commercial Zones 1 & 2, Rachna Villas — and our services. What are you looking for — a plot, a file, or an investment?";
  }

  // Founder / team
  if (q.includes("shoaib") || q.includes("khawaja") || q.includes("founder") || q.includes("ceo") || q.includes("team") || q.includes("who runs") || q.includes("owner")) {
    return teamAnswer();
  }

  // Contact / office / hours / location
  if (q.includes("office") || q.includes("address") || q.includes("location") || q.includes("where are you") || q.includes("visit")) {
    return `Our office is at ${agency.address}.\nHours: ${agency.hours}\nPhone / WhatsApp: ${agency.phoneDisplay}. The fastest way to reach us is WhatsApp — tap the green WhatsApp button and tell us the sector, size and budget and we will reply with the live rate.\n\nFounder: Khawaja Shoaib Lone.`;
  }
  if (q.includes("hour") || q.includes("open") || q.includes("timing") || q.includes("when")) {
    return `We are open ${agency.hours}. Message us any time on WhatsApp at ${agency.phoneDisplay} and we will get back to you.`;
  }
  if (q.includes("contact") || q.includes("phone") || q.includes("number") || q.includes("whatsapp")) {
    return `Phone / WhatsApp: ${agency.phoneDisplay} — message us on WhatsApp with the sector, size and budget you are interested in.\nOffice: ${agency.address}\nHours: ${agency.hours}\nInstagram: ${agency.instagram}`;
  }
  if (q.includes("instagram") || q.includes("video") || q.includes("reel")) {
    return `Our Instagram channel is @dhagujranwala_baab_real_estate — ${agency.instagram}\nWatch our latest videos there, or see them on this site: /videos — the latest one breaks down the exact figures to buy in Gujranwala plus the upcoming Metro bus project.`;
  }

  // Vision
  if (q.includes("vision") || q.includes("about") || q.includes("why baab") || q.includes("trust")) {
    return `Our vision:\n"${agency.vision}"\n\n— BAAB Real Estate, ${agency.tagline}. More: /about`;
  }

  // Nearby places
  if (q.includes("near") || q.includes("nearby") || q.includes("around") || q.includes("rahwali") || q.includes("cantt") || q.includes("breakout") || q.includes("chenab")) {
    return `Popular places around GT Road, Rahwali Cantt:\n${nearbyPlaces.map((p) => `• ${p.name} — ${p.note}`).join("\n")}\n\nOur office is on Main GT Road, Rahwali Cantt, near Breakout.`;
  }

  // Cheapest / best
  if (q.includes("cheapest") || q.includes("lowest price") || q.includes("low budget") || q.includes("affordable")) {
    return `The cheapest entry points on the GT Road side (indicative, checked ${checkedOn}):\n• Sector B — located 5 Marla plot from PKR 40 lakh\n• Sector A — located 5 Marla plot from PKR 45 lakh\n• Executive Block — 1 Kanal plot from PKR 2.5 crore\nA file is NOT a located plot — always verify allocation and dues before paying. Tell me your budget and I can suggest the best fit.`;
  }

  // Any price by sector + size, straight from the DHA rate sheet
  const wantSize = parseSize(q);
  const wantSector = parseSector(q);
  if ((wantSize || wantSector) && (q.includes("price") || q.includes("cost") || q.includes("rate") || q.includes("how much") || q.includes("marla") || q.includes("kanal") || q.includes("sector") || q.includes("plot") || q.includes("commercial zone") || q.includes("executive block") || q.includes("rachna"))) {
    if (wantSector && wantSize) {
      // A sector name can match more than one row (e.g. "Commercial Zone 2"
      // has a North and a South row) — answer with every match.
      const rows = allSectors.filter((x) => x.sector === wantSector || x.sector.startsWith(`${wantSector} `));
      if (rows.length > 0) {
        const lines = rows
          .map((row) => {
            const range = rangeForSector(row, wantSize);
            return range ? `• ${row.sector} — ${range}` : null;
          })
          .filter((x): x is string => x !== null);
        if (lines.length > 0) {
          const isGtRoad = (name: string) => sectors.some((x) => name === x.sector || name.startsWith(`${x.sector} `));
          const allGtRoad = rows.every((row) => isGtRoad(row.sector));
          return `${wantSize} in ${wantSector} (indicative, checked ${checkedOn}):\n${lines.join("\n")}${disclaimer}\n\n${allGtRoad ? "That is on the GT Road side, which we deal in." : "Those sectors are for reference — BAAB deals in the GT Road side only (Sectors A & B, Commercial Zones 1 & 2, Executive Block)."} Full guide: /gt-road — or WhatsApp ${agency.phoneDisplay} for the live rate.`;
        }
        return `We don't have a ${wantSize} rate listed for ${wantSector} in our rate sheet right now. WhatsApp ${agency.phoneDisplay} with the sector and size and the office will check the live rate for you.`;
      }
      return `I don't recognise that sector — we cover Sectors A and B, Commercial Zones 1 & 2, Executive Block and Rachna Villas on the GT Road side. Tell me the sector and size (for example "10 Marla in Sector B") and I will give you the exact range.`;
    }
    if (wantSize && !wantSector) {
      const lines = sizeAcrossSectors(sectors, wantSize);
      if (lines.length > 0) {
        return `${wantSize} plots on the GT Road side (indicative, checked ${checkedOn}):\n${lines.join("\n")}${disclaimer}\n\nFull guide: /gt-road — or WhatsApp ${agency.phoneDisplay} for the live rate on a specific plot.`;
      }
      const ref = sizeAcrossSectors(allSectors, wantSize);
      if (ref.length > 0) {
        return `${wantSize} plots are not on the GT Road side in our rate sheet — the closest matches are:\n${ref.join("\n")}${disclaimer}\n\nWe deal in Sectors A & B, Commercial Zones 1 & 2 and the Executive Block. WhatsApp ${agency.phoneDisplay} and the office will check it for you.`;
      }
      return `We don't have a ${wantSize} rate in our rate sheet right now. WhatsApp ${agency.phoneDisplay} with the size and budget and the office will check the live rate for you.`;
    }
    if (wantSector && !wantSize) {
      const row = allSectors.find((x) => x.sector === wantSector) ??
        allSectors.find((x) => x.sector.startsWith(wantSector));
      if (row) {
        const gtRoad = sectors.some((x) => row.sector === x.sector || row.sector.startsWith(`${x.sector} `));
        return `${row.sector} — ${row.sizes}: ${row.priceNote} (indicative, checked ${checkedOn}).${disclaimer}\n\n${gtRoad ? "That is on the GT Road side, which we deal in." : "That sector is for reference — BAAB deals in the GT Road side only."} Full guide: /gt-road.`;
      }
    }
  }

  // GT Road sectors
  if (q.includes("sector")) {
    const hit = gtRoadAreas.find((a) => q.includes(a.name.toLowerCase()));
    if (hit) return `${hit.name} — ${hit.blurb}\nSizes: ${hit.sizes}.\nIndicative prices: ${hit.priceNote}.${disclaimer}\n\nFull guide: /gt-road`;
    return `GT Road side sectors (checked ${checkedOn}):\n` +
      dhaSectors.map((s) => `• ${s.sector} — ${s.sizes}: ${s.priceNote}`).join("\n") +
      `${disclaimer}\n\nFull guide: /gt-road`;
  }
  if (q.includes("gt road") || q.includes("gt-road")) {
    return `We cover ONLY the GT Road side of DHA Gujranwala:\n${gtRoadAreas.map((a) => `• ${a.name} — ${a.blurb}`).join("\n")}\n\nThree entrances, all from GT Road: Northern, Main (near Commercial Zone 2, onto the 200-ft Main Boulevard) and Southern (near Sector B). Full guide: /gt-road`;
  }

  // DHA price questions
  if (q.includes("dha")) {
    const size = parseSize(q);
    if (size) {
      const lines = sizeAcrossSectors(sectors, size);
      if (lines.length > 0) {
        return `DHA Gujranwala GT Road side — ${size} (indicative, checked ${checkedOn}):\n` +
          lines.join("\n") +
          `${disclaimer}\n\nFull sector table: /gt-road`;
      }
    }
    return `DHA Gujranwala GT Road side is on Main GT Road (N-5) near Rahwali Cantt at Chenab Gate. We cover Sectors A and B, Commercial Zones 1 & 2, Executive Block and Rachna Villas. Located 5 Marla plots from PKR 40 lakh (Sector B).${disclaimer}\n\nFull price guide by sector: /gt-road — and our office is on Main GT Road, Rahwali Cantt.`;
  }

  // Generic price question for a named listing
  if (q.includes("price") || q.includes("cost") || q.includes("rate") || q.includes("how much")) {
    const hit = allListings.find((p) => q.includes(p.name.toLowerCase().split(",")[0].toLowerCase()));
    if (hit) return projectAnswer(hit.name);
    const starts = [
      cheapestForSize(sectors, "5 Marla"),
      cheapestForSize(sectors, "10 Marla"),
      cheapestForSize(sectors, "1 Kanal"),
    ].filter((x): x is string => x !== null);
    return `Prices depend on the sector and size. A few starting points (indicative, checked ${checkedOn}):\n${starts.map((x) => `• ${x}`).join("\n")}\nTell me the sector and size (for example "10 Marla in Sector B") and I will give you the exact range.`;
  }

  // Services
  if (q.includes("buy") || q.includes("sell") || q.includes("service") || q.includes("consult")) {
    return `We offer three services:\n${services.map((s) => `• ${s.title}: ${s.summary}`).join("\n")}\n\nMore detail: /services — or WhatsApp ${agency.phoneDisplay} with your requirement.`;
  }
  if (q.includes("plot") || q.includes("file") || q.includes("house") || q.includes("apartment")) {
    return `We have ${allListings.length} listings on the site right now — plots on the GT Road side of DHA Gujranwala only. Use the search on the home page, or tell me the sector and size (for example "5 Marla plot in Sector B") and I will find it for you.`;
  }

  // Fallback — honest, no invention
  return `I don't have an answer for that in our data yet — I only answer from our own DHA rate sheet and listings, so I won't guess. You can ask me any sector and size price (for example "5 Marla in Sector A" or "1 Kanal in Executive Block"). Please WhatsApp ${agency.phoneDisplay} with your question (include the sector, size and budget if it is about a property) and our team will reply. Or try one of these: "cheapest plot on GT Road", "5 Marla plot in Sector A", "where is your office".`;
}
