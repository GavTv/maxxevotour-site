import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { tripGalleryAlbums, tripGalleryImageRoot } from "@/data/trip-galleries";

type GalleryPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return tripGalleryAlbums.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: GalleryPageProps) {
  const { slug } = await params;
  const album = tripGalleryAlbums.find((item) => item.slug === slug);
  if (!album) return { title: "Фотоальбом — MaxxEvo Tour" };
  return {
    title: `${album.title} · Фотоальбом MaxxEvo Tour`,
    description: `${album.photoCount} фотографий автопутешествия MaxxEvo Tour: ${album.title}.`,
  };
}

export default async function TripGalleryPage({ params }: GalleryPageProps) {
  const { slug } = await params;
  const album = tripGalleryAlbums.find((item) => item.slug === slug);
  if (!album) notFound();

  const imageRoot = tripGalleryImageRoot(album.slug);

  return (
    <main className="trip-gallery">
      <header className="trip-gallery__top">
        <Link className="trip-gallery__brand" href="/" aria-label="MaxxEvo Tour — главная"><strong>MaxxEvo</strong><span>TOUR</span></Link>
        <Link className="trip-gallery__back" href="/gallery/"><ArrowLeft size={15} aria-hidden="true"/> Все альбомы</Link>
      </header>

      <section className="trip-gallery__hero" aria-labelledby="trip-gallery-title">
        <picture>
          <source media="(max-width: 700px)" srcSet={`${imageRoot}/${album.coverMobile}`} type="image/webp"/>
          <Image src={`${imageRoot}/${album.cover}`} alt={album.coverAlt} fill priority sizes="100vw" />
        </picture>
        <div className="trip-gallery__hero-shade" />
        <div className="trip-gallery__hero-copy">
          <p>Фотоальбом поездки · {album.date}</p>
          <h1 id="trip-gallery-title">{album.title}</h1>
          <a href="#trip-photos">Смотреть фотографии <ArrowUpRight size={17} aria-hidden="true"/></a>
        </div>
        <span className="trip-gallery__hero-index" aria-hidden="true">MaxxEvo Tour · Россия</span>
      </section>

      <section className="trip-gallery__body" id="trip-photos" aria-labelledby="trip-photos-title">
        <div className="trip-gallery__intro">
          <p className="trip-gallery__eyebrow">Впечатления в дороге</p>
          <h2 id="trip-photos-title">Маршрут<br/><em>в фотографиях</em></h2>
          <p>{album.description} {album.photoCount} кадров из поездки {album.title}.</p>
        </div>
        <div className="trip-gallery__grid">
          {album.photos.map((photo) => (
            <figure className={`trip-gallery__photo trip-gallery__photo--${photo.layout}`} key={photo.src}>
              <div className="trip-gallery__image">
                <picture>
                  <source media="(max-width: 700px)" srcSet={`${imageRoot}/mobile/${photo.src}`} type="image/webp"/>
                  <Image src={`${imageRoot}/${photo.src}`} alt={photo.alt} fill sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 25vw" loading="lazy" />
                </picture>
              </div>
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
        {album.sourceUrl && <div className="trip-gallery__source">
          <p>Полный архив поездки</p>
          <a href={album.sourceUrl} target="_blank" rel="noreferrer">Открыть альбом на Яндекс Диске <ArrowUpRight size={16} aria-hidden="true"/></a>
        </div>}
      </section>

      <footer className="trip-gallery__footer">
        <Link href="/gallery/">Все фотоальбомы <ArrowUpRight size={16} aria-hidden="true"/></Link>
        <Link href="/trip/#deck">Веер городских маршрутов <ArrowUpRight size={16} aria-hidden="true"/></Link>
        <Link href="/">MaxxEvo Tour · На главную</Link>
      </footer>
    </main>
  );
}
