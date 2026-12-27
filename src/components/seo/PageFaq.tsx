import { getSchemaEntries } from "@/lib/metadata";
import Faq from "@/components/ui/Faq";
import { faqList } from "@/lib/data/helpers";

const slugOf = (s?: string) => s?.trim().replace(/^\/+/, "");

/** The FAQs a page has in the CMS `schema` endpoint (`faq_schema`, matched on the page's slug). Renders nothing when none. */
export default async function PageFaq({ slug }: { slug: string }) {
  const entry = (await getSchemaEntries()).find((e) => slugOf(e.slug) === slug);
  const items = faqList(entry?.faq_schema);
  return items.length > 0 ? <Faq items={items} /> : null;
}
