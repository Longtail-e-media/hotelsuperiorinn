// CMS endpoint: `gallery` - photo groups (the group called "Home Page" feeds the homepage marquee).
import { fetchAPI } from "@/lib/api";
import { GalleryImage } from "@/types/content";
import { Raw, str, imageUrl } from "./helpers";

export async function getGalleryImages(): Promise<GalleryImage[]> {
  const data = await fetchAPI<Raw[]>("gallery");
  const groups = Array.isArray(data) ? data : [];
  // No CMS entries for this property yet — same reasoning as getOffers.
  return groups.flatMap((group) => {
    const items = Array.isArray(group.items) ? (group.items as Raw[]) : [];
    return items.map((item) => ({
      src: imageUrl(item.src ?? item.image ?? item),
      group: str(group.display),
      category: str(item.category ?? group.display ?? "Gallery"),
      title: str(item.title),
    }));
  });
}

/** Photos of one CMS gallery group: "Home Page" feeds the homepage, "Inner Page" the /gallery page. */
const inGroup = async (group: string) => (await getGalleryImages()).filter((img) => img.group === group && img.src);
export const getHomeGallery = () => inGroup("Home Page");
export const getInnerGallery = () => inGroup("Inner Page");
