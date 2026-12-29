// The package-based sections of the site. Rooms, Events and Restaurant all work the same way: a CMS `package`
// (page banner, title, share image, meta, schema, FAQs, intro text) whose entries come from `subpackage`.
// To add one, add it here, then create `app/(main)/<slug>/page.tsx` and `[slug]/page.tsx` like the events ones.
export interface Section {
  /** CMS `package` slug; also the route (`/<slug>`) and the key of its `schema`/`package` page entry. */
  slug: string;
  title: string;
  /** Small label above the list heading. */
  sub: string;
  /** One entry, singular ("room"). */
  one: string;
  /** Heading of the "other entries" block on a detail page. */
  other: string;
  /** Show the booking-engine "Check Availability" button (rooms only). */
  booking: boolean;
  /** Price is per night (rooms), otherwise just "From $x". */
  perNight: boolean;
  /** Intro under the list heading when the CMS package has no description of its own. */
  intro?: (count: number) => string;
  /** Call-to-action strip at the bottom of the list page. */
  help: { title: string; text: string };
}

export const SECTIONS = {
  rooms: {
    slug: "rooms",
    title: "Rooms & Suites",
    sub: "Stay With Us",
    one: "room",
    other: "Other Rooms",
    booking: true,
    perNight: true,
    intro: (n) =>
      `${n} thoughtfully designed room ${n === 1 ? "type" : "types"}, each with free Wi-Fi, comfortable bedding and friendly service, a few steps from everything Thamel has to offer.`,
    help: { title: "Not sure which room suits you?", text: "Tell us your dates and group size and we'll recommend the best fit." },
  },
  events: {
    slug: "events",
    title: "Events",
    sub: "Celebrate With Us",
    one: "venue",
    other: "Other Venues",
    booking: false,
    perNight: false,
    help: { title: "Planning an event?", text: "Tell us the date and the number of guests and we'll prepare a plan for you." },
  },
  restaurant: {
    slug: "restaurant",
    title: "Restaurant",
    sub: "Dine With Us",
    one: "menu",
    other: "Other Menus",
    booking: false,
    perNight: false,
    help: { title: "Want to reserve a table?", text: "Call or message us and we'll arrange it." },
  },
} satisfies Record<string, Section>;
