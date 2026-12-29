import { NavItem } from "@/types/content";

/**
 * ============================================================================
 *  SITE CONFIG — the single source of truth for this property's identity.
 *  Metadata, JSON-LD schema, robots, sitemap, and footer/contact UI all read
 *  from here.
 *
 *  Name, contact, address, booking, menus and social links come live from the CMS
 *  (`siteregulars`, `menu`, `social` — see getSiteInfo/getMenus/getSocial in
 *  src/lib/data/). Only what the CMS has no field for lives here: locale, schema
 *  type, business facts, and the fallback menus.
 * ============================================================================
 */

/** Canonical public origin (no trailing slash). Driven by env so staging/prod
 *  differ without code edits; the literal below is only a build-time fallback. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.hotelsuperiorinn.com"
).replace(/\/$/, "");

/** Where the CMS's PHP form handlers live (enquery_mail_contact.php, booking_mail.php, ...): the CMS root, i.e. the
 *  API URL without its /api/v1. They verify the reCAPTCHA token server-side, so the site key must belong to the
 *  same key pair as the secret the CMS holds. */
export const FORMS_URL = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/api\/v1\/?$/, "");

export const site = {
  locale: "en_US",
  /** Schema.org @type(s) describing the business. */
  schemaType: ["Hotel", "LodgingBusiness"] as readonly string[],
} as const;

/** Operational facts surfaced in LodgingBusiness structured data. */
export const business = {
  priceRange: "$$",
  currency: "USD",
  checkinTime: "14:00",
  checkoutTime: "12:00",
  amenities: ["Free Wi-Fi", "Restaurant", "Room Service", "24-Hour Front Desk"],
  /**
   * Aggregate review rating for rich results.
   * ⚠ Only set this once it reflects REAL, visible reviews — fabricated or
   *   unverifiable ratings risk a structured-data manual action from Google.
   *   Real Tripadvisor/Booking.com reviews now exist (see getTestimonials),
   *   but an aggregate figure needs the true rating/count from those
   *   platforms, not a count of testimonial entries — left unset.
   */
  aggregateRating: null as {
    ratingValue: string;
    reviewCount: string;
    bestRating: string;
    worstRating: string;
  } | null,
};

// Fallback menus, used only when the CMS `menu` endpoint is unreachable or empty (see getMenus).
export const quickNav: NavItem[] = [
  { label: "Rooms", href: "/rooms" },
  { label: "Facilities", href: "/facilities" },
  { label: "Offers", href: "/offers" },
  { label: "Gallery", href: "/gallery" },
];

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "The Hotel", href: "/about" },
  {
    label: "Rooms",
    href: "/rooms",
    children: [
      { label: "Deluxe Twin Room", href: "/rooms/deluxe-twin-room" },
      { label: "Deluxe Triple Room", href: "/rooms/deluxe-triple-room" },
      { label: "Superior Deluxe Room", href: "/rooms/superior-deluxe-room" },
      { label: "Deluxe Family Room", href: "/rooms/deluxe-family-room" },
    ],
  },
  { label: "Facilities", href: "/facilities" },
  { label: "Offers", href: "/offers" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];
