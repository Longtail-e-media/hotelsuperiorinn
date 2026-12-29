"use client";

import Link from "next/link";

// Shown inside the site shell when a page throws while rendering.
export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="main-content" className="relative grid min-h-[80svh] place-items-center overflow-hidden bg-charcoal-deep px-6 pb-20 pt-36 text-white">
      <div className="pointer-events-none absolute -right-40 -top-40 size-96 rounded-full bg-brass/10 blur-[100px]" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 size-96 rounded-full bg-brass/5 blur-[100px]" aria-hidden="true" />
      <div role="alert" className="relative max-w-2xl rounded-3xl bg-white/95 p-8 text-center shadow-2xl sm:p-12">
        <span className="mx-auto mb-8 grid size-20 place-items-center rounded-full border border-brass/20 bg-brass/10 text-4xl text-brass">
          <i className="fa-light fa-triangle-exclamation" aria-hidden="true" />
        </span>
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.4em] text-brass-text">Something went wrong</p>
        <h1 className="font-heading text-[clamp(38px,6vw,64px)] font-medium leading-[1] text-ink">
          Unexpected <span className="italic text-brass">encounter</span>
        </h1>
        <p className="mx-auto mb-10 mt-6 max-w-md text-lg leading-relaxed">An unforeseen error occurred while loading this page. Please try again in a moment.</p>
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button type="button" onClick={() => reset()} className="hs-btn">
            Try again <i className="fa-regular fa-rotate-right" aria-hidden="true" />
          </button>
          <Link href="/" className="hs-btn hs-btn-ghost">
            <i className="fa-regular fa-house" aria-hidden="true" /> Back home
          </Link>
        </div>
      </div>
    </main>
  );
}
