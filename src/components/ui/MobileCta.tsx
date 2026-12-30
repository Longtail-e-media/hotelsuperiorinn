/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { getMenus } from "@/lib/data";

// Phone-only bar pinned to the bottom, driven by the CMS menu type 3 (icon + title + link per item).
// With no CMS items the bar is not shown.
export default async function MobileCta() {
  const { mobile } = await getMenus();
  if (mobile.length === 0) return null;
  return (
    <nav
      aria-label="Quick actions"
      style={{ gridTemplateColumns: `repeat(${mobile.length}, minmax(0, 1fr))` }}
      className="fixed inset-x-0 bottom-0 z-[60] grid gap-2 bg-white/95 px-2.5 pb-[calc(8px+env(safe-area-inset-bottom))] pt-2 shadow-[0_-10px_30px_rgb(0_0_0/0.14)] backdrop-blur-md lg:hidden"
    >
      {mobile.map((item) => {
        const cls = "flex h-11 items-center justify-center gap-2 rounded-full border border-charcoal/25 text-sm font-semibold text-charcoal";
        const inner = (
          <>
            {item.image && <img src={item.image} alt="" className="size-5 object-contain" />}
            {item.label}
          </>
        );
        return item.external ? (
          <a key={item.href + item.label} href={item.href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>
        ) : (
          <Link key={item.href + item.label} href={item.href} className={cls}>{inner}</Link>
        );
      })}
    </nav>
  );
}
