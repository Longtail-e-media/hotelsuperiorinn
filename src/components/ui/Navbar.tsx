import NavbarClient from "./NavbarClient";
import { getMenus, getSiteInfo } from "@/lib/data";

// Server wrapper: fetches the CMS name, logo and menu once, then hands them to the interactive header.
// Layout and 404 page both render <Navbar /> with no props.
export default async function Navbar() {
  const [info, menus] = await Promise.all([getSiteInfo(), getMenus()]);
  return <NavbarClient name={info.name} logo={info.logo} nav={menus.drawer} />;
}
