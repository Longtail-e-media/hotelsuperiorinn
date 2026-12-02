/* eslint-disable @next/next/no-img-element */
import { getNearbyAttractions } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";

export default async function NearbyAttractionsSection() {
  const places = await getNearbyAttractions();
  if (places.length === 0) return null;

  return (
    <section className="bg-linen py-20 lg:py-28">
      <div className="wrap">
        <SectionHeading sub="Explore Around" title="Nearby Attractions" className="mb-14" />
        <ul className="flex flex-wrap justify-center gap-6">
          {places.map((p) => (
            <li key={p.title} className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] xl:w-[calc(25%-18px)]">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-[18px] bg-white shadow-card transition-shadow duration-500 hover:shadow-lift">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#e9e5dc]">
                  {p.image && (
                    <img src={p.image} alt="" loading="lazy" className="size-full object-cover transition-transform duration-[800ms] ease-soft group-hover:scale-[1.07]" />
                  )}
                  <span className="absolute inset-0 bg-gradient-to-b from-[#101013]/35 to-transparent to-40%" aria-hidden="true" />
                  {p.distance && (
                    <span className="absolute left-3.5 top-3.5 rounded-full bg-ink/80 px-3.5 py-[7px] text-xs font-semibold tracking-wide text-white backdrop-blur-md">
                      <i className="fa-light fa-route mr-1 text-brass" aria-hidden="true" /> {p.distance} away
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col px-[26px] pb-[26px] pt-6">
                  <h3 className="mb-2.5 font-heading text-2xl font-semibold leading-tight text-ink">{p.title}</h3>
                  {p.description && <p className="mb-5 line-clamp-3 text-[15px] leading-[1.7]">{p.description}</p>}
                  {p.mapUrl && (
                    <a
                      href={p.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Get directions to ${p.title}`}
                      className="mt-auto text-xs font-semibold uppercase tracking-[0.14em] text-brass-text after:absolute after:inset-0 focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-brass"
                    >
                      Get directions <i className="fa-regular fa-arrow-right ml-1.5 transition-[margin] duration-300 group-hover:ml-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
