import { getSiteInfo } from "@/lib/data";

export default async function UnderConstruction() {
  const { shortName } = await getSiteInfo();
  return (
    <div className="relative min-h-screen overflow-hidden bg-brand-dark text-brand-cream font-sans">
      {/* Ambient light blobs */}
      <div
        className="uc-blob absolute -top-52 -left-40 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(150,118,54,0.16) 0%, transparent 70%)", filter: "blur(120px)" }}
      />
      <div
        className="uc-blob absolute -bottom-40 -right-24 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(150,118,54,0.12) 0%, transparent 70%)", filter: "blur(120px)", animationDelay: "-9s" }}
      />

      {/* Geometric frame */}
      <div className="hidden sm:block absolute inset-7 border border-gold/15 pointer-events-none" />
      {(["top-7 left-7", "top-7 right-7 scale-x-[-1]", "bottom-7 left-7 scale-y-[-1]", "bottom-7 right-7 -scale-x-100 -scale-y-100"] as const).map((pos) => (
        <div key={pos} className={`hidden sm:block absolute w-5 h-5 pointer-events-none ${pos}`}>
          <div className="absolute inset-x-0 top-0 h-px bg-gold" />
          <div className="absolute inset-y-0 left-0 w-px bg-gold" />
        </div>
      ))}

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-8 py-16 text-center">
        <div className="mb-14 animate-fade-in-up delay-100">
          <span className="font-display text-xl tracking-[0.3em] uppercase text-gold-light">
            {shortName}
          </span>
        </div>

        <div className="ornament mb-12 animate-fade-in-up delay-200">
          <span className="w-1.5 h-1.5 border border-gold rotate-45 block" />
        </div>

        <h1 className="hero-title mb-2 animate-fade-in-up delay-300">
          Under <span className="accent-word italic">Construction</span>
        </h1>
        <p className="section-label text-brand-muted mb-12 animate-fade-in-up delay-400">
          Something beautiful is on its way
        </p>

        <p className="subtitle text-brand-cream/60 max-w-md mb-14 animate-fade-in-up delay-500">
          We&apos;re putting the finishing touches on our new site. Please
          check back soon &mdash; we look forward to welcoming you.
        </p>

        <div className="relative w-64 h-px bg-gold/15 overflow-hidden mb-4 animate-fade-in-up delay-600">
          <div className="uc-progress-fill absolute left-0 top-0 h-full bg-linear-to-r from-gold to-gold-light" />
        </div>
        <p className="text-[0.62rem] tracking-[0.3em] uppercase text-brand-muted animate-fade-in-up delay-700">
          Work in progress
        </p>
      </div>
    </div>
  );
}
