"use client";

import { useRef } from "react";
import RoomListCard from "@/components/rooms/RoomListCard";
import { Room } from "@/types/content";
import { Carousel, CarouselHandle } from "@/components/ui/Carousel";
import SectionHeading from "@/components/ui/SectionHeading";

// Static classes so Tailwind sees them.
const COLS = ["", "", "lg:grid-cols-2", "lg:grid-cols-3"];

// "Other rooms" on the room page: up to 3 sit in a grid, more than 3 become a slider.
export default function OtherRooms({ rooms, booking, heading, base }: { rooms: Room[]; booking: string; heading: string; base: string }) {
  const carousel = useRef<CarouselHandle>(null);
  if (rooms.length === 0) return null;
  const arrow = "grid size-12 place-items-center rounded-full border border-charcoal/25 text-xl text-charcoal transition hover:border-charcoal hover:bg-charcoal hover:text-white";
  const cards = rooms.map((r) => <RoomListCard key={r.slug} room={r} booking={booking} base={base} />);

  return (
    <section className="bg-parchment py-20 lg:py-24">
      <div className="wrap">
        {rooms.length > 3 ? (
          <>
            <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
              <SectionHeading align="left" sub="Keep Exploring" title={heading} />
              <div className="flex gap-3">
                <button type="button" aria-label="Previous rooms" className={arrow} onClick={() => carousel.current?.prev()}>
                  <i className="fa-light fa-angle-left" aria-hidden="true" />
                </button>
                <button type="button" aria-label="Next rooms" className={arrow} onClick={() => carousel.current?.next()}>
                  <i className="fa-light fa-angle-right" aria-hidden="true" />
                </button>
              </div>
            </div>
            <Carousel ref={carousel} items={{ 0: 1, 768: 2, 1100: 3 }} margin={28}>
              {cards}
            </Carousel>
          </>
        ) : (
          <>
            <SectionHeading sub="Keep Exploring" title={heading} className="mb-12" />
            <div className={`grid gap-7 ${COLS[rooms.length]}`}>{cards}</div>
          </>
        )}
      </div>
    </section>
  );
}
