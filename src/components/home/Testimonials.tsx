/* eslint-disable @next/next/no-img-element */
import { Carousel } from "@/components/ui/Carousel";
import SectionHeading from "@/components/ui/SectionHeading";
import { Testimonial } from "@/types/content";

const AVATAR = "size-[52px] shrink-0 rounded-full bg-[#f1ead9] object-cover shadow-[0_0_0_3px_rgb(200_150_46/0.3)]";

function Avatar({ t }: { t: Testimonial }) {
  const img = t.image ? (
    <img src={t.image} alt={t.name} className={AVATAR} loading="lazy" />
  ) : (
    <span className={`${AVATAR} grid place-items-center font-heading text-[22px] font-semibold text-[#8a6a1f]`} aria-hidden="true">
      {t.name.charAt(0)}
    </span>
  );
  // The avatar links to the original review when the CMS has its URL.
  return t.link ? (
    <a href={t.link} target="_blank" rel="noopener noreferrer" aria-label={`${t.name}'s review${t.via ? ` on ${t.via}` : ""}`}>
      {img}
    </a>
  ) : (
    img
  );
}

// Guest reviews in the logo's colours: charcoal band, gold accents, white cards.
export default function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  if (testimonials.length === 0) return null;

  return (
    <section className="bg-[radial-gradient(900px_420px_at_85%_-10%,rgb(200_150_46/0.22),transparent_60%),linear-gradient(135deg,#2a2a2d,#3b3b3f)] py-20 lg:py-28">
      <div className="wrap">
        <SectionHeading sub="Testimonial" title="Words From Our Customers" tone="light" className="mb-12" />
        <Carousel items={{ 0: 1, 1000: 2 }} margin={28} dots>
          {testimonials.map((t, i) => (
            <figure
              key={i}
              className="relative flex h-full flex-col rounded-[18px] border-t-4 border-brass bg-white px-6 pb-6 pt-8 shadow-[0_30px_60px_-28px_rgb(0_0_0/0.7)] sm:px-[38px] sm:pb-[30px] sm:pt-10"
            >
              <span aria-hidden="true" className="pointer-events-none absolute right-7 top-1.5 font-heading text-[110px] leading-none text-brass/20">
                &ldquo;
              </span>
              <div className="mb-[18px] flex gap-[3px] text-[15px] text-brass" role="img" aria-label={`${t.rating} out of 5 stars`}>
                {Array.from({ length: Math.round(t.rating) }, (_, s) => (
                  <i key={s} className="fa-solid fa-star" aria-hidden="true" />
                ))}
              </div>
              <blockquote className="mb-6 flex-1 text-base leading-[1.8] text-charcoal">{t.content}</blockquote>
              <figcaption className="flex flex-wrap items-center gap-3.5 border-t border-[#eee] pt-5">
                <Avatar t={t} />
                <div className="flex flex-col leading-snug">
                  <strong className="text-base font-semibold text-charcoal-deep">{t.name}</strong>
                  {t.via && <span className="text-[13px] text-[#8b8b90]">via {t.via}</span>}
                </div>
                {t.link && (
                  <a
                    href={t.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-b border-current text-[13px] font-semibold text-brass-text transition-colors hover:text-charcoal-deep sm:ml-auto"
                  >
                    View on {t.via || "site"} <i className="fa-regular fa-arrow-up-right" aria-hidden="true" />
                  </a>
                )}
              </figcaption>
            </figure>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
