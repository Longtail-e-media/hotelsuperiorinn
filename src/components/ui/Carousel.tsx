"use client";

import { Children, ReactNode, forwardRef, useImperativeHandle, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/effect-fade";

export interface CarouselHandle {
  prev: () => void;
  next: () => void;
}

function Dots({ count, selected, onDot, className = "" }: { count: number; selected: number; onDot: (i: number) => void; className?: string }) {
  if (count < 2) return null;
  return (
    <div className={`flex justify-center ${className}`}>
      {Array.from({ length: count }, (_, i) => (
        <button key={i} type="button" aria-label={`Go to slide ${i + 1}`} aria-current={i === selected} onClick={() => onDot(i)} className="group p-1.5">
          <span
            className={`block h-2.5 rounded-full transition-all duration-300 ${
              i === selected ? "w-7 bg-brass" : "w-2.5 bg-white/40 group-hover:bg-white/70"
            }`}
          />
        </button>
      ))}
    </div>
  );
}

interface CarouselProps {
  children: ReactNode;
  /** Slides per view by minimum viewport width, e.g. { 0: 1, 1000: 3 }. */
  items?: Record<number, number>;
  /** Gap between slides in px. */
  margin?: number;
  /** Milliseconds between slides; 0 = no autoplay. */
  autoplay?: number;
  /** Dots under the slides (styled for dark backgrounds). */
  dots?: boolean;
  className?: string;
}

/** Sliding multi-item carousel (rooms, testimonials, gallery strip). */
export const Carousel = forwardRef<CarouselHandle, CarouselProps>(function Carousel(
  { children, items = { 0: 1 }, margin = 20, autoplay = 0, dots = false, className = "" },
  ref
) {
  const slides = Children.toArray(children);
  const swiper = useRef<SwiperType | null>(null);
  const [selected, setSelected] = useState(0);
  const maxPerView = Math.max(...Object.values(items));
  const loop = slides.length > maxPerView; // Swiper needs spare slides to loop
  const breakpoints = Object.fromEntries(Object.entries(items).map(([w, n]) => [w, { slidesPerView: n }]));

  useImperativeHandle(ref, () => ({ prev: () => swiper.current?.slidePrev(), next: () => swiper.current?.slideNext() }), []);

  return (
    <div className={className}>
      {/* bottom padding + negative margin keep card shadows from being clipped by the slider's overflow */}
      <Swiper
        modules={[Autoplay]}
        loop={loop}
        spaceBetween={margin}
        slidesPerView={items[0] ?? 1}
        breakpoints={breakpoints}
        autoplay={autoplay ? { delay: autoplay, disableOnInteraction: false, pauseOnMouseEnter: true } : false}
        onSwiper={(s) => (swiper.current = s)}
        onSlideChange={(s) => setSelected(s.realIndex)}
        className="!-mb-14 !pb-14"
      >
        {slides.map((slide, i) => (
          <SwiperSlide key={i} className="!h-auto">
            <div className="h-full">{slide}</div>
          </SwiperSlide>
        ))}
      </Swiper>
      {dots && <Dots count={slides.length} selected={selected} onDot={(i) => swiper.current?.slideToLoop(i)} className="mt-9" />}
    </div>
  );
});

/** Full-size cross-fading slider (home hero and detail-page headers). Size it with `className`. */
export function FadeSlider({
  children, autoplay = 5000, className = "", dotsClassName = "bottom-6",
}: { children: ReactNode; autoplay?: number; className?: string; dotsClassName?: string }) {
  const slides = Children.toArray(children);
  const swiper = useRef<SwiperType | null>(null);
  const [current, setCurrent] = useState(0);
  const count = slides.length;
  const many = count > 1;

  const arrow = "absolute top-1/2 z-10 hidden size-12 -translate-y-1/2 place-items-center rounded-full border border-white/40 text-xl text-white backdrop-blur transition hover:border-brass hover:bg-brass md:grid";
  return (
    <div className={`relative ${className}`}>
      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={1000}
        loop={many}
        allowTouchMove={many}
        autoplay={many && autoplay ? { delay: autoplay, disableOnInteraction: false } : false}
        onSwiper={(s) => (swiper.current = s)}
        onSlideChange={(s) => setCurrent(s.realIndex)}
        className="size-full"
      >
        {slides.map((slide, i) => (
          <SwiperSlide key={i} className="!h-full">
            {slide}
          </SwiperSlide>
        ))}
      </Swiper>
      {many && (
        <>
          <button type="button" aria-label="Previous slide" className={`${arrow} left-6`} onClick={() => swiper.current?.slidePrev()}>
            <i className="fa-light fa-angle-left" aria-hidden="true" />
          </button>
          <button type="button" aria-label="Next slide" className={`${arrow} right-6`} onClick={() => swiper.current?.slideNext()}>
            <i className="fa-light fa-angle-right" aria-hidden="true" />
          </button>
          <Dots count={count} selected={current} onDot={(i) => swiper.current?.slideToLoop(i)} className={`absolute inset-x-0 z-10 ${dotsClassName}`} />
        </>
      )}
    </div>
  );
}
