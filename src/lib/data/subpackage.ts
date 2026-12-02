// CMS endpoint: `subpackage` - the hotel's ROOMS (the CMS calls room types "sub packages").
import { fetchAPI } from "@/lib/api";
import { Room } from "@/types/content";
import { Raw, str, num, imageList, excerpt, groupItems } from "./helpers";

function flattenAmenities(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  return raw.flatMap((group) => {
    const items = (group as Raw)?.items;
    return Array.isArray(items) ? items.map((item) => str((item as Raw)?.title)).filter(Boolean) : [];
  });
}

/** Rough capacity/beds guess from the real room-type naming convention
 *  (Twin/Triple/Family) — the CMS's subpackage model doesn't expose
 *  explicit capacity/beds fields for rooms. */
function guessOccupancy(title: string): { capacity: number; beds: number } {
  const t = title.toLowerCase();
  if (t.includes("family")) return { capacity: 4, beds: 2 };
  if (t.includes("triple")) return { capacity: 3, beds: 3 };
  if (t.includes("twin")) return { capacity: 2, beds: 2 };
  return { capacity: 2, beds: 1 };
}

function mapRoom(raw: Raw): Room {
  const title = str(raw.title).replace(/\s+/g, " ").trim();
  const { capacity, beds } = guessOccupancy(title);
  return {
    slug: str(raw.slug),
    title,
    images: imageList(raw),
    price: num(raw.price),
    size: raw.size ? str(raw.size) : "",
    capacity: num(raw.occupancy) || capacity,
    beds,
    summary: excerpt(str(raw.description)),
    description: str(raw.description),
    amenities: flattenAmenities(raw.amenities),
  };
}

export async function getRooms(): Promise<Room[]> {
  const items = groupItems(await fetchAPI<Raw[]>("subpackage"));
  // The CMS's single subpackage group currently mixes a "restaurant" entry
  // in with the actual guest rooms — exclude it here rather than showing
  // it as a bookable room.
  return items.filter((item) => str(item.slug) !== "restaurant").map(mapRoom);
}

export async function findRoomBySlug(slug: string): Promise<Room | undefined> {
  const rooms = await getRooms();
  return rooms.find((room) => room.slug === slug);
}
