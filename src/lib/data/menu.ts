// CMS endpoint: `menu` - one list per menu type:
//   1 header quick links   2 footer   3 phone bottom bar   4 side drawer (with subLinks)
// Each item has `linktype`: "0" = a page of this site, "1" = an external URL (opened in a new tab).
import { cache } from "react";
import { fetchAPI } from "@/lib/api";
import { mainNav, quickNav } from "@/config/site";
import { NavItem } from "@/types/content";
import { Raw, str } from "./helpers";
import { getArticlePages } from "./article_all";

// Pages this site has: the fixed routes below plus one per `article_all` article (/<slug>). A CMS menu
// entry for anything else (e.g. "Restaurant") is dropped rather than linking to a 404.
// CMS slugs that differ from ours are aliased.
const ROUTES = ["rooms", "events", "restaurant", "facilities", "offers", "gallery", "blog", "contact"];
const ROUTE_ALIAS: Record<string, string> = { about: "about-us", amenities: "facilities", blogs: "blog" };

/** CMS `link` ("//rooms", "/amenities", "//") -> an internal path of this site, an external URL
 *  (linktype "1"), or null when there is no such page. */
function navHref(link: string, linktype: string, routes: Set<string>): string | null {
  if (linktype === "1") return /^https?:\/\//.test(link) ? link : null;
  const [first = "", ...rest] = link.split(/[?#]/)[0].split("/").filter(Boolean);
  if (!first) return "/";
  const route = ROUTE_ALIAS[first.toLowerCase()] ?? first.toLowerCase();
  return routes.has(route) ? `/${[route, ...rest].join("/")}` : null;
}

function mapNav(items: unknown, routes: Set<string>): NavItem[] {
  return (Array.isArray(items) ? (items as Raw[]) : []).flatMap((item) => {
    const href = navHref(str(item.link), str(item.linktype), routes);
    if (!href) return [];
    // Internal sub-links are bare slugs ("/deluxe-twin-room") that live under their parent ("/rooms").
    const children = (Array.isArray(item.subLinks) ? (item.subLinks as Raw[]) : []).flatMap((c) => {
      const external = str(c.linktype) === "1";
      const childHref = external ? navHref(str(c.link), "1", routes) :`${href === "/" ? "" : href}/${str(c.link).replace(/^\/+/, "")}`;
      return childHref ? [{ label: str(c.title), href: childHref, ...(external ? { external } : {}) }] : [];
    });
    const image = str(item.image);
    return [
      {
        label: str(item.title),
        href,
        ...(str(item.linktype) === "1" ? { external: true } : {}),
        ...(image ? { image } : {}),
        ...(children.length > 0 ? { children } : {}),
      },
    ];
  });
}

export const getMenus = cache(
  async (): Promise<{ header: NavItem[]; drawer: NavItem[]; footer: NavItem[]; mobile: NavItem[] }> => {
    const [menu, pages] = await Promise.all([fetchAPI<Raw[]>("menu"), getArticlePages()]);
    const groups = menu ?? [];
    const routes = new Set([...ROUTES, ...pages.map((p) => p.slug)]);
    const of = (type: number, fb: NavItem[]) => {
      const items = mapNav(groups.find((g) => Number(g.type) === type)?.items, routes);
      return items.length > 0 ? items : fb;
    };
    // No static fallback for the bottom bar: without CMS items it is simply not shown.
    return { header: of(1, quickNav), drawer: of(4, mainNav), footer: of(2, mainNav), mobile: of(3, []) };
  }
);
