"use client";

/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import Lightbox from "@/components/ui/Lightbox";
import { GalleryImage } from "@/types/content";

const PAGE = 9; // photos shown at first and added by each "Show more"

// Gallery: category filter pills + an even photo grid, loaded PAGE at a time; photos open in the lightbox.
export default function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const [category, setCategory] = useState("all");
  const [open, setOpen] = useState<number | null>(null);
  const [shown, setShown] = useState(PAGE);

  const photos = images.filter((img) => img.src);
  const categories = [...new Set(photos.map((p) => p.category))];
  const visible = category === "all" ? photos : photos.filter((p) => p.category === category);

  return (
    <section className="py-16 lg:py-24">
      <div className="wrap">
        {categories.length > 1 && (
          <ul className="mb-12 flex flex-wrap justify-center gap-3">
            {["all", ...categories].map((c) => {
              const count = c === "all" ? photos.length : photos.filter((p) => p.category === c).length;
              return (
                <li key={c}>
                  <button
                    type="button"
                    aria-pressed={c === category}
                    onClick={() => {
                      setCategory(c);
                      setShown(PAGE);
                    }}
                    className={`flex items-center gap-2 rounded-full border px-6 py-2.5 text-sm font-semibold uppercase tracking-wider transition-colors ${
                      c === category ? "border-charcoal bg-charcoal text-white shadow-card" : "border-sand-soft bg-white text-charcoal hover:border-brass hover:text-brass-text"
                    }`}
                  >
                    {c === "all" ? "All" : c}
                    <span className={`rounded-full px-2 py-0.5 text-[11px] ${c === category ? "bg-brass text-white" : "bg-linen text-mute"}`}>{count}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.slice(0, shown).map((img, i) => (
            <button
              key={img.src}
              type="button"
              aria-label={`Open photo: ${img.title}`}
              onClick={() => setOpen(i)}
              className="group relative block aspect-[4/3] w-full animate-pop overflow-hidden rounded-2xl bg-linen shadow-card transition-shadow duration-500 hover:shadow-lift"
            >
              <img src={img.src} alt={img.title} loading="lazy" className="size-full object-cover transition duration-700 ease-soft group-hover:scale-[1.06]" />
              <span className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink/80 via-ink/10 to-transparent p-5 text-left text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brass">{img.category}</span>
                <span className="mt-1 line-clamp-2 font-heading text-xl font-medium leading-tight">{img.title}</span>
              </span>
              <span className="absolute right-4 top-4 grid size-11 translate-y-2 place-items-center rounded-full bg-white/90 text-charcoal opacity-0 shadow-lg transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100" aria-hidden="true">
                <i className="fa-light fa-magnifying-glass-plus" />
              </span>
            </button>
          ))}
        </div>
        {visible.length === 0 && <p className="text-center">No photos yet.</p>}
        {visible.length > shown && (
          <div className="mt-12 text-center">
            <p className="mb-4 text-sm text-mute">
              Showing {shown} of {visible.length} photos
            </p>
            <button type="button" onClick={() => setShown(shown + PAGE)} className="hs-btn hs-btn-ghost">
              Show more photos <i className="fa-regular fa-arrow-down" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
      <Lightbox images={visible.map((g) => ({ src: g.src, alt: g.title }))} index={open} onChange={setOpen} />
    </section>
  );
}
