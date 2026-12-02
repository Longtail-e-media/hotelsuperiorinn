import Link from "next/link";
import { Room } from "@/types/content";
import DetailHeader from "@/components/ui/DetailHeader";
import SectionHeading from "@/components/ui/SectionHeading";
import { RoomListCard } from "@/components/rooms/RoomsList";

// Room page: photo header, spec tiles + description, amenities, sticky booking card, other rooms.
export default async function RoomDetail({
  room, otherRooms, whatsapp, phone,
}: { room: Room; otherRooms: Room[]; whatsapp: string; phone: string }) {
  const specs = [
    room.size && { icon: "fa-expand", label: "Room size", value: room.size },
    room.capacity > 0 && { icon: "fa-user", label: "Capacity", value: `${room.capacity} guests` },
    room.beds > 0 && { icon: "fa-bed-front", label: "Beds", value: `${room.beds} ${room.beds === 1 ? "bed" : "beds"}` },
  ].filter((s): s is { icon: string; label: string; value: string } => !!s);
  const ask = encodeURIComponent(`Hello, I'd like to book the ${room.title}.`);

  return (
    <>
      <DetailHeader title={room.title} images={room.images} />

      <section className="pb-24 pt-14">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="mb-9 text-[13px] font-medium">
            <Link href="/" className="hover:text-brass-text">Home</Link>
            <i className="fa-regular fa-chevron-right mx-2 text-[10px] text-brass" aria-hidden="true" />
            <Link href="/rooms" className="hover:text-brass-text">Rooms</Link>
            <i className="fa-regular fa-chevron-right mx-2 text-[10px] text-brass" aria-hidden="true" />
            <span className="text-ink">{room.title}</span>
          </nav>

          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-8">
              <SectionHeading align="left" sub="Room Details" title={room.title} className="mb-6" />

              {specs.length > 0 && (
                <ul className="mb-8 grid grid-cols-3 gap-2 sm:gap-3.5">
                  {specs.map((s) => (
                    <li key={s.label} className="flex flex-col gap-0.5 rounded-[14px] border border-sand-soft bg-parchment px-3 py-3.5 sm:px-5 sm:py-[18px]">
                      <i className={`fa-thin ${s.icon} mb-2 text-[26px] text-brass`} aria-hidden="true" />
                      <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-brass-deep sm:text-[11px] sm:tracking-[0.14em]">{s.label}</span>
                      <strong className="font-heading text-[17px] font-semibold text-ink sm:text-xl">{s.value}</strong>
                    </li>
                  ))}
                </ul>
              )}

              {room.description && <div className="cms" dangerouslySetInnerHTML={{ __html: room.description }} />}

              {room.amenities.length > 0 && (
                <>
                  <h2 className="mb-[18px] mt-11 font-heading text-[28px] font-semibold text-ink">Room Amenities</h2>
                  <ul className="grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
                    {room.amenities.map((a) => (
                      <li key={a} className="flex items-center gap-3 border-b border-dashed border-brass/40 py-3 text-[15px] text-charcoal">
                        <span className="grid size-[26px] shrink-0 place-items-center rounded-full bg-brass/15 text-xs text-brass-text">
                          <i className="fa-regular fa-check" aria-hidden="true" />
                        </span>
                        {a}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>

            <div className="lg:col-span-4">
              <aside className="flex flex-col gap-3 rounded-[20px] border-t-4 border-brass bg-white px-7 py-[30px] shadow-card lg:sticky lg:top-28">
                {room.price > 0 ? (
                  <p className="flex items-baseline gap-2 text-sm">
                    From <strong className="font-heading text-[46px] font-semibold leading-none text-ink">${Math.round(room.price)}</strong> / night
                  </p>
                ) : (
                  <p className="font-heading text-[32px] font-semibold leading-none text-ink">Reserve your stay</p>
                )}
                <p className="mb-1.5 text-sm leading-[1.7]">Best rates when you book direct. Pick your dates and reserve in a few clicks.</p>
                <Link href="/#booking" className="hs-btn w-full">
                  <i className="fa-light fa-calendar-days" aria-hidden="true" /> Check Availability
                </Link>
                <a href={`https://wa.me/${whatsapp}?text=${ask}`} target="_blank" rel="noopener noreferrer" className="hs-btn hs-btn-ghost w-full">
                  <i className="fa-brands fa-whatsapp" aria-hidden="true" /> Book on WhatsApp
                </a>
                <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className="mt-1.5 text-center text-[15px] font-semibold text-charcoal transition-colors hover:text-brass-text">
                  <i className="fa-solid fa-phone mr-2 text-brass" aria-hidden="true" /> {phone}
                </a>
              </aside>
            </div>
          </div>
        </div>
      </section>

      {otherRooms.length > 0 && (
        <section className="bg-parchment py-20 lg:py-24">
          <div className="wrap">
            <SectionHeading sub="Keep Exploring" title="Other Rooms" className="mb-12" />
            <div className="grid gap-7 lg:grid-cols-2">
              {otherRooms.slice(0, 2).map((r) => (
                <RoomListCard key={r.slug} room={r} whatsapp={whatsapp} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
