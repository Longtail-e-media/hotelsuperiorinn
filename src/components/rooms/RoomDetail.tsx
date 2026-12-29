import Link from "next/link";
import { Room } from "@/types/content";
import DetailHeader from "@/components/ui/DetailHeader";
import SectionHeading from "@/components/ui/SectionHeading";
import OtherRooms from "@/components/rooms/OtherRooms";
import { Section } from "@/config/sections";

// Detail page of one section entry (room, event venue ...): photo header, spec tiles + description, amenities, sticky
// booking / enquiry card, other entries.
export default async function RoomDetail({
  section, room, otherRooms, whatsapp, phone, booking,
}: { section: Section; room: Room; otherRooms: Room[]; whatsapp: string; phone: string; booking: string }) {
  const specs = [
    room.size && { icon: "fa-expand", label: "Size", value: room.size },
    room.guests && { icon: "fa-user", label: "Capacity", value: room.guests },
    room.bed && { icon: "fa-bed-front", label: "Beds", value: room.bed },
    ...room.seating.map((s) => ({ icon: "fa-users", label: s.label, value: s.value })),
  ].filter((s): s is { icon: string; label: string; value: string } => !!s);
  const ask = encodeURIComponent(`Hello, I'd like to ${section.booking ? "book" : "know more about"} the ${room.title}.`);

  return (
    <>
      <DetailHeader title={room.title} images={room.images} />

      <section className="pb-24 pt-14">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="mb-9 text-[13px] font-medium">
            <Link href="/" className="hover:text-brass-text">Home</Link>
            <i className="fa-regular fa-chevron-right mx-2 text-[10px] text-brass" aria-hidden="true" />
            <Link href={`/${section.slug}`} className="hover:text-brass-text">{section.title}</Link>
            <i className="fa-regular fa-chevron-right mx-2 text-[10px] text-brass" aria-hidden="true" />
            <span className="text-ink">{room.title}</span>
          </nav>

          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-8">
              <SectionHeading align="left" sub={`${section.one[0].toUpperCase()}${section.one.slice(1)} Details`} title={room.title} className="mb-6" />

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
                  <h2 className="mb-[18px] mt-11 font-heading text-[28px] font-semibold text-ink">Amenities</h2>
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
                    From <strong className="font-heading text-[46px] font-semibold leading-none text-ink">${Math.round(room.price)}</strong>
                    {section.perNight && " / night"}
                  </p>
                ) : (
                  <p className="font-heading text-[32px] font-semibold leading-none text-ink">{section.booking ? "Reserve your stay" : "Enquire now"}</p>
                )}
                <p className="mb-1.5 text-sm leading-[1.7]">
                  {section.booking ? "Best rates when you book direct. Pick your dates and reserve in a few clicks." : "Tell us what you have in mind and we'll get back to you."}
                </p>
                {section.booking && (
                  <a href={booking || "/#booking"} target={booking ? "_blank" : undefined} rel={booking ? "noopener noreferrer" : undefined} className="hs-btn w-full">
                    <i className="fa-light fa-calendar-days" aria-hidden="true" /> Check Availability
                  </a>
                )}
                <a href={`https://wa.me/${whatsapp}?text=${ask}`} target="_blank" rel="noopener noreferrer" className={`hs-btn w-full ${section.booking ? "hs-btn-ghost" : ""}`}>
                  <i className="fa-brands fa-whatsapp" aria-hidden="true" /> {section.booking ? "Book on WhatsApp" : "Enquire on WhatsApp"}
                </a>
                <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className="mt-1.5 text-center text-[15px] font-semibold text-charcoal transition-colors hover:text-brass-text">
                  <i className="fa-solid fa-phone mr-2 text-brass" aria-hidden="true" /> {phone}
                </a>
              </aside>
            </div>
          </div>
        </div>
      </section>

      <OtherRooms rooms={otherRooms} booking={booking} heading={section.other} base={`/${section.slug}`} />
    </>
  );
}
