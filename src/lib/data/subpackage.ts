// CMS endpoints `package` + `subpackage`. A `package` is a section of the site (Rooms, Events, Restaurant ...);
// its entries live in `subpackage`, one group per package (`parent_id` = the package's `id`). The CMS calls room
// types "sub packages", and events and dishes work the same way, so rooms and events share this code.
import { fetchAPI } from "@/lib/api";
import { Room } from "@/types/content";
import { Raw, str, num, imageList, excerpt } from "./helpers";

function flattenAmenities(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  return raw.flatMap((group) => {
    const items = (group as Raw)?.items;
    return Array.isArray(items) ? items.map((item) => str((item as Raw)?.title)).filter(Boolean) : [];
  });
}

// Event-hall layouts: how many people fit when the room is set up this way (empty for rooms).
const SEATING: [field: string, label: string][] = [
  ["cover", "Cover"],
  ["theater", "Theatre"],
  ["class_room_style", "Classroom"],
  ["u_shape", "U-shape"],
  ["round_table", "Round table"],
];

/** CMS text such as "2 Guests" or "1 King Bed" is shown as typed; a bare number gets its unit ("2" -> "2 guests"). */
const withUnit = (v: unknown, one: string) => {
  const t = str(v).trim();
  return /^\d+$/.test(t) ? `${t} ${t === "1" ? one : `${one}s`}` : t;
};

function mapRoom(raw: Raw): Room {
  const title = str(raw.title).replace(/\s+/g, " ").trim();
  return {
    slug: str(raw.slug),
    title,
    images: imageList(raw),
    price: num(raw.price),
    size: str(raw.room_Size ?? raw.size).trim(),
    guests: withUnit(raw.occupancy, "guest"),
    capacity: parseInt(str(raw.occupancy), 10) || 0, // the number alone, for the schema
    bed: withUnit(raw.bed, "bed"),
    summary: excerpt(str(raw.description)),
    description: str(raw.description),
    amenities: flattenAmenities(raw.amenities),
    seating: SEATING.map(([field, label]) => ({ label, value: str(raw[field]).trim() })).filter((x) => x.value),
  };
}

/** A package section: its id, title and intro text. `undefined` when the CMS has no package with that slug. */
export async function getPackageInfo(slug: string): Promise<{ id: string; title: string; description: string } | undefined> {
  const groups = (await fetchAPI<Raw[]>("package")) ?? [];
  const pkg = groups.find((g) => str(g.slug) === slug);
  return pkg ? { id: str(pkg.id), title: str(pkg.title).trim(), description: str(pkg.description).trim() } : undefined;
}

/** The entries of one package section ("rooms", "events", "restaurant"), found through `subpackage.parent_id`. */
export async function getPackageItems(slug: string): Promise<Room[]> {
  const [pkg, groups] = await Promise.all([getPackageInfo(slug), fetchAPI<Raw[]>("subpackage")]);
  const group = pkg && (groups ?? []).find((g) => str(g.parent_id) === pkg.id);
  return (Array.isArray(group?.items) ? (group.items as Raw[]) : []).map(mapRoom);
}

export async function findPackageItem(slug: string, itemSlug: string): Promise<Room | undefined> {
  return (await getPackageItems(slug)).find((item) => item.slug === itemSlug);
}

export const getRooms = () => getPackageItems("rooms");
export const findRoomBySlug = (slug: string) => findPackageItem("rooms", slug);
