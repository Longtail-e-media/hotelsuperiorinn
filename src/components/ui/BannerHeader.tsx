import { getBannerImage } from "@/lib/data";

// The inner-page banner. The CMS has no per-page banner, so pages use the first hero photo unless they pass their own.
export default async function BannerHeader({ title, subtitle, image }: { title: string; subtitle?: string; image?: string }) {
  const src = image || (await getBannerImage());
  return (
    <section
      className="relative bg-charcoal-deep bg-cover bg-center px-5 pb-16 pt-24 text-center lg:pb-[110px] lg:pt-[220px]"
      style={src ? { backgroundImage: `url("${src}")` } : undefined}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#101013]/60 via-[#101013]/30 to-[#101013]/70" aria-hidden="true" />
      <div className="wrap relative">
        <h1 className="font-heading text-[clamp(34px,5vw,64px)] font-medium uppercase tracking-[0.05em] text-white">{title}</h1>
        <div className="mx-auto mt-5 h-0.5 w-16 bg-brass" aria-hidden="true" />
        {subtitle && <p className="mt-3.5 tracking-[0.12em] text-white/85">{subtitle}</p>}
      </div>
    </section>
  );
}
