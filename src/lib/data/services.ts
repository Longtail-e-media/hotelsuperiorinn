// CMS endpoint: `services` - two groups:
//   group type 1 -> the /facilities list + homepage icon grid  (getFacilities, getAmenities)
//   group type 2 -> homepage "why stay here" tabs              (getHighlights)
// A facility's description is kept to ONE sentence in the CMS; the list shows it as it is.
import { fetchAPI } from "@/lib/api";
import { Facility, Amenity, LocationHighlight } from "@/types/content";
import { Raw, str, imageList, excerpt, paragraphs, stripHtml, groupItems } from "./helpers";

const serviceItems = async (type?: number) => groupItems(await fetchAPI<Raw[]>("services"), type);

// ── Facilities ────────────────────────────────────────────────────────────

function mapFacility(raw: Raw): Facility {
  const description = str(raw.content_0) || str(raw.content_1);
  return {
    slug: str(raw.slug),
    title: str(raw.title),
    images: imageList(raw),
    tagline: str(raw.sub_title),
    summary: excerpt(description),
    description,
  };
}

/** Type-1 services that have a detail page (a CMS description). The ones without text are only icons in the grid. */
export async function getFacilities(): Promise<Facility[]> {
  return (await serviceItems(1)).map(mapFacility).filter((facility) => facility.description);
}

/** One service by slug, only if it has a description (no text = no detail page). Looks in BOTH groups: the type-2 highlights are not in the list, but the
 *  homepage tabs' `ctaHref` still points at /facilities/<slug> for them. */
export async function findFacilityBySlug(slug: string): Promise<Facility | undefined> {
  return (await serviceItems()).map(mapFacility).find((facility) => facility.slug === slug && facility.description);
}

// ── Homepage: icon amenities (type 1) and highlights (type 2) ─────────────

export async function getAmenities(): Promise<Amenity[]> {
  return (await serviceItems(1)).map((raw) => ({
    slug: str(raw.slug),
    title: str(raw.title),
    icon: imageList(raw)[0] ?? "",
    hasDetail: Boolean(str(raw.content_0) || str(raw.content_1)),
  }));
}

/** The four "why stay here" blocks, all from the CMS (the eyebrow line is a fixed label: no CMS field). */
export async function getHighlights(): Promise<LocationHighlight[]> {
  return (await serviceItems(2)).map((raw) => {
    const html = str(raw.content_0);
    const slug = str(raw.slug);
    return {
      slug,
      eyebrow: "So Many Ways to Unwind",
      subtitle: str(raw.sub_title),
      title: str(raw.title),
      description: paragraphs(html)[0] ?? "",
      checklist: [...html.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)].map((m) => stripHtml(m[1])).filter(Boolean),
      ctaLabel: "View details",
      ctaHref: `/facilities/${slug}`,
      image: imageList(raw)[0] ?? "",
    };
  });
}
