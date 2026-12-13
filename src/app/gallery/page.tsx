import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { tripGalleryAlbums, tripGalleryImageRoot } from "@/data/trip-galleries";

export const metadata = {
  title: "Фотоальбомы поездок — MaxxEvo Tour",
  description: "Фотографии автопутешествий MaxxEvo Tour по городам России.",
};

export default function GalleryAlbumsPage() {
  return (
    <main className="trip-albums">
      <header className="trip-albums__header">
        <Link className="trip-albums__brand" href="/" aria-label="MaxxEvo Tour — главная"><strong>MaxxEvo</strong><span>TOUR</span></Link>
        <Link className="trip-albums__back" href="/"><ArrowLeft size={15} aria-hidden="true"/> На главную</Link>
      </header>

      <section className="trip-albums__main" aria-labelledby="albums-title">
        <div className="trip-albums__intro">
          <p className="trip-albums__eyebrow">Архив поездок · MaxxEvo Tour</p>
          <h1 id="albums-title">Города<br/><em>в фотографиях</em></h1>
          <p>Выберите альбом, чтобы открыть фотографии отдельного путешествия.</p>
        </div>

        <div className="trip-albums__grid">
          {tripGalleryAlbums.map((album, index) => {
            const imageRoot = tripGalleryImageRoot(album.slug);
            return (
              <Link className="trip-album-card" href={`/gallery/${album.slug}/`} key={album.slug}>
                <div className="trip-album-card__image">
                  <picture>
                    <source media="(max-width: 700px)" srcSet={`${imageRoot}/${album.coverMobile}`} type="image/webp"/>
                    <Image src={`${imageRoot}/${album.cover}`} alt={album.coverAlt} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" priority={index === 0}/>
                  </picture>
                  <span className="trip-album-card__shade"/>
                  <span className="trip-album-card__count">{album.photoCount} фотографий</span>
                  <span className="trip-album-card__open">Открыть альбом <span><ArrowUpRight size={19} aria-hidden="true"/></span></span>
                </div>
                <div className="trip-album-card__details">
                  <div><p>{album.date}</p><h2>{album.title}</h2></div>
                  <ArrowUpRight size={20} aria-hidden="true"/>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <footer className="trip-albums__footer">
        <span>MaxxEvo Tour · Автопутешествия по России</span>
        <Link href="/trip/#deck">Веер городских маршрутов <ArrowUpRight size={15} aria-hidden="true"/></Link>
      </footer>
    </main>
  );
}
