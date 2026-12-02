import { NavItem } from "@/types/content";

/**
 * ============================================================================
 *  SITE CONFIG — the single source of truth for this property's identity.
 *  Metadata, JSON-LD schema, robots, sitemap, and footer/contact UI all read
 *  from here.
 *
 *  Name, contact, address, menus and social links now come live from the CMS
 *  (`siteregulars`, `menu`, `social` — see getSiteInfo/getMenus/getSocial in
 *  src/lib/data/siteregulars.ts, menu.ts, social.ts). The values below are only the FALLBACK used when the CMS
 *  is unreachable or a field is empty, plus the things the CMS has no field
 *  for (SEO copy, schema type, business facts).
 * ============================================================================
 */

/** Canonical public origin (no trailing slash). Driven by env so staging/prod
 *  differ without code edits; the literal below is only a build-time fallback. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.hotelsuperiorinn.com"
).replace(/\/$/, "");

export const site = {
  name: "Hotel Superior Inn",
  shortName: "Superior Inn",
  /** Appended to the (CMS) name to form the default page title. */
  tagline: "Comfortable Stays, Warm Hospitality",
  description:
    "Hotel Superior Inn offers comfortable rooms, attentive service, and easy access to everything nearby. Book your stay with us today.",
  keywords: "Hotel Superior Inn, hotel, accommodation, rooms, comfortable stay",
  locale: "en_US",
  /** Schema.org @type(s) describing the business. */
  schemaType: ["Hotel", "LodgingBusiness"] as readonly string[],
} as const;

export const contact = {
  /** Human-readable, shown in the UI. */
  phone: "+977 9851409770",
  phones: ["+977 9851409770"],
  /** Digits only, for https://wa.me/<number>. */
  whatsapp: "9779851409770",
  email: "info@hotelsuperiorinn.com",
};

/** Physical location — feeds PostalAddress JSON-LD. The CMS holds one free-text address, so
 *  city/region/postal code stay here and only line1 + country are overridden from it. */
export const address = {
  line1: "Kumari Marg, Jyatha-27, Thamel",
  city: "Kathmandu",
  region: "Bagmati Province",
  postalCode: "",
  /** ISO 3166-1 alpha-2. */
  country: "NP",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.09600005249!2d85.30874057525405!3d27.714322076178558!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb18fd044c7003%3A0x5cc5047ff9f2f160!2sThamel%20Marg%2C%20Kathmandu%2044600!5e0!3m2!1sen!2snp!4v1783495423205!5m2!1sen!2snp",
  /** Set once known — omitted from JSON-LD GeoCoordinates while null. */
  geo: null as { latitude: number; longitude: number } | null,
};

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

export const links = {
  /** Booking-engine page on the PHP backend. It loads Rojai's script, which reads `hotel_code`,
   *  `hotel_check_in` and `hotel_check_out` from the URL. The old siteregulars.booking_code value
   *  (.../hotelsuperiorinn/result.php) returns 404 - the page lives under /backend/. */
  bookingEngine: "https://www.mayurstay.com/hotelsuperiorinn/backend/result.php",
  /** metadata.booking.hotel_code - sent as a hidden field because a GET form drops any ?query in `action`. */
  hotelCode: "VPiOy21",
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
