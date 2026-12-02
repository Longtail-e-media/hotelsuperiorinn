// CMS endpoint: `nearby` - nearby attractions. While that module is empty it falls back to the
// "experience" article from `article_all` (see article_all.ts), which describes the same places.
import { fetchAPI } from "@/lib/api";
import { NearbyAttraction } from "@/types/content";
import { Raw, str, imageUrl, stripHtml, excerpt } from "./helpers";
import { getArticles } from "./article_all";

/** Attractions out of the CMS "experience" article (one <h5> + <p> + <img> per place, in the same order). */
function attractionsFromArticle(html: string): NearbyAttraction[] {
  const heads = [...html.matchAll(/<h5[^>]*>([\s\S]*?)<\/h5>\s*<p[^>]*>([\s\S]*?)<\/p>/gi)].slice(1); // [0] is the article title
  const imgs = [...html.matchAll(/<img\b[^>]*>/gi)]
    .map((m) => /src="([^"]+)"/i.exec(m[0])?.[1] ?? "")
    .filter(Boolean);
  return heads.slice(0, imgs.length).map((h, i) => ({
    title: stripHtml(h[1]),
    image: imgs[i],
    distance: "", // the CMS article has no distances
    description: excerpt(h[2], 110),
  }));
}

export async function getNearbyAttractions(): Promise<NearbyAttraction[]> {
  const data = await fetchAPI<Raw[]>("nearby");
  const items = Array.isArray(data) ? data : [];
  if (items.length > 0) {
    return items.map((raw) => ({
      title: str(raw.title),
      image: imageUrl(raw.image),
      distance: str(raw.distance).replace(/\s*km$/i, " km"), // the CMS mixes "1.6km" / "6.1 Km" / "2.8 km"
      // `content` is empty in the CMS; the short text lives in `subtitle`.
      description: stripHtml(str(raw.content) || str(raw.subtitle) || str(raw.description)),
      mapUrl: /^https?:\/\//i.test(str(raw.map_url)) ? str(raw.map_url) : "",
    }));
  }
  const experience = (await getArticles()).find((a) => str(a.slug) === "experience");
  return experience ? attractionsFromArticle(str(experience.content)) : [];
}
