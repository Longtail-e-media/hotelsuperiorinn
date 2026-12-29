import { fetchAPI } from "./api";

// ─────────────────────────────────────────────────────────────────────────────
// API sources
//
// All SEO data comes from two endpoints:
//   `siteregulars` — global defaults: site title/name, social images, favicon,
//                    tracking scripts (GA4, GTM, Clarity, FB Pixel)
//   `schema` and `package` — per-page entries keyed by slug: meta title/keywords/
//                    description, OG image, JSON-LD schema_code, faq_schema
// ─────────────────────────────────────────────────────────────────────────────

/** Raw shape of the `siteregulars` API endpoint. */
interface SiteRegulars {
  sitetitle?: string;
  sitename?: string;
  fav_icon?: string;
  logo_upload?: string;
  fb_img?: string;
  x_img?: string;
  /** Default photo, the fallback for banners and share images. */
  default?: string;
  meta_title?: string;
  site_keywords?: string;
  site_description?: string;
  /** Google Analytics measurement ID, e.g. "G-XXXXXXXXXX" */
  google_analytics_code?: string;
  /** Google Tag Manager ID, e.g. "GTM-XXXXXXX" */
  gtm_code?: string;
  /** Microsoft Clarity project ID, e.g. "x5qzz1n4sh" */
  clarity_code?: string;
  fb_pixel_code?: string;
  schema_code?: string;
  headers?: string;
  google_site_verification?: string;
}

/** One entry of the `schema` API endpoint — per-page SEO + JSON-LD. */
export interface CmsSchemaEntry {
  id?: string;
  title?: string;
  slug?: string;
  schema_code?: string | Record<string, unknown>;
  faq_schema?: { q?: string; a?: string }[];
  image?: string;
  fb_upload?: string;
  meta_title?: string;
  meta_keywords?: string;
  meta_description?: string;
}

async function getSiteRegulars(): Promise<SiteRegulars> {
  try {
    return (await fetchAPI<SiteRegulars>("siteregulars")) ?? {};
  } catch {
    return {};
  }
}

/** One entry of the `package` endpoint (the Rooms / Restaurant / Events sections): the same page-level fields as
 *  `schema`, with the banner and share image under other names. */
type CmsPackage = Omit<CmsSchemaEntry, "image" | "fb_upload"> & { banner_img?: { url?: string }[]; fb_img?: string };

const list = async <T>(endpoint: string): Promise<T[]> => {
  try {
    const data = await fetchAPI<T[]>(endpoint);
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
};

/** Per-page entries (meta, share image, banner, JSON-LD, FAQs) from `schema`, plus the `package` sections in the same shape. */
export async function getSchemaEntries(): Promise<CmsSchemaEntry[]> {
  const [schema, packages] = await Promise.all([list<CmsSchemaEntry>("schema"), list<CmsPackage>("package")]);
  const sections = packages.map(({ banner_img, fb_img, ...rest }) => ({
    ...rest,
    image: banner_img?.find((b) => b.url)?.url,
    fb_upload: fb_img,
  }));
  return [...schema, ...sections];
}

/** First non-empty trimmed string — the CMS returns "" for unset fields. */
export function firstText(...vals: (string | undefined)[]): string | undefined {
  for (const v of vals) {
    const t = v?.trim();
    if (t) return t;
  }
  return undefined;
}

/** Strip leading slash: "/gallery" → "gallery", "/" → "" */
function normaliseSlug(s: string): string {
  return s.replace(/^\//, "");
}

/** `metadata → home_meta`: the homepage's meta, also the default for any page without its own. */
export async function getHomeMeta(): Promise<Pick<CmsSchemaEntry, "meta_title" | "meta_keywords" | "meta_description">> {
  try {
    return (await fetchAPI<{ home_meta?: CmsSchemaEntry }>("metadata"))?.home_meta ?? {};
  } catch {
    return {};
  }
}

/** `siteregulars`: the site-wide share images (Facebook / X), the default for any page without its own. */
export async function getShareImages(): Promise<{ fb_img?: string; x_img?: string }> {
  const { fb_img, x_img, default: fallback } = await getSiteRegulars();
  // The site's `default` photo stands in when no Facebook / X image is set.
  return { fb_img: firstText(fb_img, fallback), x_img: firstText(x_img, fb_img, fallback) };
}

/** `metadata → scripts`: its `google_analytics` field holds whichever id the editor pasted (GTM-… or G-…). */
async function getTrackingScripts(): Promise<{ google_analytics?: string; fb_pixel?: string }> {
  try {
    return (await fetchAPI<{ scripts?: { google_analytics?: string; fb_pixel?: string } }>("metadata"))?.scripts ?? {};
  } catch {
    return {};
  }
}

/** `metadata → scripts.robots`: whether search engines may index / follow the site (both default to yes). */
export async function getRobots(): Promise<{ index: boolean; follow: boolean }> {
  const on = (v: unknown) => v !== false && v !== 0 && v !== "0";
  try {
    const robots = (await fetchAPI<{ scripts?: { robots?: { index?: unknown; follow?: unknown } } }>("metadata"))?.scripts?.robots;
    return { index: on(robots?.index), follow: on(robots?.follow) };
  } catch {
    return { index: true, follow: true };
  }
}

/**
 * Returns the validated tracking IDs from the `siteregulars` and `metadata` APIs,
 * or null per ID when the stored value is not a real ID.
 */
export async function getAnalyticsIds(): Promise<{
  gaId: string | null;
  gtmId: string | null;
  clarityId: string | null;
  fbPixelId: string | null;
  schemaCode: string | null;
}> {
  const [regulars, scripts] = await Promise.all([getSiteRegulars(), getTrackingScripts()]);

  // An id's prefix says what it is, so it works whichever CMS field it was typed into; CMS values may have stray spaces.
  const ids = [regulars.google_analytics_code, regulars.gtm_code, scripts.google_analytics].map((v) => (v ?? "").trim());

  // GA4: "G-XXXXXXXXXX", UA: "UA-XXXXXXXX-X"
  const gaId = ids.find((v) => /^(G-|UA-)\w+/.test(v)) ?? null;

  // GTM: "GTM-XXXXXXX"
  const gtmId = ids.find((v) => /^GTM-\w+/.test(v)) ?? null;

  // Clarity: alphanumeric project ID, e.g. "x5qzz1n4sh"
  const clarityRaw = regulars.clarity_code ?? "";
  const clarityId = /^[a-z0-9]+$/i.test(clarityRaw.trim()) ? clarityRaw.trim() : null;

  // FB Pixel IDs are numeric strings (typically 15–16 digits)
  const fbPixelId =
    [regulars.fb_pixel_code, scripts.fb_pixel].map((v) => (v ?? "").trim()).find((v) => /^\d{10,20}$/.test(v)) ?? null;

  const schemaCode = firstText(regulars.schema_code) ?? null;

  return { gaId, gtmId, clarityId, fbPixelId, schemaCode };
}

// ─────────────────────────────────────────────────────────────────────────────
// CMS Schema API integration (JSON-LD)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * schema_code arrives as a full <script type="application/ld+json">…</script>
 * HTML string. This extracts the JSON inside, fixes trailing commas that
 * the CMS editor sometimes produces, and returns a parsed object.
 */
export function parseSchemaCode(raw: string | Record<string, unknown>): Record<string, unknown> | null {
  if (!raw) return null;

  // Already a parsed object (JSONB from DB)
  if (typeof raw === "object") return raw;

  const str = raw.trim();

  // Extract JSON from between <script> tags
  const match = str.match(/<script[^>]*>([\s\S]*?)<\/script>/i);
  const jsonStr = match ? match[1].trim() : str;

  if (!jsonStr.startsWith("{") && !jsonStr.startsWith("[")) return null;

  // Fix trailing commas before } or ] — common in hand-written CMS JSON
  const cleaned = jsonStr.replace(/,(\s*[}\]])/g, "$1");

  try {
    return JSON.parse(cleaned) as Record<string, unknown>;
  } catch {
    return null;
  }
}

/**
 * Fetches the CMS `schema` endpoint and returns JSON-LD objects.
 *
 * Entries with an empty/null slug are global; entries with a slug belong to
 * that one page. The `scope` selects which set to return:
 *   - "global" → only slug-less entries  (injected once in the root layout)
 *   - "page"   → only entries whose slug matches `currentPath`  (per-page)
 *   - "all"    → both
 *
 * Splitting global vs page lets the layout stay statically renderable: it
 * doesn't need the request path (`headers()`), which would force every route
 * into dynamic rendering. Pages opt into their own schema via
 * <PageSchemas slug="…" />.
 *
 * The API stores slugs without a leading slash ("gallery", "notice"), so both
 * sides are normalised before comparison.
 */
export async function buildCmsSchemas(
  currentPath = "/",
  scope: "all" | "global" | "page" = "all"
): Promise<Record<string, unknown>[]> {
  const entries = await getSchemaEntries();

  const page = normaliseSlug(currentPath); // "" for homepage

  const relevant = entries.filter((entry) => {
    const isGlobal = !entry.slug;
    if (scope === "global") return isGlobal;
    if (scope === "page") return !isGlobal && normaliseSlug(entry.slug!) === page;
    return isGlobal || normaliseSlug(entry.slug!) === page;
  });

  const schemas: Record<string, unknown>[] = [];

  // The backend provides schema_code as a full <script> block.
  for (const entry of relevant) {
    if (!entry.schema_code) continue;
    const parsed = parseSchemaCode(entry.schema_code);
    if (parsed) schemas.push(parsed);
  }

  // `faq_schema` is not rendered: Google wants FAQ markup only for questions shown on the page,
  // and <Faq> already outputs the FAQPage wherever they are shown.

  return schemas;
}
