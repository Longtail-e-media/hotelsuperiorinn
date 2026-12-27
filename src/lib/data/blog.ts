// CMS endpoint: `blog` - blog posts.
import { fetchAPI } from "@/lib/api";
import { BlogPost } from "@/types/content";
import { Raw, str, excerpt, faqList } from "./helpers";

function mapBlogPost(raw: Raw): BlogPost {
  const content = str(raw.content);
  return {
    slug: str(raw.slug),
    title: str(raw.title),
    image: str(raw.image) || str(raw.banner_image) || str(raw.fb_img),
    date: str(raw.date),
    author: str(raw.author),
    excerpt: excerpt(content),
    content,
    metaTitle: str(raw.meta_title),
    metaDescription: str(raw.meta_description),
    shareImage: str(raw.fb_img),
    faqs: faqList(raw.faq_schema),
    schemaCode: str(raw.schema_code),
  };
}

export async function getBlogs(): Promise<BlogPost[]> {
  const data = await fetchAPI<Raw[]>("blog");
  return Array.isArray(data) ? data.map(mapBlogPost) : [];
}

export async function findBlogBySlug(slug: string): Promise<BlogPost | undefined> {
  const posts = await getBlogs();
  return posts.find((post) => post.slug === slug);
}
