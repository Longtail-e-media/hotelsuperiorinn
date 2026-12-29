import { FadeSlider } from "@/components/ui/Carousel";
import { getBannerImage } from "@/lib/data";

const titleCls = "relative px-5 lg:pt-16 text-center font-heading leading-[1.12] text-[clamp(34px,5vw,64px)] font-medium uppercase tracking-[0.05em] text-white";

// The photo-slider header of room and facility pages. With no photos of its own it falls back to the first hero photo.
export default async function DetailHeader({ title, images }: { title: string; images: string[] }) {
  const photos = images.length > 0 ? images : [await getBannerImage()];

  return (
    <header>
      <FadeSlider className="h-[58svh] min-h-[380px] bg-charcoal-deep">
        {photos.map((src, i) => (
          <div key={i} className="relative grid size-full place-items-center bg-cover bg-center" style={src ? { backgroundImage: `url("${src}")` } : undefined}>
            <div className="absolute inset-0 bg-gradient-to-b from-[#101013]/55 via-[#101013]/25 to-[#101013]/65" aria-hidden="true" />
            {/* the first slide's title is the page heading; the other slides repeat it visually only */}
            {i === 0 ? (
              <h1 className={titleCls}>{title}</h1>
            ) : (
              <p aria-hidden="true" className={titleCls}>
                {title}
              </p>
            )}
          </div>
        ))}
      </FadeSlider>
    </header>
  );
}
