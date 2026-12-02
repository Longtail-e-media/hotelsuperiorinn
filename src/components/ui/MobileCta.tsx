import Link from "next/link";
import { getSiteInfo } from "@/lib/data";

// Phone-only bar pinned to the bottom: the three things a visitor on a phone most often wants.
// "Check Availability" goes to the booking bar at the bottom of the homepage hero.
export default async function MobileCta() {
  const { contact } = await getSiteInfo();
  const pill = "flex h-11 items-center justify-center gap-2 rounded-full border border-charcoal/25 text-sm font-semibold text-charcoal";
  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-[60] grid grid-cols-[1fr_1fr_1.5fr] gap-2 bg-white/95 px-2.5 pb-[calc(8px+env(safe-area-inset-bottom))] pt-2 shadow-[0_-10px_30px_rgb(0_0_0/0.14)] backdrop-blur-md lg:hidden"
    >
      <a href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`} className={pill}>
        <i className="fa-solid fa-phone" aria-hidden="true" /> Call
      </a>
      <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className={pill}>
        <i className="fa-brands fa-whatsapp" aria-hidden="true" /> Chat
      </a>
      <Link href="/#booking" className={`${pill} border-charcoal bg-charcoal text-white`}>
        <i className="fa-light fa-calendar-check" aria-hidden="true" /> Check Availability
      </Link>
    </nav>
  );
}
