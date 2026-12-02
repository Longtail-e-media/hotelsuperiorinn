"use client";

import { useEffect, useRef, useState } from "react";

// Circular scroll-progress "back to top" button: the ring fills as the page scrolls.
export default function ScrollTop() {
  const path = useRef<SVGPathElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = path.current;
    if (!el) return;
    const length = el.getTotalLength();
    el.style.strokeDasharray = `${length} ${length}`;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      el.style.strokeDashoffset = String(max > 0 ? length - (window.scrollY * length) / max : length);
      setVisible(window.scrollY > 150);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed bottom-[84px] right-5 z-[15] grid size-12 place-items-center rounded-full bg-white text-brass shadow-lg transition-all duration-300 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <svg className="absolute inset-0 size-full fill-none stroke-brass stroke-[4]" viewBox="-1 -1 102 102" aria-hidden="true">
        <path ref={path} d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98" />
      </svg>
      <i className="fa-light fa-arrow-up" aria-hidden="true" />
    </button>
  );
}
