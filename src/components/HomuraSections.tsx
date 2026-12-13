"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export function FeaturedTripAlbum() {
  return <motion.a className="h-album-card" href="/gallery/" aria-label="Открыть список фотоальбомов поездок" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: .14 }} transition={{ duration: .8, ease: [.22, 1, .36, 1] }}>
    <picture>
      <source media="(max-width: 700px)" srcSet="/images/trips/ples-kostroma-rybinsk/mobile/road-convoy.webp" type="image/webp"/>
      <img src="/images/trips/ples-kostroma-rybinsk/road-convoy.webp" alt="Автомобили участников едут по дороге среди леса" loading="lazy" decoding="async"/>
    </picture>
    <span className="h-album-card__shade"/>
    <span className="h-album-card__action">Открыть альбомы <span><ArrowUpRight size={20}/></span></span>
  </motion.a>;
}

export function HomeMission() {
  return <section className="h-mission h-section" id="mission" aria-labelledby="h-mission-title">
    <div className="h-container h-mission__grid">
      <motion.div className="h-mission__photo" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: .18 }} transition={{ duration: .8, ease: [.22, 1, .36, 1] }}>
        <img src="/images/porsche-estate.png" alt="Белый классический Porsche у старинной усадьбы в зелёном парке" loading="lazy" decoding="async"/>
      </motion.div>
      <motion.div className="h-mission__copy" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: .18 }} transition={{ duration: .8, delay: .08, ease: [.22, 1, .36, 1] }}>
        <p className="h-eyebrow"><span/>Авторские автопутешествия</p>
        <h2 id="h-mission-title">Путешествия, где дорога — часть истории</h2>
        <p>Мы создаём маршруты по историческим городам России для тех, кто любит автомобили и новые впечатления. Старинные улицы, усадьбы, архитектура и красивые дороги складываются в одно цельное путешествие.</p>
        <p>Продумываем остановки и темп поездки, чтобы можно было не спешить, замечать детали и наслаждаться дорогой в компании единомышленников.</p>
        <a className="h-text-link" href="/trip/#trip">Узнать о ближайшей поездке <ArrowUpRight size={16}/></a>
      </motion.div>
    </div>
  </section>;
}
