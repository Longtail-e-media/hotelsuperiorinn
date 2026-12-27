import { getFaqs } from "@/lib/data";
import { Faq as FaqItem } from "@/types/content";
import JsonLd from "@/components/seo/JsonLd";
import SectionHeading from "@/components/ui/SectionHeading";

/**
 * Accordion with matching FAQPage markup. Google only accepts FAQ markup for questions visitors can see, so they
 * are shown, not just marked up. `items` = a page's own questions (CMS `faq_schema`); without it the site-wide
 * `faq` endpoint is used. Renders nothing when there are none.
 */
export default async function Faq({ items, title = "Frequently asked questions" }: { items?: FaqItem[]; title?: string }) {
  const faqs = items ?? (await getFaqs()).filter((f) => f.question && f.answer);
  if (faqs.length === 0) return null;

  return (
    <section id="faq" className="scroll-mt-24 bg-linen py-16 lg:py-24">
      <JsonLd
        schema={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
        }}
      />
      <div className="wrap max-w-3xl">
        <SectionHeading sub="Quick answers" title={title} className="mb-10" />
        <div className="divide-y divide-charcoal/10 overflow-hidden rounded-2xl bg-white shadow-card">
          {faqs.map((f) => (
            <details key={f.question} className="group px-6 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-semibold text-ink [&::-webkit-details-marker]:hidden">
                {f.question}
                <i className="fa-regular fa-plus text-sm text-brass transition-transform duration-300 group-open:rotate-45" aria-hidden="true" />
              </summary>
              <p className="mt-3 leading-7">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
