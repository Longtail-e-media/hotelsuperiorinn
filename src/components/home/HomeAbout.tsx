/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { getHomeAboutHtml } from "@/lib/data";
import { stripHtml } from "@/lib/data/helpers";
import SectionHeading from "@/components/ui/SectionHeading";

// The homepage intro. The CMS article holds old theme markup (a photo collage + heading + paragraph), so the
// pieces are pulled out and laid out here; if the article has a different shape it is shown as plain rich text.
export default async function HomeAbout() {
  const html = await getHomeAboutHtml();
  if (!html) return null;

  const imgs = [...html.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/gi)].map((m) => m[1]).slice(0, 3);
  const title = /section-title[^>]*>([\s\S]*?)<\/div>/i.exec(html)?.[1];
  const sub = stripHtml(/section-subtitle[^>]*>([\s\S]*?)<\/div>/i.exec(html)?.[1] ?? "");
  const text = /section-title[^>]*>[\s\S]*?<\/div>\s*<p[^>]*>([\s\S]*?)<\/p>/i.exec(html)?.[1];
  const cta = /<a[^>]*class="[^"]*button-3[^"]*"[^>]*>([\s\S]*?)<\/a>/i.exec(html)?.[1];

  if (!title || imgs.length === 0) {
    return (
      <section className="py-16">
        <div className="wrap cms" dangerouslySetInnerHTML={{ __html: html }} />
      </section>
    );
  }

  return (
    <section className="py-20 lg:py-28">
      <div className="wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="grid grid-cols-2 gap-4 lg:col-span-7">
          {imgs[2] ? (
            <>
              <div className="grid gap-4">
                <img src={imgs[0]} alt="" loading="lazy" className="aspect-[4/3] w-full rounded-2xl object-cover shadow-card" />
                <img src={imgs[1]} alt="" loading="lazy" className="aspect-[4/3] w-full rounded-2xl object-cover shadow-card" />
              </div>
              <img src={imgs[2]} alt="" loading="lazy" className="h-full min-h-[320px] w-full rounded-2xl object-cover shadow-card" />
            </>
          ) : (
            imgs.map((src) => <img key={src} src={src} alt="" loading="lazy" className="aspect-[4/3] w-full rounded-2xl object-cover shadow-card" />)
          )}
        </div>
        <div className="lg:col-span-5">
          <SectionHeading align="left" sub={sub} title={stripHtml(title)} />
          {text && <p className="mt-6 text-base leading-8">{stripHtml(text)}</p>}
          {cta && (
            <Link href="/about-us" className="hs-btn mt-8">
              {stripHtml(cta)}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
