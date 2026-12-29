"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NavChild, NavItem } from "@/types/content";

function NavAnchor({ item, className, onClick }: { item: NavChild; className?: string; onClick?: () => void }) {
  return item.external ? (
    <a href={item.href} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>
      {item.label}
    </a>
  ) : (
    <Link href={item.href} className={className} onClick={onClick}>
      {item.label}
    </Link>
  );
}

// Site header. Desktop: transparent over the hero, frosted white once the page scrolls (with a thin reading-progress
// line), dropdowns open on hover. Phone: white bar and a slide-down menu, the first tap on "Rooms" opens its submenu.
export default function NavbarClient({ name, logo, nav, booking }: { name: string; logo: string; nav: NavItem[]; booking: string }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState("");
  const [shut, setShut] = useState(false); // desktop dropdown hidden after a click, until the pointer re-enters
  const progress = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current) progress.current.style.transform = `scaleX(${max > 0 ? Math.min(window.scrollY / max, 1) : 0})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => {
    setOpen(false);
    setDropdown("");
    setShut(true);
    (document.activeElement as HTMLElement | null)?.blur(); // otherwise :focus-within keeps the dropdown open
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));
  // Desktop: white text over the hero until the page scrolls.
  const onDark = !scrolled;
  const link = (active: boolean) =>
    `relative block whitespace-nowrap px-3.5 py-3.5 font-body text-[13px] font-semibold uppercase tracking-[0.14em] lg:px-2.5 xl:px-4 xl:tracking-[0.16em] transition-colors lg:py-2.5 lg:after:absolute lg:after:inset-x-2.5 xl:after:inset-x-4 lg:after:bottom-0.5 lg:after:h-0.5 lg:after:origin-center lg:after:bg-brass lg:after:transition-transform lg:after:duration-300 ${
      active
        ? `${onDark ? "lg:text-brass" : ""} text-brass-text max-lg:bg-linen lg:after:scale-x-100`
        : `text-[#222] lg:after:scale-x-0 lg:hover:after:scale-x-100 ${
            onDark ? "lg:text-white lg:[text-shadow:0_1px_12px_rgb(0_0_0/0.4)] lg:hover:text-brass" : "hover:text-brass-text"
          }`
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 max-lg:bg-white max-lg:shadow-sm ${
        scrolled ? "bg-white/90 shadow-[0_8px_30px_-12px_rgb(0_0_0/0.25)] backdrop-blur-md" : "lg:bg-gradient-to-b lg:from-black/60 lg:to-transparent"
      }`}
    >
      <nav className={`flex h-[72px] items-center justify-between gap-4 px-5 transition-all duration-300 lg:h-auto lg:px-6 xl:gap-5 xl:px-10 ${scrolled ? "lg:py-1.5" : "lg:py-3"}`} aria-label="Main">
        <Link href="/" onClick={close} className="shrink-0">
          {logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={logo}
              alt={name}
              className={`h-14 w-auto transition-all duration-300 ${scrolled ? "lg:h-[68px]" : "lg:h-[92px] lg:brightness-0 lg:invert"}`}
            />
          ) : (
            <span className="font-heading text-2xl font-semibold">{name}</span>
          )}
        </Link>

        <button
          type="button"
          aria-controls="navbar"
          aria-expanded={open}
          aria-label="Toggle navigation"
          onClick={() => setOpen(!open)}
          className="grid size-11 place-items-center rounded-lg bg-charcoal text-xl text-white lg:hidden"
        >
          <i className={`fa-light ${open ? "fa-xmark" : "fa-bars"}`} aria-hidden="true" />
        </button>

        <div
          id="navbar"
          className={`absolute inset-x-0 top-full max-h-[calc(100svh-72px)] overflow-y-auto border-t border-black/5 bg-white px-5 pb-6 pt-2 shadow-xl lg:static lg:max-h-none lg:flex-1 lg:items-center lg:justify-between lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none ${
            open ? "block animate-pop" : "hidden"
          } lg:flex`}
        >
          <ul className="flex flex-col lg:mx-auto lg:flex-row lg:items-center">
            {nav.map((item) =>
              item.children?.length ? (
                <li key={item.href} className="group relative" onMouseEnter={() => setShut(false)}>
                  <Link
                    href={item.href}
                    aria-expanded={dropdown === item.href}
                    className={link(isActive(item.href))}
                    onClick={(e) => {
                      // Phone menu: the first tap opens the submenu; desktop just navigates.
                      if (window.innerWidth < 1024 && dropdown !== item.href) {
                        e.preventDefault();
                        setDropdown(item.href);
                      } else {
                        close();
                      }
                    }}
                  >
                    {item.label}{" "}
                    <i
                      className={`fa-light fa-angle-down ml-1 text-sm transition-transform duration-300 lg:group-hover:rotate-180 ${dropdown === item.href ? "rotate-180" : ""}`}
                      aria-hidden="true"
                    />
                  </Link>
                  <ul
                    className={`pl-3 lg:absolute lg:left-1/2 lg:top-full lg:block lg:min-w-[250px] lg:-translate-x-1/2 lg:translate-y-2 lg:rounded-2xl lg:bg-white lg:py-2.5 lg:pl-0 lg:opacity-0 lg:shadow-[0_30px_60px_-20px_rgb(0_0_0/0.35)] lg:invisible lg:transition-all lg:duration-200 lg:group-focus-within:visible lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100 lg:group-hover:visible lg:group-hover:translate-y-0 lg:group-hover:opacity-100 ${
                      dropdown === item.href ? "block" : "hidden"
                    } ${shut ? "lg:!invisible lg:!opacity-0" : ""}`}
                  >
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <NavAnchor
                          item={child}
                          onClick={close}
                          className="block px-4 py-2.5 text-[15px] text-[#333] transition-all duration-200 hover:bg-linen hover:pl-6 hover:text-brass-text lg:px-6 lg:hover:pl-8"
                        />
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={item.href}>
                  <NavAnchor item={item} className={link(isActive(item.href))} onClick={close} />
                </li>
              )
            )}
          </ul>

          <Link
            href={booking}
            target={booking ? "_blank" : undefined}
            rel={booking ? "noopener noreferrer" : undefined}
            onClick={close}
            className="hs-btn !border-brass !bg-brass !px-6 !py-2.5 !text-[12px] !leading-5 uppercase tracking-[0.16em] whitespace-nowrap hover:!border-charcoal hover:!bg-charcoal max-lg:hidden lg:shrink-0"
          >
            Book Now
          </Link>
        </div>
      </nav>
      <span ref={progress} className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-brass max-lg:hidden" aria-hidden="true" />
    </header>
  );
}
