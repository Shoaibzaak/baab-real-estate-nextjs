/**
 * FREE AI CHAT ASSISTANT — client-side knowledge base, no API, no key, no cost.
 *
 * This file is the whole "brain". It answers ONLY from the site's own static
 * data (src/data/projects.ts): GT Road side listings, DHA GT Road sectors,
 * services, office, founder and hours.
 * It never invents a price, a phone number or a listing that is not in the
 * data. When it does not know, it says so and points to WhatsApp.
 *
 * The site covers ONLY the GT Road side of DHA Gujranwala: Sectors A and B,
 * Commercial Zones 1 & 2, Executive Block, Rachna Villas.
 */

import { agency, allListings, dhaFacts, dhaPriceGuide, dhaSectors, formatLakh, formatPrice, gtRoadAreas, nearbyPlaces, services, team } from "@/data/projects";

const CHECKED_ON = dhaFacts.checkedOn;

export const QUICK_QUESTIONS = [
  "What is the price of a 5 Marla plot in Sector A?",
  "Which GT Road sectors do you cover?",
  "Where is your office and what are your hours?",
  "What is a DHA file?",
];

const DISCLAIMER = ` (Indicative prices, checked ${CHECKED_ON} — confirm the live rate with our office before paying anything.)`;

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

export function answerQuestion(raw: string): string {
  const q = raw.toLowerCase().trim();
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
    return `The cheapest entry points on the GT Road side (indicative, checked ${CHECKED_ON}):\n• DHA Gujranwala — 5 Marla file from PKR 16.5 lakh\n• Sector B1 — located 5 Marla plot from PKR 40 lakh\n• Sector B4 — located 5 Marla plot from PKR 42 lakh\n• Sector A1 — located 5 Marla plot from PKR 45 lakh\nA file is NOT a located plot — always verify allocation and dues before paying. Tell me your budget and I can suggest the best fit.`;
  }

  // GT Road sectors
  if (q.includes("sector")) {
    const hit = gtRoadAreas.find((a) => q.includes(a.name.toLowerCase()));
    if (hit) return `${hit.name} — ${hit.blurb}\nSizes: ${hit.sizes}.\nIndicative prices: ${hit.priceNote}.${DISCLAIMER}\n\nFull guide: /gt-road`;
    return `GT Road side sectors (checked ${CHECKED_ON}):\n` +
      dhaSectors.map((s) => `• ${s.sector} — ${s.status}, ${s.sizes}: ${s.priceNote}`).join("\n") +
      `${DISCLAIMER}\n\nFull guide: /gt-road`;
  }
  if (q.includes("gt road") || q.includes("gt-road")) {
    return `We cover ONLY the GT Road side of DHA Gujranwala:\n${gtRoadAreas.map((a) => `• ${a.name} — ${a.blurb}`).join("\n")}\n\nThree entrances, all from GT Road: Northern, Main (near Commercial Zone 2, onto the 200-ft Main Boulevard) and Southern (near Sector B). Full guide: /gt-road`;
  }

  // DHA price questions
  if (q.includes("dha")) {
    const size = q.includes("1 kanal") ? "1 Kanal" : q.includes("10 marla") ? "10 Marla" : q.includes("5 marla") ? "5 Marla" : q.includes("2 kanal") ? "2 Kanal" : q.includes("4 marla") ? "4 Marla" : "";
    if (size) {
      const rows = dhaPriceGuide.filter((r) => r.size === size);
      if (rows.length) {
        return `DHA Gujranwala GT Road side — ${size} (indicative, checked ${CHECKED_ON}):\n` +
          rows.map((r) => `• ${r.category}: ${formatLakh(r.lowLakh)} – ${formatLakh(r.highLakh)} — ${r.note}`).join("\n") +
          `${DISCLAIMER}\n\nFull sector table: /gt-road`;
      }
    }
    if (q.includes("file")) {
      return `DHA Gujranwala files (unallocated, indicative, checked ${CHECKED_ON}):\n• 5 Marla file: PKR 16.5–17 lakh\n• 10 Marla file: PKR 29–31 lakh\n• 1 Kanal file: PKR 54–55 lakh\n• 4 Marla commercial file: PKR 82.5–85 lakh\nA file is NOT a located plot. Verify allocation, dues and transfer status with DHA before paying token money.`;
    }
    return `DHA Gujranwala GT Road side is on Main GT Road (N-5) near Rahwali Cantt at Chenab Gate. We cover Sectors A and B, Commercial Zones 1 & 2, Executive Block and Rachna Villas. Possession is live in the Executive Block. 5 Marla files from PKR 16.5 lakh, located 5 Marla plots from PKR 40 lakh (Sector B1).${DISCLAIMER}\n\nFull price guide by sector: /gt-road — and our office is on Main GT Road, Rahwali Cantt.`;
  }

  // Generic price question for a named listing
  if (q.includes("price") || q.includes("cost") || q.includes("rate") || q.includes("how much")) {
    const hit = allListings.find((p) => q.includes(p.name.toLowerCase().split(",")[0].toLowerCase()));
    if (hit) return projectAnswer(hit.name);
    return `Prices depend on the sector and size. A few starting points (indicative, checked ${CHECKED_ON}):\n• 5 Marla file — PKR 16.5 lakh\n• Sector B1 5 Marla plot — PKR 40 lakh\n• Sector A1 5 Marla plot — PKR 45 lakh\n• Executive Block 1 Kanal plot — PKR 2.75 crore\nTell me the sector and size (for example "10 Marla in Sector B") and I will give you the exact range.`;
  }

  // Services
  if (q.includes("buy") || q.includes("sell") || q.includes("service") || q.includes("consult")) {
    return `We offer three services:\n${services.map((s) => `• ${s.title}: ${s.summary}`).join("\n")}\n\nMore detail: /services — or WhatsApp ${agency.phoneDisplay} with your requirement.`;
  }
  if (q.includes("plot") || q.includes("file") || q.includes("house") || q.includes("apartment")) {
    return `We have ${allListings.length} listings on the site right now — plots and files on the GT Road side of DHA Gujranwala only. Use the search on the home page, or tell me the sector and size (for example "5 Marla plot in Sector B") and I will find it for you.`;
  }

  // Fallback — honest, no invention
  return `I don't have an answer for that in our listings yet — I only answer from our own property data, so I won't guess. Please WhatsApp ${agency.phoneDisplay} with your question (include the sector, size and budget if it is about a property) and our team will reply. Or try one of these: "cheapest plot on GT Road", "5 Marla plot in Sector A", "where is your office".`;
}
