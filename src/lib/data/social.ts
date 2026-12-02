// CMS endpoint: `social` - type 1 = social profiles (with a Font Awesome class in `icon`),
// type 2 = booking platforms / OTAs (with a logo `image`).
import { cache } from "react";
import { fetchAPI } from "@/lib/api";
import { SocialLink } from "@/types/content";
import { Raw, str, groupItems } from "./helpers";

// Font Awesome class names only ("fa-brands fa-facebook-f"); anything else is ignored.
const FA_CLASSES = /^[a-z0-9-]+( [a-z0-9-]+)*$/i;

export const getSocial = cache(async (): Promise<{ social: SocialLink[]; ota: SocialLink[] }> => {
  const groups = await fetchAPI<Raw[]>("social");
  const of = (type: number): SocialLink[] =>
    groupItems(groups, type)
      .map((i) => {
        const icon = str(i.icon).trim();
        return {
          title: str(i.title).trim(),
          url: str(i.url).trim(),
          image: str(i.image).trim(),
          icon: FA_CLASSES.test(icon) ? icon : "",
        };
      })
      // Entries the admin left blank are skipped; the scheme check keeps javascript: URLs out of hrefs.
      .filter((l) => l.title && /^https?:\/\//.test(l.url));
  return { social: of(1), ota: of(2) };
});
