"use client";

import { useAnimationFrame, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { properties } from "@/data/homura";

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
type SlideNode = { card: HTMLDivElement | null; image: HTMLDivElement | null; scale: number };

export function InfinitePropertySlider() {
  const wrapper = useRef<HTMLDivElement>(null);
  const nodes = useRef<SlideNode[]>(properties.map(() => ({ card: null, image: null, scale: 1.25 })));
  const scroll = useRef(0); const target = useRef(0); const active = useRef(-1);
  const [activeIndex, setActiveIndex] = useState(0); const reduce = useReducedMotion();
  useEffect(() => {
    const syncToPageScroll = () => {
      const element = wrapper.current;
      if (!element) return;
      const start = element.getBoundingClientRect().top + window.scrollY;
      const travel = element.offsetHeight - window.innerHeight;
      const progress = travel > 0 ? Math.max(0, Math.min(1, (window.scrollY - start) / travel)) : 0;
      target.current = progress * (properties.length - 1);
    };
    syncToPageScroll();
    window.addEventListener("scroll", syncToPageScroll, { passive: true });
    window.addEventListener("resize", syncToPageScroll);
    return () => { window.removeEventListener("scroll", syncToPageScroll); window.removeEventListener("resize", syncToPageScroll); };
  }, []);
  useAnimationFrame(() => {
    scroll.current = lerp(scroll.current, target.current, reduce ? 1 : .055);
    nodes.current.forEach((node, index) => {
      const { card, image } = node; if (!card || !image) return;
      let offset = scroll.current - index;
      offset -= properties.length * Math.floor(offset / properties.length);
      if (offset >= properties.length - 1) offset -= properties.length;
      let scaleTo = 1.25;
      if (offset > -1 && offset < 0) scaleTo = lerp(1.25, 1, offset + 1);
      if (offset >= 0 && offset < 1) scaleTo = 1;
      node.scale = lerp(node.scale, scaleTo, reduce ? 1 : .055);
      image.style.transform = `scale(${node.scale})`;
      if (offset <= -1 || offset >= 1) {
        card.style.zIndex = "0";
        card.style.transform = "translate3d(0,0,-2000px) scale(.01)";
        return;
      }
      card.style.zIndex = String(Math.round((1 - Math.abs(offset)) * 20) + (offset > 0 ? 10 : 0));
      if (offset <= 0) {
        const progress = offset + 1;
        card.style.transformOrigin = "center";
        card.style.transform = `translate3d(0,0,${lerp(-700, 0, progress)}px) scale(${lerp(.4, 1, progress)})`;
        return;
      }
      const direction = index % 2 === 0 ? -1 : 1;
      card.style.transformOrigin = direction < 0 ? "top left" : "top right";
      card.style.transform = `translate3d(${direction * window.innerWidth * .3 * offset}px,${-window.innerHeight * .75 * offset}px,${300 * offset}px) rotateX(${40 * offset}deg) rotateY(${direction * 50 * offset}deg) rotateZ(${-direction * 20 * offset}deg) scale(${1 + .5 * offset})`;
    });
    const next = ((Math.round(scroll.current) % properties.length) + properties.length) % properties.length;
    if (next !== active.current) { active.current = next; setActiveIndex(next); }
  });
  const move = (step: number) => {
    const element = wrapper.current;
    if (!element) return;
    const start = element.getBoundingClientRect().top + window.scrollY;
    const travel = element.offsetHeight - window.innerHeight;
    const progress = Math.max(0, Math.min(1, (target.current + step) / (properties.length - 1)));
    window.scrollTo({ top: start + progress * travel, behavior: reduce ? "auto" : "smooth" });
  };
  const property = properties[activeIndex];
  return <div ref={wrapper} className="h-3d-scroll-track" style={{ height: `${properties.length * 100}svh` }}><section className="h-3d-slider h-3d-slider--pinned" aria-label="Карусель направлений путешествий" tabIndex={0} onKeyDown={event => { if (event.key === "ArrowRight") move(.7); if (event.key === "ArrowLeft") move(-.7); }}>
    <div className="h-3d-stage">{properties.map((item, index) => <div className="h-3d-card" key={item.title} ref={element => { nodes.current[index].card = element; }}><div className="h-3d-media" ref={element => { nodes.current[index].image = element; }} style={{ backgroundImage: `url("${item.image}")` }}/></div>)}</div>
    <div className="h-3d-bar"><div aria-live="polite"><span className="h-3d-label">Направление · {String(activeIndex + 1).padStart(2, "0")} / {String(properties.length).padStart(2, "0")}</span><h2>{property.title}</h2></div><div className="h-3d-controls"><button onClick={() => move(-1)} aria-label="Предыдущее направление"><ArrowLeft size={17}/></button><button onClick={() => move(1)} aria-label="Следующее направление"><ArrowRight size={17}/></button></div></div>
    <span className="h-3d-hint">Листайте, чтобы посмотреть</span>
  </section></div>;
}
