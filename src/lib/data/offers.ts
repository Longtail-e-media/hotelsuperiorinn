// CMS endpoint: `offers` - special offers / packages.
import { fetchAPI } from "@/lib/api";
import { Offer } from "@/types/content";
import { Raw, str, num, imageUrl, imageList, excerpt } from "./helpers";

function mapOffer(raw: Raw): Offer {
  const description = str(raw.description) || str(raw.content);
  return {
    slug: str(raw.slug),
    title: str(raw.title),
    image: imageUrl(raw.image) || imageList(raw)[0] || "",
    price: num(raw.price ?? raw.fixed_rate),
    summary: excerpt(description),
    description,
    startDate: str(raw.start_date ?? raw.startDate),
    endDate: str(raw.end_date ?? raw.endDate),
    featured: Boolean(raw.featured),
  };
}

export async function getOffers(): Promise<Offer[]> {
  const data = await fetchAPI<Raw[] | Raw>("offers");
  const items: Raw[] = Array.isArray(data) ? data : data ? (Object.values(data) as Raw[]) : [];
  // No CMS entries for this property yet — no offers is the honest state,
  // not something to paper over with placeholder ones.
  return items.map(mapOffer);
}

export async function findOfferBySlug(slug: string): Promise<Offer | undefined> {
  const offers = await getOffers();
  return offers.find((offer) => offer.slug === slug);
}
