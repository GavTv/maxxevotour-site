"use client";

import gsap from "gsap";
import Lenis from "lenis";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { properties } from "@/data/homura";

const config = {
  slideEase: "power2.inOut",
  imageAspectRatio: 0.75,
  thumbnailScale: 0.35,
  thumbnailGap: 12,
  frameGutter: 15,
  entryScale: 0.25,
  entryRotation: 5,
};

type Layout = {
  startY: number;
  moveDistance: number;
  thumbnailAreaWidth: number;
  thumbnailWidth: number;
  thumbnailSpacing: number;
  slideWidth: number;
};

export function InfinitePropertySlider() {
  const wrapper = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const slideWindow = useRef<HTMLDivElement>(null);
  const pastContainer = useRef<HTMLDivElement>(null);
  const upcomingContainer = useRef<HTMLDivElement>(null);
  const pastThumbnails = useRef<(HTMLDivElement | null)[]>([]);
  const upcomingThumbnails = useRef<(HTMLDivElement | null)[]>([]);
  const slides = useRef<(HTMLDivElement | null)[]>([]);
  const slideImages = useRef<(HTMLDivElement | null)[]>([]);
  const layout = useRef<Layout | null>(null);
  const active = useRef(0);
  const renderProgress = useRef<(progress: number) => void>(() => {});
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const root = wrapper.current;
    const frameElement = frame.current;
    const windowElement = slideWindow.current;
    const pastElement = pastContainer.current;
    const upcomingElement = upcomingContainer.current;
    if (!root || !frameElement || !windowElement || !pastElement || !upcomingElement) return;

    const ease = gsap.parseEase(config.slideEase);
    const lenis = new Lenis({ autoRaf: false, lerp: 0.16, smoothWheel: !reduceMotion });
    const updateLayout = () => {
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      const widthLimit = viewportWidth <= 600 ? 0.68 : 0.8;
      const frameHeight = Math.round(
        Math.min(viewportHeight * 0.74, (viewportWidth * widthLimit) / config.imageAspectRatio),
      );
      const frameWidth = Math.round(frameHeight * config.imageAspectRatio);
      const thumbnailHeight = frameHeight * config.thumbnailScale;
      const thumbnailWidth = thumbnailHeight * config.imageAspectRatio;
      const thumbnailAreaWidth = Math.max(
        0,
        (viewportWidth - frameWidth) / 2 - config.frameGutter + config.thumbnailGap,
      );

      frameElement.style.width = `${frameWidth}px`;
      frameElement.style.height = `${frameHeight}px`;
      frameElement.style.left = `${Math.round((viewportWidth - frameWidth) / 2)}px`;
      frameElement.style.top = `${Math.round((viewportHeight - frameHeight) / 2)}px`;
      pastElement.style.width = `${thumbnailAreaWidth}px`;
      upcomingElement.style.width = `${thumbnailAreaWidth}px`;

      [...pastThumbnails.current, ...upcomingThumbnails.current].forEach((thumbnail) => {
        if (!thumbnail) return;
        thumbnail.style.width = `${thumbnailWidth}px`;
        thumbnail.style.height = `${thumbnailHeight}px`;
      });

      const moveDistance = viewportHeight / Math.max(1, properties.length - 1);
      root.style.height = `${viewportHeight}px`;
      layout.current = {
        startY: root.getBoundingClientRect().top + window.scrollY,
        moveDistance,
        thumbnailAreaWidth,
        thumbnailWidth,
        thumbnailSpacing: thumbnailWidth + config.thumbnailGap,
        slideWidth: windowElement.clientWidth,
      };
    };

    const showProgress = (progress: number) => {
      const currentLayout = layout.current;
      if (!currentLayout) return;
      const clampedProgress = gsap.utils.clamp(0, properties.length - 1, progress);
      const stepIndex = Math.floor(clampedProgress);
      const slideProgress = Math.min(
        stepIndex + ease(clampedProgress - stepIndex),
        properties.length - 1,
      );

      properties.forEach((_, index) => {
        const slide = slides.current[index];
        const image = slideImages.current[index];
        const pastThumbnail = pastThumbnails.current[index];
        const upcomingThumbnail = upcomingThumbnails.current[index];
        if (!slide || !image || !pastThumbnail || !upcomingThumbnail) return;

        const offset = index - slideProgress;
        const pastX = currentLayout.thumbnailAreaWidth + offset * currentLayout.thumbnailSpacing;
        const upcomingX = offset * currentLayout.thumbnailSpacing - currentLayout.thumbnailWidth;
        pastThumbnail.style.transform = `translate3d(${pastX}px, -50%, 0)`;
        upcomingThumbnail.style.transform = `translate3d(${upcomingX}px, -50%, 0)`;

        slide.style.transform = `translate3d(${offset * currentLayout.slideWidth}px, 0, 0)`;
        slide.style.opacity = Math.abs(offset) < 1 ? "1" : "0";
        slide.style.zIndex = String(Math.round((1 - Math.abs(offset)) * 10));

        const entryProgress = gsap.utils.clamp(0, 1, offset);
        const imageScale = 1 + config.entryScale * entryProgress;
        const imageRotation = config.entryRotation * entryProgress;
        image.style.transform = `scale(${imageScale}) rotate(${imageRotation}deg)`;
      });

      const next = Math.min(properties.length - 1, Math.round(slideProgress));
      if (next !== active.current) {
        active.current = next;
        setActiveIndex(next);
      }
    };

    renderProgress.current = showProgress;

    const updateSlider = (scrollPosition: number) => {
      const currentLayout = layout.current;
      if (!currentLayout) return;
      const progress = gsap.utils.clamp(
        0,
        properties.length - 1,
        (scrollPosition - currentLayout.startY) / currentLayout.moveDistance,
      );
      renderProgress.current(progress);
    };

    const onScroll = ({ scroll }: { scroll: number }) => updateSlider(scroll);
    const tick = (time: number) => lenis.raf(time * 1000);
    const handleResize = () => {
      updateLayout();
      updateSlider(lenis.scroll);
    };

    updateLayout();
    lenis.on("scroll", onScroll);
    gsap.ticker.add(tick);
    updateSlider(lenis.scroll);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      gsap.ticker.remove(tick);
      lenis.destroy();
      renderProgress.current = () => {};
    };
  }, [reduceMotion]);

  const move = (step: number) => {
    const nextIndex = Math.max(0, Math.min(properties.length - 1, active.current + step));
    renderProgress.current(nextIndex);
  };

  const property = properties[activeIndex];

  return (
    <div ref={wrapper} className="h-camera-scroll-track">
      <section
        className="h-camera-slider"
        aria-label="Города России — листайте фотографии или используйте стрелки"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") move(1);
          if (event.key === "ArrowLeft") move(-1);
        }}
      >
        <div className="h-camera-thumbnails h-camera-thumbnails--past" ref={pastContainer} aria-hidden="true">
          {properties.map((item, index) => (
            <div className="h-camera-thumbnail" key={`past-${item.title}`} ref={(node) => { pastThumbnails.current[index] = node; }}>
              <Image src={item.image} alt="" fill sizes="24vw" />
            </div>
          ))}
        </div>
        <div className="h-camera-thumbnails h-camera-thumbnails--upcoming" ref={upcomingContainer} aria-hidden="true">
          {properties.map((item, index) => (
            <div className="h-camera-thumbnail" key={`upcoming-${item.title}`} ref={(node) => { upcomingThumbnails.current[index] = node; }}>
              <Image src={item.image} alt="" fill sizes="24vw" />
            </div>
          ))}
        </div>

        <div className="h-camera-frame" ref={frame}>
          <div className="h-camera-window" ref={slideWindow}>
            {properties.map((item, index) => (
              <div className="h-camera-slide" key={item.title} ref={(node) => { slides.current[index] = node; }}>
                <div className="h-camera-slide-image" ref={(node) => { slideImages.current[index] = node; }}>
                  <Image src={item.image} alt={item.title} fill priority={index === 0} sizes="(max-width: 600px) 68vw, 42vw" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="h-camera-caption" aria-live="polite">
          <div>
            <span className="h-camera-label">Город · {String(activeIndex + 1).padStart(2, "0")} / {String(properties.length).padStart(2, "0")}</span>
            <h2>{property.title}</h2>
          </div>
          <div className="h-camera-controls">
            <button type="button" onClick={() => move(-1)} aria-label="Предыдущий город" disabled={activeIndex === 0}>
              <ArrowLeft size={18} />
            </button>
            <button type="button" onClick={() => move(1)} aria-label="Следующий город" disabled={activeIndex === properties.length - 1}>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
        <span className="h-camera-hint">Листайте или нажмите стрелку</span>
      </section>
    </div>
  );
}
