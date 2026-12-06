/**
 * LISTINGS — Google Sheet source (free, no API key).
 *
 * The properties for sale on the site live in a SEPARATE Google Sheet —
 * "BAAB Real Estate — Listings", tab "Listings". When a realtor has a plot,
 * house or file to sell, they add one row to that tab and the site shows
 * it within the hour (fetch revalidate: 3600 + page revalidate). No code
 * change, no redeploy.
 *
 * The site reads the tab's published CSV. The URL comes from the env var
 * NEXT_PUBLIC_LISTINGS_CSV_URL when set, otherwise it falls back to the
 * "BAAB Real Estate — Listings" sheet's gviz CSV URL below.
 *
 * NOTE: the listings used to live as a tab in the DHA Sector Pricing
 * Ranges sheet (7 Dec 2026). They were moved to this separate sheet the
 * same day so the client edits his own inventory in one place.
 *
 * FALLBACK: if the env var is not set, the fetch fails, or the Sheet is
 * empty/badly formed, this returns the listings baked into the code
 * (src/data/projects.ts — the 10 dummy records from 7 Dec 2026) so the
 * pages never go blank.
 *
 * Sheet format (tab "Listings", first row = headers, exact names):
 *   slug | title | area | sector | type | size | beds | baths |
 *   price_from_pkr | price_to_pkr | status | tagline | description
 *   - slug: unique, lowercase, dashes — it becomes the listing's page URL
 *     (/projects/<slug>). Never change a slug once the listing is live.
 *   - area: exactly "DHA Gujranwala" or "GT Road Rahwali Cantt" — this is
 *     what the location filter on the site uses.
 *   - sector: e.g. "Sector C", "Sector A1", "Executive Block".
 *   - type: Plot | House | File | Commercial.
 *   - size: e.g. "5 Marla", "10 Marla", "1 Kanal", "4 Marla".
 *   - beds: "—" for plots/files, a number for houses. baths: 0 for plots.
 *   - price_from_pkr / price_to_pkr: numbers in PKR (no commas, no "lakh").
 *     price_from is the "Starting from" price on the card.
 *   - status: For Sale | For Rent | New Launch | Under Construction | Ready.
 *   - To remove a listing, delete its row (or set status to something else
 *     and it will still show — only delete removes it).
 */

import { allListings, type Project, type PropertyType } from "@/data/projects";

const LISTINGS_CSV_URL =
  process.env.NEXT_PUBLIC_LISTINGS_CSV_URL ??
  "https://docs.google.com/spreadsheets/d/1XWF8HG8mTu8gJU29ad6OOE8IS7vmCF9HiTwFlAQo5xA/gviz/tq?tqx=out:csv&sheet=Listings";

/** Minimal CSV parser: handles quoted fields and commas inside quotes. */
function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += c;
      }
    } else if (c === '"') {
      inQuotes = true;
    } else if (c === ",") {
      row.push(field);
      field = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field);
      field = "";
      if (row.some((v) => v.trim() !== "")) rows.push(row);
      row = [];
    } else {
      field += c;
    }
  }
  if (field !== "" || row.length > 0) {
    row.push(field);
    if (row.some((v) => v.trim() !== "")) rows.push(row);
  }
  return rows;
}

const num = (v: string | undefined): number | null => {
  if (v === undefined || v.trim() === "") return null;
  const n = Number(v.trim());
  return Number.isFinite(n) ? n : null;
};

const VALID_TYPES: PropertyType[] = ["Plot", "House", "File", "Commercial", "Apartment"];
const VALID_STATUS: Project["status"][] = ["New Launch", "Under Construction", "Ready", "For Sale", "For Rent"];

function toProject(r: Record<string, string>): Project | null {
  const slug = (r.slug ?? "").trim();
  const title = (r.title ?? "").trim();
  const area = (r.area ?? "").trim();
  const sector = (r.sector ?? "").trim();
  const type = (r.type ?? "").trim();
  const size = (r.size ?? "").trim();
  const priceFrom = num(r.price_from_pkr);
  const priceTo = num(r.price_to_pkr);
  if (!slug || !title || !area || !sector || !size || priceFrom === null) return null;
  if (area !== "DHA Gujranwala" && area !== "GT Road Rahwali Cantt") return null;
  const safeType: PropertyType = VALID_TYPES.includes(type as PropertyType) ? (type as PropertyType) : "Plot";
  const status: Project["status"] = VALID_STATUS.includes(r.status as Project["status"])
    ? (r.status as Project["status"])
    : "For Sale";
  const isHouse = safeType === "House";
  return {
    slug,
    name: title,
    location: `${sector}, DHA Gujranwala`,
    city: "Gujranwala",
    country: "Pakistan",
    developer: isHouse ? "BAAB Real Estate" : "DHA Gujranwala",
    type: safeType,
    purpose: "buy",
    priceFrom,
    ...(priceTo !== null ? { priceTo } : {}),
    currency: "PKR",
    configuration:
      safeType === "Plot"
        ? `${size} Residential Plot`
        : safeType === "Commercial"
          ? `${size} Commercial Plot`
          : `${size} ${safeType}`,
    beds: (r.beds ?? "—").trim() || "—",
    baths: num(r.baths) ?? 0,
    area: size,
    zone: area as Project["zone"],
    status,
    handover: isHouse ? "Ready" : "Ask the office",
    paymentPlan: "Full payment",
    tagline: (r.tagline ?? "").trim(),
    description: (r.description ?? "").trim(),
    amenities: isHouse
      ? ["Gated DHA community", "Wide roads", "Parks nearby", "Ready to move"]
      : ["Gated DHA community", "Wide roads", "Parks nearby", "Near Main GT Road"],
  };
}

function parseListings(csvText: string): Project[] | null {
  const rows = parseCsv(csvText);
  if (rows.length < 2) return null;
  const header = rows[0].map((h) => h.trim().toLowerCase());
  const need = [
    "slug",
    "title",
    "area",
    "sector",
    "type",
    "size",
    "beds",
    "baths",
    "price_from_pkr",
    "price_to_pkr",
    "status",
    "tagline",
    "description",
  ];
  const idx = need.map((h) => header.indexOf(h));
  if (idx.some((i) => i < 0)) return null;
  const out: Project[] = [];
  for (const row of rows.slice(1)) {
    const rec: Record<string, string> = {};
    need.forEach((h, i) => {
      rec[h] = row[idx[i]] ?? "";
    });
    const p = toProject(rec);
    if (p) out.push(p);
  }
  return out.length > 0 ? out : null;
}

/** Live listings from the Sheet, or the code fallback when the Sheet can't be read. */
export async function getListings(): Promise<Project[]> {
  if (LISTINGS_CSV_URL) {
    try {
      const res = await fetch(LISTINGS_CSV_URL, { next: { revalidate: 3600 } });
      if (res.ok) {
        const parsed = parseListings(await res.text());
        if (parsed) return parsed;
      }
    } catch {
      // Fall through to the code fallback below.
    }
  }
  return allListings;
}

/** One listing by slug, from the live list. */
export async function getListing(slug: string): Promise<Project | undefined> {
  const listings = await getListings();
  return listings.find((p) => p.slug === slug);
}
