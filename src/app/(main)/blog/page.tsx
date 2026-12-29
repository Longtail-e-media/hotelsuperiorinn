import { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { getBlogs } from "@/lib/data";
import BannerHeader from "@/components/ui/BannerHeader";
import BlogList from "@/components/blog/BlogList";
import PageSchemas from "@/components/seo/PageSchemas";
import PageFaq from "@/components/seo/PageFaq";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata("blogs", { title: "Blog" }, "/blog");
}

export default async function BlogPage() {
  const posts = await getBlogs();

  return (
    <main id="main-content">
      <PageSchemas slug="blogs" />
      <BannerHeader slug="blogs" title="Blog" subtitle="Stories, Tips & Inspirations" />
      <BlogList posts={posts} />
      <PageFaq slug="blogs" />
    </main>
  );
}
