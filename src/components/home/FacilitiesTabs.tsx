"use client";

/* eslint-disable @next/next/no-img-element */
import { useRef, useState } from "react";
import Link from "next/link";
import { LocationHighlight } from "@/types/content";
import SectionHeading from "@/components/ui/SectionHeading";

// Homepage "highlights": numbered pill tabs, one feature (photo + text) visible at a time.
export default function FacilitiesTabs({ highlights }: { highlights: LocationHighlight[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  if (highlights.length === 0) return null;
  const h = highlights[active];
  const num = (i: number) => String(i + 1).padStart(2, "0");

  // Arrow keys move between tabs (standard tablist behaviour).
  const onKey = (e: React.KeyboardEvent) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + highlights.length) % highlights.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section className="relative overflow-hidden bg-linen py-20 lg:py-28">
      <div className="pointer-events-none absolute -right-40 -top-40 size-[480px] rounded-full bg-brass/10 blur-3xl" aria-hidden="true" />
      <div className="wrap relative">
        <SectionHeading sub="Hotel Highlights" title="Why Stay With Us" className="mb-10" />

        <div className="-mx-5 mb-14 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0 [scrollbar-width:none]">
          <div role="tablist" aria-label="Hotel highlights" onKeyDown={onKey} className="mx-auto flex w-max gap-2 rounded-full bg-white p-2 shadow-card">
            {highlights.map((t, i) => (
              <button
                key={t.slug}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${t.slug}`}
                aria-selected={i === active}
                aria-controls={`panel-${t.slug}`}
                tabIndex={i === active ? 0 : -1}
                onClick={() => setActive(i)}
                className={`flex items-center gap-2.5 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold uppercase tracking-wider transition-colors duration-300 ${
                  i === active ? "bg-charcoal text-white" : "text-charcoal hover:bg-linen"
                }`}
              >
                <span className={`font-heading text-base ${i === active ? "text-brass" : "text-brass-text"}`}>{num(i)}</span>
                {t.title}
              </button>
            ))}
          </div>
        </div>

        <div
          key={h.slug}
          role="tabpanel"
          id={`panel-${h.slug}`}
          aria-labelledby={`tab-${h.slug}`}
          className="grid animate-pop items-center gap-12 lg:grid-cols-12 lg:gap-16"
        >
          <div className="relative lg:col-span-7">
            {/* offset brass outline behind the photo */}
            <span className="absolute -bottom-4 -right-4 hidden size-full rounded-3xl border-2 border-brass/60 sm:block" aria-hidden="true" />
            {h.image && <img src={h.image} alt={h.title} className="relative w-full rounded-3xl bg-white object-cover shadow-lift" />}
            <span className="absolute left-5 top-5 rounded-full bg-ink/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-md">
              {num(active)} / {num(highlights.length - 1)}
            </span>
          </div>

          <div className="lg:col-span-5">
            {h.subtitle && (
              <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-brass-text">
                <span className="h-px w-7 bg-current" aria-hidden="true" />
                {h.subtitle}
              </p>
            )}
            <h3 className="font-heading text-[clamp(32px,3.6vw,46px)] font-medium uppercase leading-[1.12] tracking-[0.02em] text-ink">{h.title}</h3>
            {h.description && <p className="mt-5 text-base leading-8">{h.description}</p>}
            {h.checklist.length > 0 && (
              <ul className="mt-6 grid gap-3">
                {h.checklist.map((item) => (
                  <li key={item} className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 text-[15px] font-medium text-charcoal shadow-sm">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brass/15 text-xs text-brass-text">
                      <i className="fa-regular fa-check" aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            )}
            <Link href={h.ctaHref} className="hs-btn mt-8">
              <i className="fa-solid fa-spa" aria-hidden="true" /> {h.ctaLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
