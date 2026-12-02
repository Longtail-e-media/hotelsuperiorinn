/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { Offer } from "@/types/content";
import { shortDate, shortDateYear } from "@/lib/format";
import SectionHeading from "@/components/ui/SectionHeading";

export function OfferDates({ offer }: { offer: Offer }) {
  if (!offer.startDate || !offer.endDate) return null;
  return (
    <span className="text-[13px]">
      <i className="fa-light fa-calendar-days mr-1.5 text-brass" aria-hidden="true" /> {shortDate(offer.startDate)} – {shortDateYear(offer.endDate)}
    </span>
  );
}

// One package card: photo with optional ribbon/price, text, dates and a link to the offer's own page.
export function OfferCard({ offer, hot = false, cta = "Enquire", summary = true }: { offer: Offer; hot?: boolean; cta?: string; summary?: boolean }) {
  return (
    <article className="reveal group flex h-full flex-col overflow-hidden rounded-[18px] bg-white shadow-card transition-[transform,box-shadow] duration-500 hover:shadow-lift hover:[transform:translateY(-6px)]">
      <div className="relative aspect-[16/10] overflow-hidden bg-parchment">
        {offer.image && <img src={offer.image} alt={offer.title} loading="lazy" className="size-full object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.07]" />}
        {hot && <span className="absolute left-0 top-5 rounded-r-full bg-brass px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-white">Hot Deal</span>}
        {offer.price > 0 && (
          <span className="absolute bottom-4 right-4 rounded-full bg-white px-4 py-1.5 text-[13px] shadow-lg">
            <strong className="font-heading text-xl text-ink">${Math.round(offer.price)}</strong> / person
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-7">
        <h3 className="mb-3 font-heading text-2xl font-semibold leading-tight text-ink">{offer.title}</h3>
        {summary && offer.summary && <p className="mb-5 leading-[1.75]">{offer.summary}</p>}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-brass/45 pt-4">
          <OfferDates offer={offer} />
          <Link href={`/offers/${offer.slug}`} className="text-xs font-semibold uppercase tracking-[0.14em] text-brass-text">
            {cta} <i className="fa-regular fa-arrow-right ml-1.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

// Offers index. "Enquire" opens the offer's own page.
export default function OffersList({ offers }: { offers: Offer[] }) {
  return (
    <section className="py-20 lg:py-28">
      <div className="wrap">
        <SectionHeading sub="Limited Time" title="Our Special Packages" className="mb-14" />
        {offers.length === 0 && <p className="text-center">No offers are available right now.</p>}
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {offers.map((offer, i) => (
            <OfferCard key={offer.slug} offer={offer} hot={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
