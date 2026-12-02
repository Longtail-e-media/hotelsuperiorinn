import { SlideItem } from "@/types/content";
import { FadeSlider } from "@/components/ui/Carousel";

const SIZE = "h-[calc(100svh-72px-160px)] min-h-[420px] lg:h-svh lg:min-h-[640px]";

function Caption({ slide }: { slide: SlideItem }) {
  return (
    <div className="relative z-[2] mx-auto flex size-full max-w-4xl flex-col items-center justify-center px-5 pb-16 text-center lg:pb-32 lg:pt-16">
      {slide.subtitle && (
        <p className="mb-5 animate-rise text-[13px] font-semibold uppercase tracking-[0.34em] text-brass [animation-delay:150ms]">{slide.subtitle}</p>
      )}
      {slide.title && (
        <h1 className="animate-rise font-heading text-[clamp(40px,6.4vw,88px)] font-medium uppercase leading-[1.04] tracking-[0.02em] text-white [animation-delay:350ms] [text-shadow:0_6px_40px_rgb(0_0_0/0.45)]">
          {slide.title}
        </h1>
      )}
    </div>
  );
}

const overlay = "absolute inset-0 bg-gradient-to-b from-[#101013]/60 via-[#101013]/25 to-[#101013]/70";

// Home hero: a looping video when the CMS slideshow is a video, else a fading photo slider.
export default function HeroSection({ slideshow }: { slideshow: SlideItem[] }) {
  if (slideshow.length === 0) return null;
  const [first] = slideshow;

  return (
    <header>
      {first.type === "video" ? (
        <div className={`relative overflow-hidden bg-charcoal-deep ${SIZE}`}>
          <video autoPlay loop muted playsInline className="absolute inset-0 size-full object-cover">
            <source src={first.src} type="video/mp4" />
          </video>
          <div className={overlay} aria-hidden="true" />
          <Caption slide={first} />
        </div>
      ) : (
        <FadeSlider className={`bg-charcoal-deep ${SIZE}`} dotsClassName="bottom-6 lg:bottom-40">
          {slideshow.map((slide, i) => (
            <div key={i} className="relative size-full bg-cover bg-center" style={{ backgroundImage: `url("${slide.src}")` }}>
              <div className={overlay} aria-hidden="true" />
              <Caption slide={slide} />
            </div>
          ))}
        </FadeSlider>
      )}
    </header>
  );
}
