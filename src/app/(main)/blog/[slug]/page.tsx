import { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/metadata";
import { getBlogs, findBlogBySlug } from "@/lib/data";
import { buildBreadcrumbSchema, buildBlogPostingSchema } from "@/lib/schema";
import JsonLd from "@/components/seo/JsonLd";
import BlogDetail from "@/components/blog/BlogDetail";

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
    { title: post.title, description: post.excerpt, image: post.image },
    `/blog/${slug}`
  );
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await findBlogBySlug(slug);
  if (!post) notFound();

  const allPosts = await getBlogs();
  const recentPosts = allPosts.filter((p) => p.slug !== slug).slice(0, 3);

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
      <BlogDetail post={post} recentPosts={recentPosts} />
    </main>
  );
}
