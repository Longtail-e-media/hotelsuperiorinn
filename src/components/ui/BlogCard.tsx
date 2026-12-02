/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { BlogPost } from "@/types/content";
import { dayOf, monthYearOf } from "@/lib/format";

export default function BlogCard({ post, truncate = 120 }: { post: BlogPost; truncate?: number }) {
  const href = `/blog/${post.slug}`;
  const day = dayOf(post.date);
  const text = post.excerpt.length > truncate ? `${post.excerpt.slice(0, truncate).trimEnd()}…` : post.excerpt;
  return (
    <article className="reveal group flex h-full flex-col overflow-hidden rounded-[18px] bg-white shadow-card transition-[transform,box-shadow] duration-500 hover:shadow-lift hover:[transform:translateY(-6px)]">
      <div className="relative aspect-[16/10] overflow-hidden bg-parchment">
        <Link href={href} tabIndex={-1} aria-hidden="true">
          {post.image && <img src={post.image} alt="" loading="lazy" className="size-full object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.07]" />}
        </Link>
        {day && (
          <div className="pointer-events-none absolute left-4 top-4 rounded-xl bg-charcoal px-3.5 py-2 text-center text-[11px] font-semibold uppercase leading-tight tracking-wider text-white">
            <span className="block font-heading text-2xl font-semibold leading-none text-brass">{day}</span>
            {monthYearOf(post.date)}
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-7">
        <h3 className="mb-3 font-heading text-2xl font-semibold leading-tight text-ink">
          <Link href={href} className="transition-colors hover:text-brass-text">
            {post.title}
          </Link>
        </h3>
        <p className="mb-5 leading-[1.75]">{text}</p>
        <Link href={href} className="mt-auto text-xs font-semibold uppercase tracking-[0.14em] text-brass-text">
          Read More <i className="fa-regular fa-arrow-right ml-1.5 transition-[margin] duration-300 group-hover:ml-3" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
