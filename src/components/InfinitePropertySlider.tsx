"use client";

import gsap from "gsap";
import Lenis from "lenis";
import { useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect } from "react";
import { citySlides } from "@/data/homura";

export function InfinitePropertySlider() {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const lenis = new Lenis({ autoRaf: false, lerp: 0.16, smoothWheel: !reduceMotion });
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [reduceMotion]);

  const photos = (duplicate = false) => (
    <div className="h-camera-group" aria-hidden={duplicate || undefined}>
      {citySlides.map((city) => (
        <div key={`${duplicate ? "copy-" : ""}${city.title}`} className="h-camera-card" role={duplicate ? undefined : "img"} aria-label={duplicate ? undefined : city.title}>
          <Image src={city.image} alt={duplicate ? "" : city.title} fill sizes="(max-width: 600px) 38vw, 18vw" />
        </div>
      ))}
    </div>
  );

  return (
    <div className="h-camera-scroll-track">
      <section className="h-camera-slider" aria-label="Непрерывная лента фотографий городов России">
        <div className="h-camera-scene">
          <div className={`h-camera-track${reduceMotion ? " h-camera-track--reduced" : ""}`}>
            {photos()}
            {photos(true)}
          </div>
        </div>
      </section>
    </div>
  );
}
