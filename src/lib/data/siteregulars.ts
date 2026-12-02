// CMS endpoint: `siteregulars` - site settings: name, favicon, phones, email, WhatsApp, address, map.
import { cache } from "react";
import { fetchAPI } from "@/lib/api";
import { site, contact, address } from "@/config/site";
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

/** The CMS keeps one free-text address ("Kumari Marg, Jyatha-27, Thamel Kathmandu, NP"):
 *  peel off the trailing country code and the trailing city name, leave the rest as line1. */
function parseAddress(text: string): { line1: string; country: string } | null {
  let line1 = text.trim();
  if (!line1) return null;
  let country: string = address.country;
  const cc = /[,\s]\s*([A-Z]{2})$/.exec(line1);
  if (cc) {
    country = cc[1];
    line1 = line1.slice(0, cc.index).trim();
  }
  const suffix = ` ${address.city.toLowerCase()}`;
  if (line1.toLowerCase().endsWith(suffix)) line1 = line1.slice(0, -suffix.length).trim();
  return { line1: line1.replace(/,$/, ""), country };
}

/** Name, favicon, contact details and address. Cached per request, so the layout, metadata and
 *  page components can all call it. Any missing/invalid field falls back to src/config/site.ts. */
export const getSiteInfo = cache(async (): Promise<SiteInfo> => {
  const raw = (await fetchAPI<Raw>("siteregulars")) ?? {};

  const name = str(raw.sitename).trim() || site.name;
  const phones = [...new Set([...csv(raw.contact_info), ...csv(raw.landline_info)])];
  const email = str(raw.email_address).trim();
  const parsed = parseAddress(str(raw.fiscal_address));
  const map = str(raw.location_map).trim();

  return {
    name,
    shortName: name.replace(/^hotel\s+/i, "") || name,
    favicon: imageHref(raw.fav_icon),
    logo: imageHref(raw.logo_upload),
    contact: {
      phone: phones[0] ?? contact.phone,
      phones: phones.length > 0 ? phones : contact.phones,
      whatsapp: str(raw.whatsapp_a).replace(/\D/g, "") || contact.whatsapp,
      email: email.includes("@") ? email : contact.email,
    },
    address: {
      ...address,
      ...parsed,
      // Only a Google Maps embed may end up in an <iframe src>.
      mapEmbedUrl: map.startsWith("https://www.google.com/maps/embed") ? map : address.mapEmbedUrl,
    },
  };
});
