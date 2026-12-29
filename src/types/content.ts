export interface NavChild {
  label: string;
  href: string;
  /** CMS linktype 1: another site, so it opens in a new tab. Absent/false = a page of this site. */
  external?: boolean;
}

export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
  /** Icon URL (only the mobile bottom-bar menu has these). */
  image?: string;
  children?: NavChild[];
}

/** Identity, contact and location of the property, from the CMS `siteregulars` entry (static config fills any gap). */
export interface SiteInfo {
  name: string;
  /** Name without a leading "Hotel", used in the wordmark and short sentences. */
  shortName: string;
  /** Short site description (`brief`); empty when the CMS has none. */
  description: string;
  /** Browser-tab icon URL; empty when the CMS has none. */
  favicon: string;
  /** Header logo image URL (`logo_upload`); empty when the CMS has none, and the text wordmark is used. */
  logo: string;
  /** Fallback photo (`default`) for banners and share images when a page has none of its own. */
  defaultImage: string;
  contact: {
    /** First listed number - the one shown on its own. */
    phone: string;
    phones: string[];
    /** Digits only, for https://wa.me/<number>. */
    whatsapp: string;
    email: string;
  };
  address: {
    /** The CMS address without its trailing country, e.g. "Kumari Marg, Jyatha-27, Thamel Kathmandu". */
    line1: string;
    /** Trailing country of the CMS address ("Nepal"); empty when there is none. */
    country: string;
    mapEmbedUrl: string;
  };
  /** `booking_code` link from the CMS, used as is; "" when the CMS has none. */
  booking: string;
}

/** A social profile or OTA listing from the CMS `social` endpoint. Only entries with a real URL are kept. */
export interface SocialLink {
  title: string;
  url: string;
  /** Logo image URL (OTA platforms); empty for plain social profiles. */
  image: string;
  /** Font Awesome classes, e.g. "fa-brands fa-facebook-f" (the root layout loads FA from a CDN). Empty = none. */
  icon: string;
}

export interface SlideItem {
  title: string;
  subtitle?: string;
  src: string;
  type: "image" | "video";
}

export interface Room {
  slug: string;
  title: string;
  images: string[];
  price: number;
  size: string;
  /** Guests as the CMS words it ("2 Guests"). */
  guests: string;
  /** Maximum guests as a number (for the schema). */
  capacity: number;
  /** Bed set-up as the CMS words it ("1 King Bed"); empty when not set. */
  bed: string;
  summary: string;
  /** Rich-text HTML from the CMS — render with dangerouslySetInnerHTML in a
   *  `.cms-content` wrapper, not as plain paragraphs (it may contain
   *  headings/lists, e.g. check-in/out policy). */
  description: string;
  amenities: string[];
  /** Event-hall capacity per set-up ("Theatre" 120 ...); empty for rooms. */
  seating: { label: string; value: string }[];
}

export interface Facility {
  slug: string;
  title: string;
  images: string[];
  tagline: string;
  summary: string;
  /** Rich-text HTML from the CMS — see Room.description. */
  description: string;
}

export interface Offer {
  slug: string;
  title: string;
  image: string;
  price: number;
  summary: string;
  description: string;
  startDate: string;
  endDate: string;
  featured?: boolean;
}

export interface BlogPost {
  slug: string;
  title: string;
  image: string;
  date: string;
  author: string;
  excerpt: string;
  /** Rich-text HTML from the CMS — see Room.description. */
  content: string;
  metaTitle: string;
  metaDescription: string;
  /** Facebook / WhatsApp / X share image (`fb_img`); falls back to `image`. */
  shareImage: string;
  /** The post's own FAQs and JSON-LD from the CMS. */
  faqs: Faq[];
  schemaCode: string;
}

/** A free-form CMS page (About Us, Experience, ...) from `article_all`, served at /<slug>. */
export interface Article {
  slug: string;
  title: string;
  subtitle: string;
  /** Rich-text HTML from the CMS — see Room.description. */
  content: string;
  /** Page picture (first gallery image, else the social-share image); empty when there is none. */
  image: string;
  metaTitle: string;
  metaDescription: string;
  /** Facebook / WhatsApp / X share image (`fb_img`); falls back to `image`. */
  shareImage: string;
  /** The page's own FAQs and JSON-LD from the CMS. */
  faqs: Faq[];
  schemaCode: string;
}

export interface Testimonial {
  name: string;
  rating: number;
  content: string;
  via?: string;
  /** Reviewer avatar from the CMS; empty when none. */
  image: string;
  /** URL of the original review (CMS `linksrc`); empty when the CMS has none. */
  link: string;
}

export interface NearbyAttraction {
  title: string;
  image: string;
  distance: string;
  description: string;
  /** Google Maps directions link from the CMS; absent/empty = no link. */
  mapUrl?: string;
}

export interface GalleryImage {
  src: string;
  /** CMS gallery group ("Home Page", "Inner Page"). */
  group: string;
  /** The photo's own category (Rooms, Restaurant, ...), used for the filter pills. */
  category: string;
  title: string;
}

export interface Faq {
  question: string;
  answer: string;
}

/** A "why stay with us" highlight — location/experience pitch shown in the
 *  homepage's click-to-switch facilities tabs (distinct from `Facility`,
 *  which backs the standalone /facilities list+detail pages). */
export interface LocationHighlight {
  slug: string;
  eyebrow: string;
  subtitle: string;
  title: string;
  description: string;
  checklist: string[];
  ctaLabel: string;
  ctaHref: string;
  image: string;
}

/** A hotel service/amenity shown in the homepage icon grid (CMS `services`, type 1). */
export interface Amenity {
  slug: string;
  title: string;
  /** Small icon image URL; empty when the CMS entry has none. */
  icon: string;
  /** True when the CMS entry has text, so /facilities/<slug> exists. */
  hasDetail: boolean;
}

/** The homepage intro, taken from the CMS article flagged "homepage". */
export interface HomeAbout {
  title: string;
  paragraphs: string[];
  images: string[];
}

/** Content for the homepage's single scroll-driven diamond reveal (hero
 *  moment). Currently populated from one featured Facilities topic; the
 *  section that follows the reveal pulls the *other* LocationHighlight
 *  items directly (see FacilitiesTabs's `highlights` prop). */
export interface WellnessSection {
  tagline: string;
  headline: string;
}
