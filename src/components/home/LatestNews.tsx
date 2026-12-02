import Link from "next/link";
import { getBlogs } from "@/lib/data";
import BlogCard from "@/components/ui/BlogCard";
import SectionHeading from "@/components/ui/SectionHeading";

export default async function LatestNews() {
  const posts = (await getBlogs()).slice(0, 3);
  if (posts.length === 0) return null;

  return (
    <section className="py-20 lg:py-28">
      <div className="wrap">
        <SectionHeading sub="Latest Stories" title="From Our Blog" className="mb-12" />
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <BlogCard key={post.slug} post={post} truncate={100} />
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link href="/blog" className="hs-btn">
            View All Posts
          </Link>
        </div>
      </div>
    </section>
  );
}
