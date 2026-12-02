import { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { getBlogs } from "@/lib/data";
import BannerHeader from "@/components/ui/BannerHeader";
import BlogList from "@/components/blog/BlogList";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata("blog", { title: "Blog" }, "/blog");
}

export default async function BlogPage() {
  const posts = await getBlogs();

  return (
    <main id="main-content">
      <BannerHeader title="Blog" subtitle="Stories, Tips & Inspirations" />
      <BlogList posts={posts} />
    </main>
  );
}
