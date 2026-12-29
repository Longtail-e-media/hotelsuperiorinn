"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const pad = (n: number) => String(n).padStart(2, "0");
const iso = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; // local time
const parse = (v: string) => new Date(`${v}T00:00:00`);
const addDays = (v: string, n: number) => {
  const d = parse(v);
  d.setDate(d.getDate() + n);
  return iso(d);
};
const nights = (a: string, b: string) => Math.round((+parse(b) - +parse(a)) / 864e5);
const label = (v: string) => (v ? parse(v).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" }) : "Select date");
const monthTitle = (first: Date) => first.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

type Pick = "in" | "out";

function Month({
  first, today, checkIn, checkOut, hover, onPick, onHover,
}: {
  first: Date; today: string; checkIn: string; checkOut: string; hover: string;
  onPick: (v: string) => void; onHover: (v: string) => void;
}) {
  const lead = (first.getDay() + 6) % 7; // Monday-first grid
  const count = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  const end = hover > checkIn ? hover : checkOut; // hovering previews the range
  return (
    <div>
      <div className="mb-2.5 text-center font-heading text-[22px] font-semibold text-ink">{monthTitle(first)}</div>
      <div className="grid grid-cols-7 gap-y-0.5" role="grid" aria-label={monthTitle(first)}>
        {WEEKDAYS.map((w) => (
          <span key={w} className="py-1.5 text-center text-[11px] font-semibold tracking-wider text-[#999]" aria-hidden="true">
            {w}
          </span>
        ))}
        {Array.from({ length: lead }, (_, i) => <span key={`b${i}`} />)}
        {Array.from({ length: count }, (_, i) => {
          const v = iso(new Date(first.getFullYear(), first.getMonth(), i + 1));
          const edge = v === checkIn || v === end;
          const inRange = checkIn && end && v > checkIn && v < end;
          return (
            <button
              key={v}
              type="button"
              disabled={v < today}
              aria-pressed={edge}
              aria-label={label(v)}
              onClick={() => onPick(v)}
              onMouseEnter={() => onHover(v)}
              className={`relative h-10 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:text-[#c4c4c4] disabled:line-through ${
                edge
                  ? "rounded-full bg-charcoal font-semibold text-white"
                  : inRange
                    ? "bg-brass/15 text-[#222]"
                    : "rounded-full text-[#222] hover:bg-brass/20 disabled:hover:bg-transparent"
              }`}
            >
              {i + 1}
              {v === today && <span className={`absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full ${edge ? "bg-white" : "bg-brass"}`} />}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// Booking bar with a custom two-month range calendar instead of native date inputs.
// Submit opens the CMS `booking_code` link in a new tab with hotel_check_in / hotel_check_out added.
export default function BookingBar({ booking }: { booking: string }) {
  // The visitor's "today" (the server's can differ): "" while rendering on the server, real date in the browser.
  const today = useSyncExternalStore(
    () => () => {},
    () => iso(new Date()),
    () => ""
  );
  // Until the visitor picks a date the fields follow today / tomorrow.
  const [pickedIn, setCheckIn] = useState("");
  const [pickedOut, setCheckOut] = useState("");
  const [open, setOpen] = useState<Pick | null>(null);
  const [offset, setOffset] = useState(0); // months shown, relative to the check-in month
  const [hover, setHover] = useState("");
  const wrap = useRef<HTMLDivElement>(null);
  const checkIn = pickedIn || today;
  const checkOut = pickedOut || (today ? addDays(today, 1) : "");

  useEffect(() => {
    if (!open) return;
    const away = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !wrap.current?.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("mousedown", away);
    document.addEventListener("keydown", away);
    return () => {
      document.removeEventListener("mousedown", away);
      document.removeEventListener("keydown", away);
    };
  }, [open]);

  const show = (which: Pick) => {
    setOpen(which);
    setOffset(0);
    setHover("");
  };

  const pick = (v: string) => {
    if (open === "in" || v <= checkIn) {
      setCheckIn(v);
      if (checkOut <= v) setCheckOut(addDays(v, 1));
      setOpen("out");
    } else {
      setCheckOut(v);
      setOpen(null);
    }
    setHover("");
  };

  // Open the CMS booking link with the chosen dates added.
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = new URL(booking);
    url.searchParams.set("hotel_check_in", checkIn);
    url.searchParams.set("hotel_check_out", checkOut);
    window.open(url, "_blank");
  };

  const base = checkIn ? parse(checkIn) : new Date();
  const firstOf = (n: number) => new Date(base.getFullYear(), base.getMonth() + offset + n, 1);
  const canGoBack = !today || firstOf(0) > new Date(parse(today).getFullYear(), parse(today).getMonth(), 1);
  const nightCount = checkIn && checkOut && checkOut > checkIn ? nights(checkIn, checkOut) : 0;
  const navBtn = "grid size-[38px] place-items-center rounded-full border border-sand-soft bg-white text-charcoal transition hover:bg-charcoal hover:text-white disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-white disabled:hover:text-charcoal";

  return (
    <div id="booking" className="relative z-20 -mt-14 scroll-mt-24 px-4 pb-7 lg:absolute lg:inset-x-0 lg:bottom-9 lg:mt-0 lg:pb-0">
      <div ref={wrap} className="relative mx-auto w-full max-w-[980px] rounded-[20px] bg-white p-3 shadow-[0_34px_70px_-22px_rgb(0_0_0/0.5)]">
        <form onSubmit={submit} className="flex flex-wrap gap-2 md:flex-nowrap md:gap-3">
          {(["in", "out"] as const).map((which) => (
            <button
              key={which}
              type="button"
              aria-haspopup="dialog"
              aria-expanded={open === which}
              onClick={() => (open === which ? setOpen(null) : show(which))}
              className={`min-w-0 flex-[1_1_calc(50%-4px)] rounded-xl border bg-parchment text-left transition hover:border-brass hover:ring-[3px] hover:ring-brass/20 md:flex-1 ${
                open === which ? "border-brass ring-[3px] ring-brass/20" : "border-sand-soft"
              }`}
            >
              <span className="block px-4 pt-3 text-[11px] font-semibold uppercase leading-none tracking-[0.16em] text-brass-deep">
                {which === "in" ? "Check in" : "Check out"}
              </span>
              <span className="flex items-center gap-2.5 px-4 pb-3 pt-2 text-[15px] font-medium text-[#222] md:text-base">
                <i className="fa-light fa-calendar-days text-base text-brass" aria-hidden="true" />
                {label(which === "in" ? checkIn : checkOut)}
              </span>
            </button>
          ))}
          <button
            type="submit"
            className="min-h-[58px] basis-full rounded-xl bg-charcoal text-[15px] font-semibold tracking-wide text-white transition-colors hover:bg-brass md:basis-[230px] md:flex-none"
          >
            Check Availability
          </button>
        </form>

        {open && (
          <div
            role="dialog"
            aria-label={open === "in" ? "Choose check-in date" : "Choose check-out date"}
            className="absolute inset-x-0 bottom-[calc(100%+14px)] z-[60] mx-auto w-[min(740px,100%)] animate-pop rounded-[20px] bg-white px-[26px] pb-[18px] pt-5 shadow-[0_30px_70px_-20px_rgb(0_0_0/0.55)] max-md:fixed max-md:inset-x-3 max-md:bottom-[84px] max-md:w-auto max-md:max-h-[calc(100svh-110px)] max-md:overflow-y-auto max-md:px-4 max-md:pb-3.5 max-md:pt-4"
          >
            <div className="mb-3.5 flex items-center justify-between">
              <button type="button" className={navBtn} aria-label="Previous month" disabled={!canGoBack} onClick={() => setOffset(offset - 1)}>
                <i className="fa-regular fa-chevron-left" aria-hidden="true" />
              </button>
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-brass-deep max-md:text-[11px]">
                {open === "in" ? "Select your check-in date" : "Now select your check-out date"}
              </span>
              <button type="button" className={navBtn} aria-label="Next month" onClick={() => setOffset(offset + 1)}>
                <i className="fa-regular fa-chevron-right" aria-hidden="true" />
              </button>
            </div>
            <div className="grid gap-9 md:grid-cols-2">
              <Month first={firstOf(0)} today={today} checkIn={checkIn} checkOut={checkOut} hover={open === "out" ? hover : ""} onPick={pick} onHover={setHover} />
              <div className="max-md:hidden">
                <Month first={firstOf(1)} today={today} checkIn={checkIn} checkOut={checkOut} hover={open === "out" ? hover : ""} onPick={pick} onHover={setHover} />
              </div>
            </div>
            <div className="mt-3.5 flex items-center justify-between border-t border-dashed border-brass/45 pt-3.5 text-sm font-semibold text-mute">
              <span>{nightCount > 0 ? `${nightCount} night${nightCount === 1 ? "" : "s"}` : ""}</span>
              <button type="button" onClick={() => setOpen(null)} className="rounded-full bg-brass px-[26px] py-2.5 text-sm font-semibold text-white transition-colors hover:bg-charcoal">
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
