/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { BlogPost } from "@/types/content";
import BannerHeader from "@/components/ui/BannerHeader";
import { longDate, shortDateYear } from "@/lib/format";

// Blog article: banner, post body, and a sticky list of other posts.
export default function BlogDetail({ post, recentPosts }: { post: BlogPost; recentPosts: BlogPost[] }) {
  return (
    <>
      <BannerHeader title={post.title} image={post.image} />
      <section className="py-16 lg:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <article className="lg:col-span-8">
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

          <aside className="lg:col-span-4">
            <div className="rounded-2xl border border-sand-soft bg-parchment p-7 lg:sticky lg:top-28">
              <h2 className="mb-5 font-heading text-2xl font-semibold text-ink">Other Posts</h2>
              <ul className="grid gap-5">
                {recentPosts.map((r) => (
                  <li key={r.slug} className="flex gap-4">
                    {r.image && <img src={r.image} alt="" className="size-[72px] shrink-0 rounded-lg object-cover" />}
                    <div>
                      <h3 className="font-heading text-lg font-semibold leading-snug text-ink">
                        <Link href={`/blog/${r.slug}`} className="transition-colors hover:text-brass-text">
                          {r.title}
                        </Link>
                      </h3>
                      {shortDateYear(r.date) && (
                        <span className="text-[13px]">
                          <i className="fa-light fa-calendar mr-1.5 text-brass" aria-hidden="true" />
                          {shortDateYear(r.date)}
                        </span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
