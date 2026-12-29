import { Room } from "@/types/content";
import RoomListCard from "@/components/rooms/RoomListCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { Section } from "@/config/sections";

// A section's listing page (/rooms, /events ...): intro, one card per entry, and a call-to-action strip. The intro is the
// CMS package description when it has one, otherwise the section's default text.
export default function RoomsList({
  section, items, intro, whatsapp, phone, booking,
}: { section: Section; items: Room[]; intro: string; whatsapp: string; phone: string; booking: string }) {
  const lead = intro || (items.length > 0 ? section.intro?.(items.length) : "");
  return (
    <section className="pb-24 pt-[90px]">
      <div className="wrap">
        <div className="mx-auto mb-[60px] max-w-[720px] text-center">
          <SectionHeading sub={section.sub} title={section.title} />
          {intro ? (
            <div className="cms mt-3.5 text-[17px] leading-[1.8]" dangerouslySetInnerHTML={{ __html: intro }} />
          ) : (
            lead && <p className="mt-3.5 text-[17px] leading-[1.8]">{lead}</p>
          )}
        </div>

        {items.length > 0 ? (
          <div className="grid gap-7 md:grid-cols-2">
            {items.map((item) => (
              <RoomListCard key={item.slug} room={item} booking={booking} base={`/${section.slug}`} />
            ))}
          </div>
        ) : (
          !intro && <p className="text-center">Nothing here yet.</p>
        )}

        <div className="mt-[72px] flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-[radial-gradient(600px_260px_at_100%_0%,rgb(200_150_46/0.3),transparent_60%),linear-gradient(135deg,#2a2a2d,#3b3b3f)] px-6 py-[30px] text-white sm:px-12 sm:py-11">
          <div>
            <h3 className="mb-1.5 font-heading text-[30px] font-medium leading-tight text-white">{section.help.title}</h3>
            <p className="text-white/75">{section.help.text}</p>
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
