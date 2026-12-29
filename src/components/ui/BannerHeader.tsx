import { getBannerImage } from "@/lib/data";
import { firstText, getSchemaEntries } from "@/lib/metadata";

// The inner-page banner. With the page's CMS `schema` slug, the entry's title and image replace the passed ones; a page
// with no image anywhere gets the site's default photo (`siteregulars`).
export default async function BannerHeader({ title, subtitle, image, slug }: { title: string; subtitle?: string; image?: string; slug?: string }) {
  const entry = slug ? (await getSchemaEntries()).find((e) => e.slug?.trim().replace(/^\/+/, "") === slug) : undefined;
  const src = firstText(image, entry?.image) ?? (await getBannerImage());
  title = firstText(entry?.title) ?? title;
  return (
    <section
      className="relative bg-charcoal-deep bg-cover bg-center px-5 pb-16 pt-24 text-center lg:pb-[110px] lg:pt-[220px]"
      style={src ? { backgroundImage: `url("${src}")` } : undefined}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#101013]/60 via-[#101013]/30 to-[#101013]/70" aria-hidden="true" />
      <div className="wrap relative">
        <h1 className="font-heading text-[clamp(34px,5vw,64px)] font-medium uppercase leading-[1.12] tracking-[0.05em] text-white">{title}</h1>
        <div className="mx-auto mt-5 h-0.5 w-16 bg-brass" aria-hidden="true" />
        {subtitle && <p className="mt-3.5 tracking-[0.12em] text-white/85">{subtitle}</p>}
      </div>
    </section>
  );
}
