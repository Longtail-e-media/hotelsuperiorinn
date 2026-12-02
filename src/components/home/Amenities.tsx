/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { getAmenities } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";

// The icon grid shared by the homepage ("Hotel Services") and the /facilities page.
export default async function Amenities({ heading = true, limit }: { heading?: boolean; limit?: number }) {
  const amenities = await getAmenities();
  if (amenities.length === 0) return null;

  return (
    <section className="py-20 lg:py-28">
      <div className="wrap">
        {heading && <SectionHeading sub="Hotel Services" title="Facilities" className="mb-12" />}
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {amenities.slice(0, limit).map((a) => (
            <li
              key={a.slug}
              className="reveal relative flex flex-col items-center gap-5 rounded-2xl border border-brass/25 bg-white px-6 py-9 text-center transition-[transform,border-color,box-shadow] duration-300 hover:border-brass hover:shadow-card hover:[transform:translateY(-6px)]"
            >
              <span className="grid size-[72px] place-items-center">{a.icon && <img src={a.icon} alt="" loading="lazy" className="max-h-full max-w-full" />}</span>
              <h3 className="font-body text-[17px] font-medium text-ink">
                {a.hasDetail ? (
                  <Link href={`/facilities/${a.slug}`} className="after:absolute after:inset-0 after:rounded-2xl focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-brass">
                    {a.title}
                  </Link>
                ) : (
                  a.title
                )}
              </h3>
              {a.hasDetail && (
                <span className="-mt-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-brass-text">
                  View details <i className="fa-regular fa-arrow-right" aria-hidden="true" />
                </span>
              )}
            </li>
          ))}
        </ul>
        {limit !== undefined && amenities.length > limit && (
          <div className="mt-12 text-center">
            <Link href="/facilities" className="hs-btn">
              View all facilities <i className="fa-regular fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
