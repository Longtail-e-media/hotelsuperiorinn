/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { Room } from "@/types/content";
import SectionHeading from "@/components/ui/SectionHeading";

const metaIcon = "fa-thin mr-2 text-base text-brass";
const tag = "rounded-full border border-sand-soft bg-parchment px-[13px] py-[5px] text-xs font-medium text-[#7a5a1f]";

// One rich card per room type; also used for "Other Rooms" on the room page.
export function RoomListCard({ room, whatsapp }: { room: Room; whatsapp: string }) {
  const href = `/rooms/${room.slug}`;
  const ask = encodeURIComponent(`Hello, I'd like to know more about the ${room.title}.`);
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[20px] bg-white shadow-card transition-[transform,box-shadow] duration-500 hover:shadow-lift hover:[transform:translateY(-6px)]">
      <Link href={href} aria-label={room.title} className="relative block aspect-[16/10] overflow-hidden bg-parchment">
        {room.images[0] && (
          <img src={room.images[0]} alt={room.title} loading="lazy" className="size-full object-cover transition-transform duration-[900ms] ease-soft group-hover:scale-[1.06]" />
        )}
        {room.price > 0 && (
          <span className="absolute bottom-[18px] left-[18px] rounded-full bg-white/95 px-[18px] py-2 text-[13px] shadow-[0_10px_24px_-10px_rgb(0_0_0/0.5)]">
            From <strong className="font-heading text-[22px] font-semibold text-charcoal">${Math.round(room.price)}</strong> / night
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col gap-4 px-5 pb-6 pt-6 sm:px-[30px] sm:pb-[30px] sm:pt-7">
        <h3 className="font-heading text-[30px] font-medium uppercase leading-[1.15] tracking-[0.02em] text-[#222]">
          <Link href={href} className="transition-colors hover:text-brass-text">
            {room.title}
          </Link>
        </h3>
        <ul className="flex flex-wrap gap-x-[22px] gap-y-2 text-sm font-medium">
          {room.size && (
            <li>
              <i className={`${metaIcon} fa-expand`} aria-hidden="true" />
              {room.size}
            </li>
          )}
          {room.capacity > 0 && (
            <li>
              <i className={`${metaIcon} fa-user`} aria-hidden="true" />
              {room.capacity} guests
            </li>
          )}
          {room.beds > 0 && (
            <li>
              <i className={`${metaIcon} fa-bed-front`} aria-hidden="true" />
              {room.beds} {room.beds === 1 ? "bed" : "beds"}
            </li>
          )}
        </ul>
        {room.summary && <p className="leading-[1.75]">{room.summary}</p>}
        {room.amenities.length > 0 && (
          <ul className="flex flex-wrap gap-2" aria-label="Amenities">
            {room.amenities.slice(0, 4).map((a) => (
              <li key={a} className={tag}>
                {a}
              </li>
            ))}
            {room.amenities.length > 4 && <li className={tag}>+{room.amenities.length - 4} more</li>}
          </ul>
        )}
        <div className="mt-auto flex flex-wrap gap-3 pt-1.5">
          <Link href={href} className="hs-btn">
            View Room <i className="fa-regular fa-arrow-right" aria-hidden="true" />
          </Link>
          <a href={`https://wa.me/${whatsapp}?text=${ask}`} target="_blank" rel="noopener noreferrer" className="hs-btn hs-btn-ghost">
            <i className="fa-brands fa-whatsapp" aria-hidden="true" /> Enquire
          </a>
        </div>
      </div>
    </article>
  );
}

// The /rooms listing: intro, one card per room type, and a "need help choosing" strip.
export default function RoomsList({ rooms, whatsapp, phone }: { rooms: Room[]; whatsapp: string; phone: string }) {
  return (
    <section className="pb-24 pt-[90px]">
      <div className="wrap">
        <div className="mx-auto mb-[60px] max-w-[720px] text-center">
          <SectionHeading sub="Stay With Us" title="Rooms & Suites" />
          {rooms.length > 0 && (
            <p className="mt-3.5 text-[17px] leading-[1.8]">
              {rooms.length} thoughtfully designed room {rooms.length === 1 ? "type" : "types"}, each with free Wi-Fi, comfortable bedding and friendly
              service, a few steps from everything Thamel has to offer.
            </p>
          )}
        </div>

        {rooms.length > 0 ? (
          <div className="grid gap-7 lg:grid-cols-2">
            {rooms.map((room) => (
              <RoomListCard key={room.slug} room={room} whatsapp={whatsapp} />
            ))}
          </div>
        ) : (
          <p className="text-center">No rooms found.</p>
        )}

        <div className="mt-[72px] flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-[radial-gradient(600px_260px_at_100%_0%,rgb(200_150_46/0.3),transparent_60%),linear-gradient(135deg,#2a2a2d,#3b3b3f)] px-6 py-[30px] text-white sm:px-12 sm:py-11">
          <div>
            <h3 className="mb-1.5 font-heading text-[30px] font-medium leading-tight text-white">Not sure which room suits you?</h3>
            <p className="text-white/75">Tell us your dates and group size and we&apos;ll recommend the best fit.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className="hs-btn !border-brass !bg-brass hover:!border-white hover:!bg-white hover:!text-charcoal-deep">
              <i className="fa-solid fa-phone" aria-hidden="true" /> {phone}
            </a>
            <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer" className="hs-btn hs-btn-ghost hs-btn-ghost-light">
              <i className="fa-brands fa-whatsapp" aria-hidden="true" /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
