// CMS endpoint: `article_all` - free-form articles (About, Experience, ...). Other endpoint files
// that need an article (nearby.ts) go through getArticles() so this endpoint is fetched from one place.
import { fetchAPI } from "@/lib/api";
import { Article, HomeAbout } from "@/types/content";
import { Raw, str, imageUrl, stripHtml, paragraphs, faqList } from "./helpers";

export async function getArticles(): Promise<Raw[]> {
  const data = await fetchAPI<Raw[]>("article_all");
  return Array.isArray(data) ? data : [];
}

/** The articles that are pages of their own (/<slug>): every one except the article flagged "homepage",
 *  which is only the homepage intro. A slug the CMS does not have simply 404s - there is no static copy. */
export async function getArticlePages(): Promise<Article[]> {
  return (await getArticles())
    .filter((a) => str(a.slug) && str(a.homepage) !== "1")
    .map((a) => ({
      slug: str(a.slug),
      title: str(a.title),
      subtitle: str(a.subtitle),
      // The CMS editor leaves a blank "<p>&nbsp;</p>" at the top of most articles.
      content: str(a.content).replace(/^(\s*<p>(&nbsp;|\s)*<\/p>)+/i, ""),
      image: (Array.isArray(a.gallery_images) ? imageUrl(a.gallery_images[0]) : "") || str(a.fb_img),
      metaTitle: str(a.meta_title),
      metaDescription: str(a.meta_description),
      shareImage: str(a.fb_img),
      faqs: faqList(a.faq_schema),
      schemaCode: str(a.schema_code),
    }));
}

export async function findArticleBySlug(slug: string): Promise<Article | undefined> {
  return (await getArticlePages()).find((article) => article.slug === slug);
}

/** The homepage intro, taken from the article flagged "homepage". */
export async function getHomeAbout(): Promise<HomeAbout | null> {
  const article = (await getArticles()).find((a) => str(a.homepage) === "1");
  if (!article) return null;
  const html = str(article.content);
  // The legacy markup wraps the heading in <div class="section-title">; fall back to the article title.
  const heading = /class="section-title"[^>]*>([\s\S]*?)<\/div>/i.exec(html)?.[1] ?? "";
  return {
    title: stripHtml(heading) || str(article.title),
    paragraphs: paragraphs(html),
    images: [...html.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/gi)].map((m) => m[1]),
  };
}

/** Raw HTML of the homepage article. The CMS stores it in the theme's own markup (section, grid, images),
 *  so the homepage renders it as-is instead of re-laying it out. */
export async function getHomeAboutHtml(): Promise<string> {
  const article = (await getArticles()).find((a) => str(a.homepage) === "1");
  return article ? str(article.content) : "";
}
