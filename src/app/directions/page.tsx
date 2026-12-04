"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";

type Category = "Города" | "Архитектура" | "Дороги" | "Автомобили";
type Photo = { title: string; category: Category; image: string; alt: string };

const photos: Photo[] = [
  { title: "Цвет города", category: "Архитектура", image: "domes", alt: "Яркие купола и красная историческая архитектура" },
  { title: "Спортивный характер", category: "Автомобили", image: "yellow-porsche", alt: "Жёлтый Porsche на летней дороге" },
  { title: "Городская площадь", category: "Города", image: "town-hall", alt: "Светлая архитектура городской площади" },
  { title: "Башня и площадь", category: "Архитектура", image: "tower", alt: "Историческая башня над городской площадью" },
  { title: "Встреча в пути", category: "Автомобили", image: "city-cars", alt: "Спортивные автомобили у старинной архитектуры" },
  { title: "Белые стены", category: "Архитектура", image: "white-church", alt: "Белая церковь с зелёными куполами" },
  { title: "Старый город", category: "Архитектура", image: "old-street", alt: "Историческое здание на городской улице" },
  { title: "Сквозь город", category: "Дороги", image: "city-drive", alt: "Дорога по солнечному городу" },
  { title: "Остановка на площади", category: "Города", image: "square", alt: "Открытая городская площадь в солнечный день" },
  { title: "По солнечному городу", category: "Дороги", image: "city-road", alt: "Дорога по солнечному историческому городу" },
  { title: "Свет и простор", category: "Дороги", image: "road-sky", alt: "Автомобильная дорога под высоким небом" },
  { title: "Деревянное зодчество", category: "Архитектура", image: "wooden-church", alt: "Старинная деревянная церковь" },
  { title: "Линия пути", category: "Автомобили", image: "porsche-mobile", alt: "Белый классический Porsche в лучах солнца" },
  { title: "На открытом воздухе", category: "Автомобили", image: "porsche-mobile-alt", alt: "Белый Porsche на фоне голубого неба и зелёного луга" },
];

const categories = ["Все", "Города", "Архитектура", "Дороги", "Автомобили"] as const;
type Filter = (typeof categories)[number];

export default function DirectionsPage() {
  const [filter, setFilter] = useState<Filter>("Все");
  const [activePhoto, setActivePhoto] = useState<Photo | null>(null);
  const reduce = useReducedMotion();
  const visiblePhotos = useMemo(
    () => filter === "Все" ? photos : photos.filter((photo) => photo.category === filter),
    [filter],
  );

  useEffect(() => {
    if (!activePhoto) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActivePhoto(null);
    };
    document.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [activePhoto]);

  return (
    <main>
      <SiteHeader />
      <section className="gallery-page">
        <div className="wrap">
          <div className="gallery-page__head">
            <div>
              <p className="eyebrow">Альбом MaxxEvo Tour</p>
              <h1 className="display">Направления<br /><em>и впечатления.</em></h1>
            </div>
            <p className="gallery-page__lead">Здесь — города, архитектура, дороги и автомобили из фотографий клуба. Это галерея моментов, а не список подтверждённых туров.</p>
          </div>

          <div aria-label="Фильтры фотографий" className="filter-row" role="group">
            {categories.map((category) => (
              <button
                aria-pressed={filter === category}
                className="filter-chip"
                key={category}
                onClick={() => setFilter(category)}
                type="button"
              >
                {category}
              </button>
            ))}
          </div>

          <div aria-live="polite" className="gallery-grid">
            <AnimatePresence mode="popLayout" initial={false}>
              {visiblePhotos.map((photo) => (
                <motion.button
                  aria-label={`Открыть фотографию: ${photo.title}`}
                  className="photo-card"
                  key={photo.image}
                  layout={!reduce}
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: reduce ? 0 : 0.3 }}
                  onClick={() => setActivePhoto(photo)}
                  type="button"
                >
                  <span className="photo-card__image">
                    <Image src={`/images/${photo.image}-square.jpg`} alt={photo.alt} width={720} height={720} sizes="(max-width: 640px) 50vw, (max-width: 900px) 33vw, 25vw" />
                    <span className="photo-card__open" aria-hidden="true"><ArrowUpRight size={17} /></span>
                  </span>
                  <span className="photo-card__caption"><span>{photo.title}</span><span className="photo-card__category">{photo.category}</span></span>
                </motion.button>
              ))}
            </AnimatePresence>
          </div>

          <div className="gallery-page__footer">
            <Link href="/" className="button"><ArrowLeft size={16} aria-hidden="true" /> На главную</Link>
            <span>Фотографии клуба · без расписания и цен</span>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {activePhoto && (
          <motion.div
            aria-label="Просмотр фотографии"
            aria-modal="true"
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePhoto(null)}
            role="dialog"
            transition={{ duration: reduce ? 0 : 0.22 }}
          >
            <button aria-label="Закрыть фотографию" className="lightbox__close" onClick={() => setActivePhoto(null)} type="button"><X size={21} /></button>
            <motion.figure
              className="lightbox__figure"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.25, delay: reduce ? 0 : 0.04 }}
              onClick={(event) => event.stopPropagation()}
            >
              <Image src={`/images/${activePhoto.image}.jpg`} alt={activePhoto.alt} width={2000} height={1500} sizes="100vw" priority />
              <figcaption className="lightbox__caption">{activePhoto.title} · {activePhoto.category}</figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
