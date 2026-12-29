import NavbarClient from "./NavbarClient";
import { getMenus, getRooms, getSiteInfo } from "@/lib/data";

// Server wrapper: fetches the CMS name, logo and header menu (type 1) once, then hands them to the interactive header.
// Layout and 404 page both render <Navbar /> with no props.
export default async function Navbar() {
  const [info, menus, rooms] = await Promise.all([getSiteInfo(), getMenus(), getRooms()]);
  // The CMS header menu has no sub-links, so "Rooms" gets a dropdown made of the room types.
  const nav = menus.header.map((item) =>
    item.href === "/rooms" && !item.children && rooms.length > 0
      ? { ...item, children: rooms.map((r) => ({ label: r.title, href: `/rooms/${r.slug}` })) }
      : item
  );
  return <NavbarClient name={info.name} logo={info.logo} nav={nav} booking={info.booking} />;
}
