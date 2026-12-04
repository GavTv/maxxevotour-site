"use client";

import { ArrowDown, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";

export function HeroCopy() {
  const reduce = useReducedMotion();
  const rise = {
    hidden: { opacity: 0, y: 22 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      className="hero__copy"
      initial={reduce ? false : "hidden"}
      animate="visible"
      variants={{ visible: { transition: { staggerChildren: reduce ? 0 : 0.14, delayChildren: 0.18 } } }}
    >
      <motion.p className="eyebrow" variants={rise} transition={{ duration: reduce ? 0 : 0.72, ease: [0.2, 0.65, 0.25, 1] }}>
        Клуб авторских автомобильных путешествий
      </motion.p>
      <h1 className="display" id="hero-title">
        <motion.span className="hero__title-line" variants={rise} transition={{ duration: reduce ? 0 : 0.9, ease: [0.2, 0.65, 0.25, 1] }}>Своя дорога.</motion.span>
        <motion.span className="hero__title-line hero__title-line--italic" variants={rise} transition={{ duration: reduce ? 0 : 0.9, ease: [0.2, 0.65, 0.25, 1] }}><em>Свой ритм.</em></motion.span>
      </h1>
      <motion.p className="hero__lead" variants={rise} transition={{ duration: reduce ? 0 : 0.72, ease: [0.2, 0.65, 0.25, 1] }}>
        Путешествия на красивых автомобилях — с продуманным маршрутом, комфортом и временем остановиться там, где хочется.
      </motion.p>
      <motion.div className="hero__actions" variants={rise} transition={{ duration: reduce ? 0 : 0.72, ease: [0.2, 0.65, 0.25, 1] }}>
        <Link className="button" href="/directions">Посмотреть направления <ArrowUpRight size={16} aria-hidden="true" /></Link>
        <a className="button button--outline" href="#approach">О клубе <ArrowDown size={15} aria-hidden="true" /></a>
      </motion.div>
    </motion.div>
  );
}

export function RouteTrace() {
  const reduce = useReducedMotion();
  return (
    <motion.span className="route-trace" aria-hidden="true" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: reduce ? 0 : 0.8, duration: 0.7 }}>
      <svg viewBox="0 0 112 22" fill="none">
        <motion.path d="M1 16C14 16 15 5 28 5s12 12 25 12 13-11 25-11 13 10 32 10" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeDasharray="2 5" initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: reduce ? 0 : 1.8, delay: reduce ? 0 : 0.95, ease: "easeInOut" }} />
        <motion.circle cx="110" cy="16" r="3" fill="currentColor" initial={reduce ? false : { scale: 0 }} animate={{ scale: 1 }} transition={{ delay: reduce ? 0 : 2.45, duration: 0.3, type: "spring" }} />
      </svg>
      <span>Путешествие начинается с дороги</span>
    </motion.span>
  );
}
