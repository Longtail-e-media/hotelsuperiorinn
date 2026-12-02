import { getSiteInfo } from "@/lib/data";

export default async function MapEmbed() {
  const { name, address } = await getSiteInfo();
  if (!address.mapEmbedUrl) return null;
  const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name} ${address.line1} ${address.city}`)}`;
  return (
    <div className="relative overflow-hidden rounded-3xl shadow-card">
      <iframe
        src={address.mapEmbedUrl}
        title="Hotel location map"
        width="100%"
        height="450"
        className="block h-[380px] border-0 lg:h-[450px]"
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <a
        href={directions}
        target="_blank"
        rel="noopener noreferrer"
        className="hs-btn absolute inset-x-0 top-4 mx-auto w-fit !px-5 !py-2.5 text-sm"
      >
        <i className="fa-regular fa-diamond-turn-right" aria-hidden="true" /> Get directions
      </a>
    </div>
  );
}
