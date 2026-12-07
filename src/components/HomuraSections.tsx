"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { properties } from "@/data/homura";

export function PropertyCards() {
  const grid = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const viewportCenter = window.innerHeight / 2;
        grid.current?.querySelectorAll<HTMLElement>(".h-property__image").forEach(image => {
          const rect = image.getBoundingClientRect();
          const offset = (rect.top + rect.height / 2 - viewportCenter) / window.innerHeight;
          image.style.setProperty("--property-parallax", `${Math.max(-32, Math.min(32, -offset * 56))}px`);
        });
      });
    };
    update(); window.addEventListener("scroll", update, { passive: true }); window.addEventListener("resize", update);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);
  return <div className="h-property-grid" ref={grid}>{properties.map((property, index) => <motion.a className="h-property" href="#contact" key={property.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: .14 }} transition={{ duration: .9, ease: [.22, 1, .36, 1], delay: index % 2 * .08 }}><div className="h-property__image"><Image src={property.image} alt={property.title} fill sizes="(max-width: 650px) 100vw, 50vw"/><span className="h-property__shade"/><h3>{property.title}</h3><span className="h-property__arrow"><ArrowUpRight size={20}/></span></div></motion.a>)}</div>;
}
