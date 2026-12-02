// CMS endpoint: `slideshow` - the homepage hero (images and/or one video).
import { fetchAPI } from "@/lib/api";
import { SlideItem } from "@/types/content";
import { Raw, str } from "./helpers";

export async function getSlideshow(): Promise<SlideItem[]> {
  const groups = await fetchAPI<Raw[]>("slideshow");
  if (!Array.isArray(groups)) return [];

  return groups.flatMap((group): SlideItem[] => {
    const type: SlideItem["type"] = group.mediaType === "video" ? "video" : "image";
    const groupItems = Array.isArray(group.items) ? (group.items as Raw[]) : [];
    return groupItems.map((item) => ({
      title: str(item.title),
      subtitle: str(item.description) || undefined,
      src: str(item.src),
      type,
    }));
  });
}

/** First hero photo - the page banners use it, since the CMS has no per-page banner image. */
export async function getBannerImage(): Promise<string> {
  return (await getSlideshow()).find((s) => s.type === "image" && s.src)?.src ?? "";
}
