"use client";

import gsap from "gsap";
import Lenis from "lenis";
import { useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import { citySlides } from "@/data/homura";

export function InfinitePropertySlider() {
  const ring = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const lenis = new Lenis({ autoRaf: false, lerp: 0.16, smoothWheel: !reduceMotion });
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);

    let touchResume: ReturnType<typeof setTimeout>;
    const pause = () => ring.current?.classList.add("is-paused");
    const resume = () => ring.current?.classList.remove("is-paused");
    const touchEnd = () => {
      clearTimeout(touchResume);
      touchResume = setTimeout(resume, 500);
    };

    const element = ring.current;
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

  return (
    <div className="h-camera-scroll-track">
      <section className="h-camera-slider" aria-label="Путешествия по городам России">
        <div className="h-camera-scene">
          <div
            ref={ring}
            className={`h-camera-ring${reduceMotion ? " h-camera-ring--reduced" : ""}`}
            style={{ "--n": citySlides.length } as CSSProperties}
            onMouseEnter={() => ring.current?.classList.add("is-paused")}
            onMouseLeave={() => ring.current?.classList.remove("is-paused")}
            onFocusCapture={() => ring.current?.classList.add("is-paused")}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                ring.current?.classList.remove("is-paused");
              }
            }}
          >
            {citySlides.map((city, index) => (
              <div
                key={city.title}
                className="h-camera-card"
                style={{ "--i": index } as CSSProperties}
                role="img"
                aria-label={city.title}
              >
                <Image src={city.image} alt="" fill sizes="(max-width: 768px) 54vw, 280px" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
