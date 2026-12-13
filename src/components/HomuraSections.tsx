"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export function FeaturedTripAlbum() {
  return <motion.a className="h-album-card" href="/gallery/ples-kostroma-rybinsk/" aria-label="Открыть фотоальбом поездки Плёс — Кострома — Рыбинск: 20 фотографий" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: .14 }} transition={{ duration: .8, ease: [.22, 1, .36, 1] }}>
    <picture>
      <source media="(max-width: 700px)" srcSet="/images/trips/ples-kostroma-rybinsk/mobile/road-convoy.webp" type="image/webp"/>
      <img src="/images/trips/ples-kostroma-rybinsk/road-convoy.webp" alt="Автомобили участников едут по дороге среди леса" loading="lazy" decoding="async"/>
    </picture>
    <span className="h-album-card__shade"/>
    <span className="h-album-card__meta">Фотоальбом · май 2026 · 20 кадров</span>
    <span className="h-album-card__action">Смотреть фотографии <span><ArrowUpRight size={20}/></span></span>
  </motion.a>;
}
