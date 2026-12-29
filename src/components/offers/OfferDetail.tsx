/* eslint-disable @next/next/no-img-element */
import { Offer } from "@/types/content";
import { OfferCard, OfferDates } from "./OffersList";
import BannerHeader from "@/components/ui/BannerHeader";
import SectionHeading from "@/components/ui/SectionHeading";
import OfferEnquiryForm from "@/components/offers/OfferEnquiryForm";
import { getSiteInfo } from "@/lib/data";
import { business } from "@/config/site";

// Offer page: description on the left, a sticky enquiry card on the right, other offers below.
export default async function OfferDetail({ offer, otherOffers }: { offer: Offer; otherOffers: Offer[] }) {
  const { contact } = await getSiteInfo();
  return (
    <>
      <BannerHeader title={offer.title} image={offer.image} />
      <section className="py-16 lg:py-24">
        <div className="wrap">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              {offer.image && <img src={offer.image} alt={offer.title} className="mb-8 w-full rounded-2xl object-cover shadow-card" />}
              <div className="cms" dangerouslySetInnerHTML={{ __html: offer.description }} />
            </div>
            <aside className="lg:col-span-4">
              <div className="flex flex-col gap-3 rounded-[20px] border-t-4 border-brass bg-white p-7 shadow-card lg:sticky lg:top-28">
                <h2 className="font-heading text-2xl font-semibold text-ink">{offer.title}</h2>
                {offer.price > 0 && (
                  <p className="font-heading text-[40px] font-semibold leading-none text-ink">
                    ${Math.round(offer.price)} <span className="font-body text-sm font-normal text-mute">/ person</span>
                  </p>
                )}
                <p>
                  <OfferDates offer={offer} />
                </p>
                <OfferEnquiryForm title={offer.title.replace(/<[^>]+>/g, "")} rate={offer.price} currency={business.currency} />
                <a
                  href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(`I'd like to enquire about: ${offer.title}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hs-btn hs-btn-ghost w-full"
                >
                  <i className="fa-brands fa-whatsapp" aria-hidden="true" /> Or chat on WhatsApp
                </a>
              </div>
            </aside>
          </div>

          {otherOffers.length > 0 && (
            <div className="mt-20">
              <SectionHeading sub="More Deals" title="Other Offers" className="mb-12" />
              <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
                {otherOffers.map((o) => (
                  <OfferCard key={o.slug} offer={o} cta="View" summary={false} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
