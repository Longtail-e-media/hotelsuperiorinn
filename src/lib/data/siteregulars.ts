// CMS endpoint: `siteregulars` - site settings: name, favicon, logo, phones, email, WhatsApp, address, map, booking.
// Everything comes from the CMS; a missing field is simply empty (there is no static copy).
import { cache } from "react";
import { fetchAPI } from "@/lib/api";
import { SiteInfo } from "@/types/content";
import { Raw, str } from "./helpers";

/** An image URL from the CMS, or "" if it is not an http(s) URL. */
const imageHref = (v: unknown) => {
  const s = str(v).trim();
  return /^https?:\/\//.test(s) ? s : "";
};

const csv = (v: unknown) =>
  str(v)
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

/** The CMS keeps one free-text address ("Kumari Marg, Jyatha-27, Thamel Kathmandu, Nepal"):
 *  the last comma-separated part is the country, the rest is line1. */
function parseAddress(text: string): { line1: string; country: string } {
  const parts = text.split(",").map((p) => p.trim()).filter(Boolean);
  if (parts.length > 1) return { line1: parts.slice(0, -1).join(", "), country: parts[parts.length - 1] };
  return { line1: parts[0] ?? "", country: "" };
}

/** Name, favicon, contact details, address and booking. Cached per request, so the layout, metadata and
 *  page components can all call it. */
export const getSiteInfo = cache(async (): Promise<SiteInfo> => {
  const raw = (await fetchAPI<Raw>("siteregulars")) ?? {};

  const name = str(raw.sitename).trim() || str(raw.sitetitle).trim();
  const phones = [...new Set([...csv(raw.contact_info), ...csv(raw.landline_info)])];
  const email = str(raw.email_address).trim();
  const map = str(raw.location_map).trim();

  return {
    name,
    shortName: name.replace(/^hotel\s+/i, "") || name,
    description: str(raw.brief).trim(),
    favicon: imageHref(raw.fav_icon),
    logo: imageHref(raw.logo_upload),
    defaultImage: imageHref(raw.default),
    contact: {
      phone: phones[0] ?? "",
      phones,
      whatsapp: str(raw.whatsapp_a).replace(/\D/g, ""),
      email: email.includes("@") ? email : "",
    },
    address: {
      ...parseAddress(str(raw.fiscal_address)),
      // Only a Google Maps embed may end up in an <iframe src>.
      mapEmbedUrl: map.startsWith("https://www.google.com/maps/embed") ? map : "",
    },
    booking: str(raw.booking_code).trim(),
  };
});
