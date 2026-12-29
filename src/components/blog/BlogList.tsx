import { BlogPost } from "@/types/content";
import BlogCard from "@/components/ui/BlogCard";

// Blog index: every post gets the same card (no pagination: the CMS returns every post and a hotel blog is short).
export default function BlogList({ posts }: { posts: BlogPost[] }) {
  return (
    <section className="py-20 lg:py-28">
      <div className="wrap">
        {posts.length === 0 && <p className="text-center">No posts yet.</p>}
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
