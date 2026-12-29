/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { BlogPost } from "@/types/content";
import BannerHeader from "@/components/ui/BannerHeader";
import BlogCard from "@/components/ui/BlogCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { longDate } from "@/lib/format";

// Blog article: banner, post body, and a row of other posts.
export default function BlogDetail({ post, recentPosts }: { post: BlogPost; recentPosts: BlogPost[] }) {
  return (
    <>
      <BannerHeader title={post.title} image={post.image} />
      <section className="py-16 lg:py-24">
        <div className="wrap">
          <article className="mx-auto max-w-[860px]">
            <p className="mb-6 flex flex-wrap gap-x-6 gap-y-1 text-sm text-mute">
              {longDate(post.date) && (
                <span>
                  <i className="fa-light fa-calendar mr-2 text-brass" aria-hidden="true" />
                  {longDate(post.date)}
                </span>
              )}
              {post.author && (
                <span>
                  <i className="fa-light fa-user mr-2 text-brass" aria-hidden="true" />
                  {post.author}
                </span>
              )}
            </p>
            {post.image && <img src={post.image} alt={post.title} className="mb-10 w-full rounded-2xl object-cover shadow-card" />}
            <div className="cms" dangerouslySetInnerHTML={{ __html: post.content }} />
            <Link href="/blog" className="hs-btn mt-10">
              <i className="fa-regular fa-arrow-left" aria-hidden="true" /> Back to Blog
            </Link>
          </article>

        </div>
      </section>

      {recentPosts.length > 0 && (
        <section className="bg-parchment py-20 lg:py-24">
          <div className="wrap">
            <SectionHeading sub="Keep Reading" title="Other Blogs" className="mb-12" />
            <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {recentPosts.map((r) => (
                <BlogCard key={r.slug} post={r} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
