"use client";

/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import Link from "next/link";
import { Carousel } from "@/components/ui/Carousel";
import SectionHeading from "@/components/ui/SectionHeading";
import Lightbox from "@/components/ui/Lightbox";
import { GalleryImage } from "@/types/content";

// The photo strip at the bottom of the homepage; each photo opens in the lightbox.
export default function HomeGallery({ images }: { images: GalleryImage[] }) {
  const [open, setOpen] = useState<number | null>(null);
  if (images.length === 0) return null;

  return (
    <section className="py-20 lg:py-28">
      <div className="wrap">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
          <SectionHeading align="left" sub="Photo Gallery" title="Moments at the Hotel" />
          <Link href="/gallery" className="text-xs font-semibold uppercase tracking-[0.16em] text-brass-text hover:text-charcoal">
            View full gallery <i className="fa-regular fa-arrow-right ml-1.5" aria-hidden="true" />
          </Link>
        </div>
        <Carousel items={{ 0: 1, 600: 2, 1000: 4 }} margin={20} autoplay={5000}>
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              aria-label={`Open photo: ${img.title}`}
              onClick={() => setOpen(i)}
              className="group relative block aspect-[4/5] w-full overflow-hidden rounded-2xl bg-linen shadow-card"
            >
              <img src={img.src} alt={img.title} loading="lazy" className="size-full object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.07]" />
              <span className="absolute inset-0 grid place-items-center bg-ink/45 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden="true">
                <span className="grid size-14 place-items-center rounded-full bg-white text-xl text-charcoal">
                  <i className="fa-light fa-magnifying-glass-plus" />
                </span>
              </span>
            </button>
          ))}
        </Carousel>
      </div>
      <Lightbox images={images.map((g) => ({ src: g.src, alt: g.title }))} index={open} onChange={setOpen} />
    </section>
  );
}
