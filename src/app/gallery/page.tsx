import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { citySlides } from "@/data/homura";

export const metadata = {
  title: "Галерея городов — MaxxEvo Tour",
  description: "Фотографии городов и маршрутов MaxxEvo Tour по России.",
};

export default function GalleryPage() {
  return (
    <main className="h-gallery">
      <header className="h-gallery__header">
        <div className="h-gallery__header-inner">
          <Link className="h-gallery__brand" href="/" aria-label="MaxxEvo Tour — главная">
            <span>MaxxEvo</span><small>TOUR</small>
          </Link>
          <Link className="h-gallery__back" href="/">
            <ArrowLeft size={16} aria-hidden="true" /> На главную
          </Link>
        </div>
      </header>

      <section className="h-gallery__content" aria-labelledby="gallery-title">
        <div className="h-gallery__intro">
          <p className="h-eyebrow"><span /> Россия в кадре</p>
          <h1 id="gallery-title">Галерея<br /><em>путешествий</em></h1>
          <p className="h-gallery__description">Города, дороги и места, которые хочется увидеть своими глазами.</p>
        </div>

        <div className="h-gallery__grid">
          {citySlides.map((city, index) => (
            <figure className={`h-gallery__item h-gallery__item--${index + 1}`} key={city.title}>
              <div className="h-gallery__image">
                <Image src={city.image} alt={city.title} fill priority={index === 0} sizes="(max-width: 600px) 48vw, (max-width: 900px) 48vw, 33vw" />
                <span className="h-gallery__caption">
                  <span>{city.title}</span>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </span>
              </div>
              <figcaption>{String(index + 1).padStart(2, "0")} / MaxxEvo Tour</figcaption>
            </figure>
          ))}
        </div>

        <Link className="h-button h-gallery__cta" href="/#contact">
          Обсудить поездку <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </section>
    </main>
  );
}
