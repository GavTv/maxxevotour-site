"use client";

import { useEffect } from "react";
import { citySlides } from "@/data/homura";

export function InfinitePropertySlider() {
  useEffect(() => {
    const desktopMotion = window.matchMedia(
      "(min-width: 901px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    if (!desktopMotion.matches) return;

    let disposed = false;
    let stop = () => {};
    Promise.all([import("gsap"), import("lenis")]).then(([gsapModule, lenisModule]) => {
      if (disposed) return;
      const gsap = gsapModule.default;
      const Lenis = lenisModule.default;
      const lenis = new Lenis({ autoRaf: false, lerp: 0.16, smoothWheel: true });
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      stop = () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    });

    return () => {
      disposed = true;
      stop();
    };
  }, []);

  const photos = (duplicate = false) => (
    <div className="h-camera-group" aria-hidden={duplicate || undefined}>
      {citySlides.map((city) => (
        <div key={`${duplicate ? "copy-" : ""}${city.title}`} className="h-camera-card" role={duplicate ? undefined : "img"} aria-label={duplicate ? undefined : city.title}>
          <picture className="h-camera-picture">
            <source media="(max-width: 900px)" srcSet={city.image.replace(/^\/images\/trips\/([^/]+)\/(.+)$/, "/images/trips/$1/mobile/$2")} type="image/webp" />
            <img src={city.image} alt={duplicate ? "" : city.title} loading="lazy" decoding="async" />
          </picture>
        </div>
      ))}
    </div>
  );

  return (
    <div className="h-camera-scroll-track">
      <section className="h-camera-slider" aria-label="Непрерывная лента фотографий городов России">
        <div className="h-camera-scene">
          <div className="h-camera-track">
            {photos()}
            {photos(true)}
          </div>
        </div>
      </section>
    </div>
  );
}
