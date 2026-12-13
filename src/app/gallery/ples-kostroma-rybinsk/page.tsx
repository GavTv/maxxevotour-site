import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

const albumUrl = "https://disk.yandex.ru/d/6ejG7vreGbql7A";
const imageRoot = "/images/trips/ples-kostroma-rybinsk";

const photos = [
  { src: "kostroma-church.webp", alt: "Белый храм с синими и золотыми куполами", caption: "Кострома · белые храмы", layout: "portrait" },
  { src: "ples-river-boat.webp", alt: "Лодка у берега реки", caption: "У воды", layout: "wide" },
  { src: "old-belltower.webp", alt: "Старинная колокольня среди зелени", caption: "Архитектура городов", layout: "portrait" },
  { src: "city-square.webp", alt: "Старинная площадь и автомобили", caption: "Городская остановка", layout: "wide" },
  { src: "cars-on-road.webp", alt: "Дорога и автомобили участников поездки", caption: "Автомобильный маршрут", layout: "portrait" },
  { src: "river-embankment.webp", alt: "Памятник на набережной у реки", caption: "На набережной", layout: "portrait" },
  { src: "volga-boats.webp", alt: "Речные суда на Волге", caption: "Волжские берега", layout: "wide" },
  { src: "town-model.webp", alt: "Макет исторического города", caption: "История в деталях", layout: "portrait" },
  { src: "travelers-by-river.webp", alt: "Участники поездки на берегу реки", caption: "Остановка у воды", layout: "wide" },
  { src: "cars-in-the-city.webp", alt: "Автомобили на фоне исторического храма", caption: "Город и автомобили", layout: "wide" },
  { src: "lime-car-road.webp", alt: "Салатовый спортивный автомобиль на трассе", caption: "В дороге", layout: "wide" },
  { src: "city-belltower.webp", alt: "Высокая колокольня в старом городе", caption: "Городской силуэт", layout: "portrait" },
  { src: "classic-cars-street.webp", alt: "Классические автомобили на старой улице", caption: "На старых улицах", layout: "wide" },
  { src: "cars-by-monastery.webp", alt: "Автомобили у старинного монастыря", caption: "Остановка по пути", layout: "wide" },
  { src: "wooden-church.webp", alt: "Деревянная церковная архитектура", caption: "Деревянное зодчество", layout: "portrait" },
  { src: "church-interior.webp", alt: "Росписи и детали церковного интерьера", caption: "Культурные открытия", layout: "wide" },
  { src: "red-car-road.webp", alt: "Красный автомобиль на загородной дороге", caption: "Дорога между городами", layout: "wide" },
  { src: "river-park.webp", alt: "Зелёный берег и деревья у реки", caption: "Природа маршрута", layout: "wide" },
  { src: "cars-under-trees.webp", alt: "Автомобиль на тенистой дороге", caption: "В пути", layout: "portrait" },
];

export const metadata = {
  title: "Плёс — Кострома — Рыбинск · Фотоальбом MaxxEvo Tour",
  description: "20 фотографий автопутешествия MaxxEvo Tour по маршруту Плёс — Кострома — Рыбинск.",
};

export default function PlesKostromaRybinskGallery() {
  return (
    <main className="trip-gallery">
      <header className="trip-gallery__top">
        <Link className="trip-gallery__brand" href="/" aria-label="MaxxEvo Tour — главная"><strong>MaxxEvo</strong><span>TOUR</span></Link>
        <Link className="trip-gallery__back" href="/#properties"><ArrowLeft size={15} aria-hidden="true"/> Все маршруты</Link>
      </header>

      <section className="trip-gallery__hero" aria-labelledby="trip-gallery-title">
        <picture><source media="(max-width: 700px)" srcSet={`${imageRoot}/mobile/road-convoy.webp`} type="image/webp"/><Image src={`${imageRoot}/road-convoy.webp`} alt="Автомобили участников едут по извилистой дороге" fill priority sizes="100vw" /></picture>
        <div className="trip-gallery__hero-shade" />
        <div className="trip-gallery__hero-copy">
          <p>Фотоальбом поездки · май 2026</p>
          <h1 id="trip-gallery-title">Плёс — Кострома — Рыбинск</h1>
          <a href="#trip-photos">Смотреть фотографии <ArrowUpRight size={17} aria-hidden="true"/></a>
        </div>
        <span className="trip-gallery__hero-index" aria-hidden="true">MaxxEvo Tour · Россия</span>
      </section>

      <section className="trip-gallery__body" id="trip-photos" aria-labelledby="trip-photos-title">
        <div className="trip-gallery__intro">
          <p className="trip-gallery__eyebrow">Впечатления в дороге</p>
          <h2 id="trip-photos-title">Маршрут<br/><em>в фотографиях</em></h2>
          <p>Города, река и дорога — 20 кадров из поездки Плёс — Кострома — Рыбинск.</p>
        </div>
        <div className="trip-gallery__grid">
          {photos.map((photo) => (
            <figure className={`trip-gallery__photo trip-gallery__photo--${photo.layout}`} key={photo.src}>
              <div className="trip-gallery__image">
                <picture><source media="(max-width: 700px)" srcSet={`${imageRoot}/mobile/${photo.src}`} type="image/webp"/><Image src={`${imageRoot}/${photo.src}`} alt={photo.alt} fill sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 25vw" loading="lazy" /></picture>
              </div>
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
        <div className="trip-gallery__source">
          <p>Полный архив поездки</p>
          <a href={albumUrl} target="_blank" rel="noreferrer">Открыть альбом на Яндекс Диске <ArrowUpRight size={16} aria-hidden="true"/></a>
        </div>
      </section>

      <footer className="trip-gallery__footer">
        <Link href="/gallery/#deck">Веер городских маршрутов <ArrowUpRight size={16} aria-hidden="true"/></Link>
        <Link href="/">MaxxEvo Tour · На главную</Link>
      </footer>
    </main>
  );
}
