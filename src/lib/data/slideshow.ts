// CMS endpoint: `slideshow` - the homepage hero (images and/or one video).
import { fetchAPI } from "@/lib/api";
import { SlideItem } from "@/types/content";
import { Raw, str } from "./helpers";
import { getSiteInfo } from "./siteregulars";

/** The hero slides: the CMS video if there is one (it wins over the photos), otherwise the photo slides. */
export async function getSlideshow(): Promise<SlideItem[]> {
  const groups = await fetchAPI<Raw[]>("slideshow");
  if (!Array.isArray(groups)) return [];

  const slides = groups.flatMap((group): SlideItem[] => {
    const type: SlideItem["type"] = group.mediaType === "video" ? "video" : "image";
    const groupItems = Array.isArray(group.items) ? (group.items as Raw[]) : [];
    return groupItems.map((item) => ({
      title: str(item.title),
      subtitle: str(item.description) || undefined,
      src: str(item.src).trim().replace(/ /g, "%20"), // CMS file names can contain spaces
      type,
    }));
  }).filter((slide) => slide.src);

  const video = slides.find((slide) => slide.type === "video");
  return video ? [video] : slides;
}

/** The banner photo of a page that has none of its own: the site's default image (`siteregulars`). */
export async function getBannerImage(): Promise<string> {
  return (await getSiteInfo()).defaultImage;
}
