// Small shape-normalizing helpers shared by the per-endpoint files (CMS fields are loosely typed).
// Nothing in here fetches anything.

export type Raw = Record<string, unknown>;

export function str(v: unknown): string {
  return typeof v === "string" ? v : v == null ? "" : String(v);
}

export function num(v: unknown, fallbackValue = 0): number {
  const n = Number(v);
  return Number.isFinite(n) && v !== null && v !== "" ? n : fallbackValue;
}

/** CMS gallery/img entries arrive as either plain URL strings or {url:...} objects. */
export function imageUrl(entry: unknown): string {
  if (typeof entry === "string") return entry;
  if (entry && typeof entry === "object") {
    const obj = entry as Raw;
    return str(obj.url ?? obj.src ?? "");
  }
  return "";
}

/** Main photo (`img`) first, then the gallery - callers use `[0]` as the cover picture. */
export function imageList(raw: Raw): string[] {
  const fromGallery = Array.isArray(raw.gallery_images) ? raw.gallery_images.map(imageUrl) : [];
  const fromImg = Array.isArray(raw.img) ? raw.img.map(imageUrl) : [];
  return [...fromImg, ...fromGallery].filter(Boolean);
}

/** CMS `faq_schema` ([{ q, a }]) as FAQ items; blanks dropped. */
export function faqList(raw: unknown): { question: string; answer: string }[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((f: { q?: unknown; a?: unknown }) => ({ question: stripHtml(str(f?.q)), answer: stripHtml(str(f?.a)) }))
    .filter((f) => f.question && f.answer);
}

export function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#39;|&rsquo;/g, "'")
    .replace(/&quot;|&rdquo;|&ldquo;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

/** `<p>` texts of a CMS rich-text block, tags stripped, empty ones dropped. */
export function paragraphs(html: string): string[] {
  return [...html.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)].map((m) => stripHtml(m[1])).filter(Boolean);
}

export function excerpt(html: string, max = 140): string {
  const text = stripHtml(html);
  return text.length > max ? `${text.slice(0, max).trimEnd()}…` : text;
}

/** The `items` of every group in a CMS "grouped" response, flattened. */
export function groupItems(groups: Raw[] | null, type?: number): Raw[] {
  return (groups ?? [])
    .filter((g) => type === undefined || Number(g.type) === type)
    .flatMap((g) => (Array.isArray(g.items) ? (g.items as Raw[]) : []));
}
