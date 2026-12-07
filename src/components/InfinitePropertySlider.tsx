"use client";

import gsap from "gsap";
import Lenis from "lenis";
import { useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { citySlides } from "@/data/homura";

export function InfinitePropertySlider() {
  const scene = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const lenis = new Lenis({ autoRaf: false, lerp: 0.16, smoothWheel: !reduceMotion });
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);

    let touchResume: ReturnType<typeof setTimeout>;
    const pause = () => track.current?.classList.add("is-paused");
    const resume = () => track.current?.classList.remove("is-paused");
    const touchEnd = () => {
      clearTimeout(touchResume);
      touchResume = setTimeout(resume, 500);
    };

    const element = scene.current;
    element?.addEventListener("touchstart", pause, { passive: true });
    element?.addEventListener("touchend", touchEnd, { passive: true });
    element?.addEventListener("touchcancel", resume, { passive: true });

    return () => {
      clearTimeout(touchResume);
      element?.removeEventListener("touchstart", pause);
      element?.removeEventListener("touchend", touchEnd);
      element?.removeEventListener("touchcancel", resume);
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
        <div
          className="h-camera-scene"
          ref={scene}
          onMouseEnter={() => track.current?.classList.add("is-paused")}
          onMouseLeave={() => track.current?.classList.remove("is-paused")}
        >
          <div
            className={`h-camera-track${reduceMotion ? " h-camera-track--reduced" : ""}`}
            ref={track}
          >
            {photos()}
            {photos(true)}
          </div>
        </div>
      </section>
    </div>
  );
}
