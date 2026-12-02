// CMS endpoint: `testimonial` - guest reviews.
import { fetchAPI } from "@/lib/api";
import { Testimonial } from "@/types/content";
import { Raw, str, num, stripHtml } from "./helpers";

export async function getTestimonials(): Promise<Testimonial[]> {
  const data = await fetchAPI<Raw[]>("testimonial");
  return (Array.isArray(data) ? data : []).map((raw) => ({
    name: str(raw.name),
    rating: num(raw.rating, 5),
    // The CMS wraps the review in typographic quotes (and sometimes a stray ";"); the card draws its own.
    content: stripHtml(str(raw.content)).replace(/^["“]\s*/, "").replace(/\s*["”];?$/, ""),
    via: str(raw.via) || undefined,
    image: str(raw.image),
    link: /^https?:\/\//i.test(str(raw.linksrc)) ? str(raw.linksrc) : "",
  }));
}
