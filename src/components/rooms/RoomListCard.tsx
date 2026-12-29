/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { Room } from "@/types/content";

// Room card (list page and "Other Rooms"): photo with the name over a dark gradient, quick facts, short summary, view + book actions.
export default function RoomListCard({ room, booking, base = "/rooms" }: { room: Room; booking: string; base?: string }) {
  const href = `${base}/${room.slug}`;
  const fact = "inline-flex items-center gap-1.5";
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[20px] bg-white shadow-card transition-[transform,box-shadow] duration-500 hover:shadow-lift hover:[transform:translateY(-6px)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-charcoal-deep">
        {room.images[0] && (
          <img src={room.images[0]} alt="" loading="lazy" className="size-full object-cover transition-transform duration-[900ms] ease-soft group-hover:scale-[1.07]" />
        )}
        <span className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent to-65%" aria-hidden="true" />
        {room.price > 0 && (
          <span className="absolute right-4 top-4 rounded-full bg-white/95 px-3.5 py-1 text-xs shadow-lg">
            From <strong className="font-heading text-lg font-semibold text-charcoal">${Math.round(room.price)}</strong>
          </span>
        )}
        <h3 className="absolute inset-x-5 bottom-4 font-heading text-[26px] font-medium uppercase leading-[1.1] tracking-[0.02em] text-white">
          <Link href={href} className="after:absolute after:inset-0">
            {room.title}
          </Link>
        </h3>
      </div>
      <div className="flex flex-1 flex-col gap-3.5 p-5">
        {(room.guests || room.bed || room.size) && (
          <p className="flex flex-wrap gap-x-5 gap-y-1 text-[13px] font-medium text-charcoal">
            {room.guests && (
              <span className={fact}>
                <i className="fa-thin fa-user text-base text-brass" aria-hidden="true" /> {room.guests}
              </span>
            )}
            {room.bed && (
              <span className={fact}>
                <i className="fa-thin fa-bed-front text-base text-brass" aria-hidden="true" /> {room.bed}
              </span>
            )}
            {room.size && (
              <span className={fact}>
                <i className="fa-thin fa-expand text-base text-brass" aria-hidden="true" /> {room.size}
              </span>
            )}
          </p>
        )}
        {room.summary && <p className="line-clamp-2 text-sm leading-[1.7]">{room.summary}</p>}
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-sand-soft pt-4">
          <Link href={href} className="text-xs font-semibold uppercase tracking-[0.14em] text-charcoal transition-colors hover:text-brass-text">
            View room <i className="fa-regular fa-arrow-right ml-1" aria-hidden="true" />
          </Link>
          <a
            href={booking || "/#booking"}
            target={booking ? "_blank" : undefined}
            rel={booking ? "noopener noreferrer" : undefined}
            className="relative z-10 rounded-full bg-brass px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-charcoal"
          >
            Book Now
          </a>
        </div>
      </div>
    </article>
  );
}
