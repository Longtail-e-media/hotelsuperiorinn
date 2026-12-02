/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { Room } from "@/types/content";

// Homepage rooms card: tall photo with the details laid over a dark gradient; the whole card is the link.
export default function RoomCard({ room }: { room: Room }) {
  const href = `/rooms/${room.slug}`;
  return (
    <article className="group relative isolate aspect-[3/4] overflow-hidden rounded-[22px] bg-charcoal-deep shadow-card transition-shadow duration-500 hover:shadow-lift sm:aspect-[4/5] lg:aspect-[3/4]">
      {room.images[0] && (
        <img
          src={room.images[0]}
          alt=""
          loading="lazy"
          className="absolute inset-0 -z-10 size-full object-cover transition-transform duration-[1100ms] ease-soft group-hover:scale-[1.07]"
        />
      )}
      <span className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/25 to-transparent to-70%" aria-hidden="true" />

      {room.price > 0 && (
        <span className="absolute left-5 top-5 rounded-full bg-white/95 px-4 py-1.5 text-[13px] shadow-lg">
          From <strong className="font-heading text-xl font-semibold text-charcoal">${Math.round(room.price)}</strong> / night
        </span>
      )}

      <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-7">
        <p className="mb-3 flex flex-wrap gap-x-5 gap-y-1 text-[13px] text-white/85">
          {room.size && (
            <span>
              <i className="fa-thin fa-expand mr-1.5 text-brass" aria-hidden="true" />
              {room.size}
            </span>
          )}
          {room.beds > 0 && (
            <span>
              <i className="fa-thin fa-bed-front mr-1.5 text-brass" aria-hidden="true" />
              {room.beds} {room.beds === 1 ? "bed" : "beds"}
            </span>
          )}
          {room.capacity > 0 && (
            <span>
              <i className="fa-thin fa-user mr-1.5 text-brass" aria-hidden="true" />
              {room.capacity} guests
            </span>
          )}
        </p>
        <h3 className="font-heading text-[clamp(26px,2.4vw,34px)] font-medium uppercase leading-[1.1] tracking-[0.02em]">
          <Link href={href} className="after:absolute after:inset-0 focus-visible:after:rounded-[22px] focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-brass">
            {room.title}
          </Link>
        </h3>
        {/* summary and call-to-action slide up on hover (always visible on touch screens) */}
        <div className="grid transition-all duration-500 ease-soft [@media(hover:hover)]:grid-rows-[0fr] [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:grid-rows-[1fr] [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:none)]:grid-rows-[1fr]">
          <div className="overflow-hidden">
            {room.summary && <p className="mt-3 line-clamp-2 text-sm leading-6 text-white/80">{room.summary}</p>}
            <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-brass">
              View room <i className="fa-regular fa-arrow-right" aria-hidden="true" />
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
