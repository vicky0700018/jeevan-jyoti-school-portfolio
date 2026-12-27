import { useEffect, useState } from "react";

import { useSite } from "@/lib/school/store";

import { Icon } from "./Icon";
import { SmartImage, SmartLink, btn } from "./ui";

const INTERVAL = 6500;

export function HeroSlider() {
  const { data } = useSite();
  const slides = data.heroSlides;
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const count = slides.length;
  const active = count > 0 ? index % count : 0;

  // Auto-advance only for visitors who have not asked for reduced motion.
  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(true);
  }, []);

  useEffect(() => {
    if (!playing || count < 2) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % count), INTERVAL);
    return () => window.clearInterval(timer);
  }, [playing, count]);

  if (count === 0) {
    return (
      <section className="bg-primary px-5 py-28 text-center text-primary-foreground">
        <h1 className="text-4xl font-semibold sm:text-6xl">{data.settings.name}</h1>
        <p className="mt-4 text-lg text-primary-foreground/80">{data.settings.tagline}</p>
      </section>
    );
  }

  const go = (next: number) => setIndex((next + count) % count);
  const control =
    "flex h-11 w-11 items-center justify-center rounded-full border border-primary-foreground/40 bg-primary-deep/40 text-primary-foreground backdrop-blur-sm hover:bg-accent hover:text-accent-foreground";

  return (
    <section
      aria-roledescription="carousel"
      aria-label="School highlights"
      className="relative isolate flex min-h-[620px] items-end overflow-hidden bg-primary-deep text-primary-foreground sm:min-h-[min(84vh,820px)]"
    >
      {slides.map((slide, i) => (
        <div
          key={slide.id}
          aria-hidden={i !== active}
          className={`absolute inset-0 -z-10 transition-opacity duration-1000 ${i === active ? "opacity-100" : "opacity-0"}`}
        >
          <SmartImage
            src={slide.image}
            alt={i === active ? slide.alt : ""}
            eager={i === 0}
            className={`h-full w-full object-cover ${i === active && playing ? "hero-zoom" : ""}`}
          />
        </div>
      ))}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-primary-deep via-primary-deep/60 to-primary-deep/20"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-r from-primary-deep/80 via-primary-deep/25 to-transparent"
      />

      <div className="mx-auto w-full max-w-6xl px-5 pb-28 pt-28 sm:pb-32">
        {slides.map((slide, i) =>
          i === active ? (
            <div key={slide.id} className="max-w-2xl" aria-live="polite">
              {slide.eyebrow ? (
                <p className="fade-up mb-5 inline-flex items-center gap-2 rounded-full border border-accent/60 bg-primary-deep/50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-accent backdrop-blur-sm">
                  {slide.eyebrow}
                </p>
              ) : null}
              <h1 className="fade-up text-4xl font-semibold leading-[1.08] text-balance sm:text-6xl lg:text-7xl">
                {slide.heading}
              </h1>
              <p className="fade-up mt-5 max-w-xl text-lg leading-relaxed text-primary-foreground/90 sm:text-xl">
                {slide.text}
              </p>
              <div className="fade-up mt-8 flex flex-wrap gap-3">
                {slide.cta1Label ? (
                  <SmartLink href={slide.cta1Link} className={btn.primary}>
                    {slide.cta1Label}
                    <Icon name="arrowRight" className="h-4 w-4" />
                  </SmartLink>
                ) : null}
                {slide.cta2Label ? (
                  <SmartLink href={slide.cta2Link} className={btn.light}>
                    {slide.cta2Label}
                  </SmartLink>
                ) : null}
              </div>
            </div>
          ) : null,
        )}
      </div>

      {count > 1 ? (
        <div className="absolute inset-x-0 bottom-8 sm:bottom-10">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5">
            <div className="flex items-center gap-2.5" role="group" aria-label="Choose slide">
              {slides.map((slide, i) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Show slide ${i + 1} of ${count}`}
                  aria-current={i === active}
                  className="flex h-8 items-center"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all ${i === active ? "w-10 bg-accent" : "w-5 bg-primary-foreground/50 hover:bg-primary-foreground"}`}
                  />
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? "Pause slideshow" : "Play slideshow"}
                className={control}
              >
                <Icon name={playing ? "pause" : "play"} className="h-4 w-4" />
              </button>
              <button type="button" onClick={() => go(active - 1)} aria-label="Previous slide" className={control}>
                <Icon name="chevronLeft" />
              </button>
              <button type="button" onClick={() => go(active + 1)} aria-label="Next slide" className={control}>
                <Icon name="chevronRight" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
