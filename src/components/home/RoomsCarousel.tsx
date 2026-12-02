"use client";

import { useRef } from "react";
import Link from "next/link";
import { Carousel, CarouselHandle } from "@/components/ui/Carousel";
import RoomCard from "@/components/ui/RoomCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { Room } from "@/types/content";

// Homepage rooms: heading row with prev/next arrows and a link to the full list, then a swipeable row of cards.
export default function RoomsCarousel({ rooms }: { rooms: Room[] }) {
  const carousel = useRef<CarouselHandle>(null);
  const arrow = "grid size-12 place-items-center rounded-full border border-charcoal/25 text-xl text-charcoal transition hover:border-charcoal hover:bg-charcoal hover:text-white";

  return (
    <section className="pb-20 pt-4 lg:pb-28">
      <div className="wrap">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
          <SectionHeading align="left" sub="Comfortable Accommodation" title="Rooms & Suites" />
          <div className="flex items-center gap-5">
            <Link href="/rooms" className="hidden text-xs font-semibold uppercase tracking-[0.16em] text-brass-text hover:text-charcoal sm:block">
              View all rooms <i className="fa-regular fa-arrow-right ml-1.5" aria-hidden="true" />
            </Link>
            <div className="flex gap-3">
              <button type="button" aria-label="Previous rooms" className={arrow} onClick={() => carousel.current?.prev()}>
                <i className="fa-light fa-angle-left" aria-hidden="true" />
              </button>
              <button type="button" aria-label="Next rooms" className={arrow} onClick={() => carousel.current?.next()}>
                <i className="fa-light fa-angle-right" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
        <Carousel ref={carousel} items={{ 0: 1, 640: 2, 1100: 3 }} margin={24} autoplay={6000}>
          {rooms.map((room) => (
            <RoomCard key={room.slug} room={room} />
          ))}
        </Carousel>
        <div className="mt-10 text-center sm:hidden">
          <Link href="/rooms" className="hs-btn hs-btn-ghost">
            View all rooms
          </Link>
        </div>
      </div>
    </section>
  );
}
