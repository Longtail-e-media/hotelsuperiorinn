// CMS endpoint: `faq` - frequently asked questions.
import { fetchAPI } from "@/lib/api";
import { Faq } from "@/types/content";
import { Raw, str, stripHtml } from "./helpers";

export async function getFaqs(): Promise<Faq[]> {
  const data = await fetchAPI<Raw[]>("faq");
  const items = Array.isArray(data) ? data : [];
  // No CMS entries for this property yet — same reasoning as getOffers.
  return items.map((raw) => ({
    question: str(raw.question),
    answer: stripHtml(str(raw.answer)),
  }));
}
