/* eslint-disable @next/next/no-img-element */
import { getNearbyAttractions } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";

// Plain grid of equal cards: photo on top, the whole text below (there is no detail page). The card links to the map.
export default async function NearbyAttractionsSection() {
  const places = await getNearbyAttractions();
  if (places.length === 0) return null;

  return (
    <section className="bg-linen py-16 lg:py-24">
      <div className="wrap">
        <SectionHeading sub="Explore Around" title="Nearby Attractions" className="mb-12" />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {places.map((p) => (
            <li key={p.title}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-card transition-shadow duration-500 hover:shadow-lift">
                <div className="aspect-[4/3] overflow-hidden bg-[#e9e5dc]">
                  {p.image && <img src={p.image} alt="" loading="lazy" className="size-full object-cover transition-transform duration-700 ease-soft group-hover:scale-105" />}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  {p.distance && <p className="mb-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-brass-text">{p.distance} away</p>}
                  <h3 className="font-heading text-[22px] font-semibold leading-tight text-ink">{p.title}</h3>
                  {p.description && <p className="mt-2 text-sm leading-[1.7]">{p.description}</p>}
                  {p.mapUrl && (
                    <a
                      href={p.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Get directions to ${p.title}`}
                      className="mt-auto pt-4 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal transition-colors after:absolute after:inset-0 hover:text-brass-text focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-brass"
                    >
                      Get directions <i className="fa-regular fa-arrow-right ml-1" aria-hidden="true" />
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
