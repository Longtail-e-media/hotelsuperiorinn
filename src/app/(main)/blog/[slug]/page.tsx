import { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { getBlogs, findBlogBySlug } from "@/lib/data";
import { buildBreadcrumbSchema, buildBlogPostingSchema } from "@/lib/schema";
import JsonLd from "@/components/seo/JsonLd";
import BlogDetail from "@/components/blog/BlogDetail";
import Faq from "@/components/ui/Faq";
import { parseSchemaCode } from "@/lib/metadata";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = await getBlogs();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await findBlogBySlug(slug);
  if (!post) return buildMetadata("blog-post", {}, `/blog/${slug}`);
  return buildMetadata(
    "blog-post",
    { title: post.metaTitle || post.title, description: post.metaDescription || post.excerpt, image: post.shareImage || post.image },
    `/blog/${slug}`
  );
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await findBlogBySlug(slug);
  if (!post) notFound();

  const allPosts = await getBlogs();
  const recentPosts = allPosts.filter((p) => p.slug !== slug).slice(0, 3);
  const ld = parseSchemaCode(post.schemaCode);

  return (
    <main id="main-content">
      <JsonLd
        schema={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path: `/blog/${slug}` },
          ]),
          await buildBlogPostingSchema(post, `/blog/${slug}`),
        ]}
      />
      {ld && <JsonLd schema={ld} />}
      <BlogDetail post={post} recentPosts={recentPosts} />
      <Faq items={post.faqs} />
    </main>
  );
}
