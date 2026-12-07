"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";

type Category = "Города" | "Пейзажи" | "Дороги";
type Photo = { title: string; location: string; category: Category; image: string; alt: string; credit: string; source: string; width: number; height: number };

const heroSlides = [
  { image: "/images/russia-arkhyz-lake.jpg", alt: "Яркое высокогорное озеро в Архызе среди скалистых вершин и летних облаков", location: "Архыз · Карачаево-Черкесия", width: 1400, height: 1050 },
  { image: "/images/russia-teletskoye-lake.jpg", alt: "Голубое Телецкое озеро отражает летние облака между зелёными горами", location: "Телецкое озеро · Алтай", width: 1400, height: 1867 },
  { image: "/images/russia-kazan-street.jpg", alt: "Залитая солнцем улица Казани и историческая башня", location: "Казань · Татарстан", width: 1400, height: 1050 },
];

const photos: Photo[] = [
  { title: "Дорога к горам", location: "Ингушетия · Кавказ", category: "Дороги", image: "/images/russia-ingushetia-road.jpg", alt: "Солнечная горная дорога в Ингушетии", credit: "Irina Shishkina", source: "https://unsplash.com/photos/car-on-road-near-mountain-during-daytime-gSyfj0CPS7Q", width: 1000, height: 1250 },
  { title: "Голубая тишина", location: "Алтай · Россия", category: "Пейзажи", image: "/images/russia-altai-lake.jpg", alt: "Прозрачное горное озеро среди осенних лиственниц на Алтае", credit: "Sergey Korolev", source: "https://unsplash.com/photos/a-blue-lake-surrounded-by-trees-and-mountains-sGZKwBgZzQ4", width: 1000, height: 1250 },
  { title: "Старый город", location: "Казань · Татарстан", category: "Города", image: "/images/russia-kazan-street.jpg", alt: "Солнечная улица Казани с исторической башней", credit: "Nikolai Kolosov", source: "https://unsplash.com/photos/a-street-scene-with-historic-buildings-and-a-clock-tower-pWGAeWjoTiA", width: 1400, height: 1050 },
  { title: "Свет большого города", location: "Москва · Россия", category: "Города", image: "/images/russia-moscow-street.jpg", alt: "Летняя улица Москвы с исторической церковью и зелёными деревьями", credit: "Nikolai Kolosov", source: "https://unsplash.com/photos/a-street-scene-with-buildings-and-a-church-tower-PsYZyN0i_Ns", width: 1000, height: 1250 },
  { title: "Лесное зеркало", location: "Карелия · Россия", category: "Пейзажи", image: "/images/russia-karelia-lake.jpg", alt: "Сосновый остров отражается в летнем озере Карелии", credit: "Georgii Eletskikh", source: "https://unsplash.com/photos/calm-lake-with-a-forested-island-and-blue-sky-634T_rloh0w", width: 1400, height: 933 },
  { title: "Облака в отражении", location: "Телецкое озеро · Алтай", category: "Пейзажи", image: "/images/russia-teletskoye-lake.jpg", alt: "Летние облака отражаются в голубой воде Телецкого озера", credit: "Alexey Murzin", source: "https://unsplash.com/photos/green-mountains-beside-lake-under-blue-sky-during-daytime-T8-Y9IwPFxE", width: 1400, height: 1867 },
];

const categories = ["Все", "Города", "Пейзажи", "Дороги"] as const;
type Filter = (typeof categories)[number];

export default function DirectionsPage() {
  const [filter, setFilter] = useState<Filter>("Все");
  const [activePhoto, setActivePhoto] = useState<Photo | null>(null);
  const [heroIndex, setHeroIndex] = useState(0);
  const reduce = useReducedMotion();
  const heroSlide = heroSlides[heroIndex];
  const visiblePhotos = useMemo(
    () => filter === "Все" ? photos : photos.filter((photo) => photo.category === filter),
    [filter],
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroIndex((index) => (index + 1) % heroSlides.length);
    }, 7600);
    return () => window.clearInterval(timer);
  }, []);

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
        <div className="gallery-masthead">
          <p className="gallery-masthead__eyebrow">MaxxEvo Tour · путешествия по России</p>
          <h1 className="display">Россия, которую<br /><em>хочется увидеть.</em></h1>
        </div>

        <figure className="gallery-panorama">
          <AnimatePresence initial={false} mode="sync">
            <motion.div
              animate={{ opacity: 1 }}
              className="gallery-panorama__slide"
              exit={{ opacity: 0 }}
              initial={{ opacity: 0 }}
              key={heroSlide.image}
              transition={{ duration: 1.35, ease: "easeInOut" }}
            >
              <Image src={heroSlide.image} alt={heroSlide.alt} width={heroSlide.width} height={heroSlide.height} sizes="100vw" priority={heroIndex === 0} />
            </motion.div>
          </AnimatePresence>
          <AnimatePresence initial={false} mode="wait">
            <motion.figcaption
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              initial={{ opacity: 0, y: 4 }}
              key={heroSlide.location}
              transition={{ duration: 0.35 }}
            >
              {heroSlide.location}
            </motion.figcaption>
          </AnimatePresence>
        </figure>

        <div className="wrap gallery-page__body">
          <div className="gallery-story">
            <div>
              <p className="eyebrow">Вдохновение для поездки</p>
              <h2 className="display">Места, которые<br /><em>остаются с нами.</em></h2>
              <p className="gallery-page__lead">От горных дорог Кавказа до тихих озёр Карелии — собрали места в России, куда хочется отправиться за новыми впечатлениями. Каждый кадр — идея для путешествия.</p>
            </div>
            <div className="gallery-filters">
              <p className="gallery-filters__title">Выбрать настроение</p>
              <div aria-label="Фильтры фотографий" className="filter-row" role="group">
                {categories.map((category) => {
                  const count = category === "Все" ? photos.length : photos.filter((photo) => photo.category === category).length;
                  return (
                    <button
                      aria-pressed={filter === category}
                      className="filter-chip"
                      key={category}
                      onClick={() => setFilter(category)}
                      type="button"
                    >
                      <span>{category === "Все" ? "Все впечатления" : category}</span>
                      <small>{String(count).padStart(2, "0")}</small>
                      <ArrowRight size={15} aria-hidden="true" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div aria-live="polite" className="gallery-grid">
            <AnimatePresence mode="popLayout" initial={false}>
              {visiblePhotos.map((photo) => (
                <motion.article
                  className="photo-card"
                  key={photo.image}
                  layout={!reduce}
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: reduce ? 0 : 0.3 }}
                >
                  <button
                    aria-label={`Открыть фотографию: ${photo.title}`}
                    className="photo-card__button"
                    onClick={() => setActivePhoto(photo)}
                    type="button"
                  >
                    <span className="photo-card__image">
                      <Image src={photo.image} alt={photo.alt} width={photo.width} height={photo.height} sizes="(max-width: 640px) 50vw, (max-width: 900px) 50vw, 33vw" />
                      <span className="photo-card__open" aria-hidden="true"><ArrowUpRight size={17} /></span>
                    </span>
                    <span className="photo-card__caption">
                      <span className="photo-card__title">{photo.title}</span>
                      <span className="photo-card__location">{photo.location}</span>
                    </span>
                  </button>
                  <a className="photo-card__credit" href={photo.source} target="_blank" rel="noreferrer">Фото: {photo.credit} · Unsplash</a>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>

          <div className="gallery-page__footer">
            <Link href="/" className="button"><ArrowLeft size={16} aria-hidden="true" /> На главную</Link>
            <span>Вдохновение для маршрутов · программа поездок уточняется отдельно</span>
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
              <Image src={activePhoto.image} alt={activePhoto.alt} width={activePhoto.width} height={activePhoto.height} sizes="100vw" priority />
              <figcaption className="lightbox__caption">{activePhoto.title} · {activePhoto.category}</figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
