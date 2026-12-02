"use client";

import { useEffect, useRef } from "react";
import lightGallery from "lightgallery";
import lgZoom from "lightgallery/plugins/zoom";
import lgThumbnail from "lightgallery/plugins/thumbnail";
import lgFullscreen from "lightgallery/plugins/fullscreen";
import "lightgallery/css/lightgallery.css";
import "lightgallery/css/lg-zoom.css";
import "lightgallery/css/lg-thumbnail.css";
import "lightgallery/css/lg-fullscreen.css";

// lightGallery in dynamic mode. `index` null = closed; callers keep their own grid/strip and just set the index.
// lightGallery is GPLv3 / commercial: set NEXT_PUBLIC_LIGHTGALLERY_KEY once a commercial licence is bought
// (the fallback key is the evaluation one and only logs a console reminder).
export default function Lightbox({ images, index, onChange }: { images: { src: string; alt: string }[]; index: number | null; onChange: (i: number | null) => void }) {
  const host = useRef<HTMLDivElement>(null);
  const open = index !== null;

  useEffect(() => {
    const el = host.current;
    if (!open || !el) return;
    const gallery = lightGallery(el, {
      dynamic: true,
      dynamicEl: images.map((g) => ({ src: g.src, thumb: g.src, subHtml: `<h4>${g.alt.replace(/[<>&"]/g, "")}</h4>` })),
      plugins: [lgZoom, lgThumbnail, lgFullscreen],
      licenseKey: process.env.NEXT_PUBLIC_LIGHTGALLERY_KEY || "0000-0000-000-0000",
      download: false,
      speed: 450,
      thumbWidth: 90,
      thumbHeight: "64px",
      mobileSettings: { controls: false, showCloseIcon: true },
    });
    el.addEventListener("lgAfterClose", () => onChange(null), { once: true });
    gallery.openGallery(index ?? 0);
    return () => void gallery.destroy();
    // only (re)open when the viewer flips open/closed, not when the photo list or index changes underneath it
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  return <div ref={host} />;
}
