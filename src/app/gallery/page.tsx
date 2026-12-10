import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CarFront, MapPin } from "lucide-react";
import { citySlides } from "@/data/homura";
import { TicketFlip } from "@/components/TicketFlip";

export const metadata = {
  title: "Галерея городов — MaxxEvo Tour",
  description: "Города России в формате винтажных билетов MaxxEvo Tour.",
};

function TicketImage({ city, className = "" }: { city: (typeof citySlides)[number]; className?: string }) {
  return <Image className={className} src={city.image} alt={city.title} fill sizes="(max-width: 600px) 90vw, 46vw" />;
}

export default function GalleryPage() {
  const [, moscow, petersburg, kazan, yaroslavl, suzdal, novgorod, nizhny] = citySlides;

  return (
    <main className="h-ticket-showcase">
      <div className="h-ticket-film" aria-hidden="true"><div className="h-ticket-film__progress" /></div>
      <div className="h-ticket-wrap">
        <header className="h-ticket-hero" id="gallery-top">
          <div className="h-ticket-topline">
            <Link className="h-ticket-brand" href="/" aria-label="MaxxEvo Tour — главная"><span>MaxxEvo</span><small>TOUR</small></Link>
            <nav className="h-ticket-nav" aria-label="Навигация по маршрутам"><Link href="#trip"><span>01</span> Поездка</Link><Link href="#deck"><span>02</span> Города</Link><Link className="h-ticket-back" href="/"><ArrowLeft size={15} aria-hidden="true"/> На главную</Link></nav>
          </div>
          <p className="h-ticket-eyebrow">Маршруты и города России</p>
          <h1>Билеты в<br/><em>путешествие</em></h1>
          <p className="h-ticket-lede">Города России и маршруты, которые начинаются с одного билета.</p>
        </header>

        <div className="h-ticket-plates">
          <section className="h-ticket-plate" id="trip" aria-labelledby="ticket-trip-title">
            <div className="h-ticket-plate__head">
              <p className="h-ticket-tag">Наша следующая поездка</p>
              <h2 id="ticket-trip-title">Чехов — Серпухов — Таруса</h2>
              <p>Три зимних дня за рулём: Чехов, Серпухов и Таруса. Исторические улицы, культурные места и просторные виды на Оку — маршрут, в котором дорога становится частью путешествия.</p>
              <ul className="h-ticket-route" aria-label="Города маршрута"><li><span>01</span><strong>Чехов</strong></li><li><span>02</span><strong>Серпухов</strong></li><li><span>03</span><strong>Таруса</strong></li></ul>
              <div className="h-ticket-trip-facts"><span><MapPin size={14} aria-hidden="true"/>29–31 января 2027</span><span><CarFront size={15} aria-hidden="true"/>Автопутешествие</span></div>
              <Link className="h-ticket-cta h-ticket-cta--route" href="https://t.me/maxxevotour" target="_blank" rel="noreferrer"><span className="h-ticket-cta__copy"><strong>Присоединиться и посмотреть маршрут</strong><small>Telegram · maxxevotour</small></span><span className="h-ticket-cta__icon"><ArrowUpRight size={20} aria-hidden="true"/></span></Link>
            </div>
            <figure className="h-ticket-figure">
              <div className="h-ticket-reveal"><TicketFlip className="h-ticket-flip--coral" label="Билет на поездку Чехов — Серпухов — Таруса" front={<div className="h-ticket-shadow"><article className="h-ticket-card h-ticket-card--coral"><div className="h-ticket-stub"><span>29—31 января</span></div><div className="h-ticket-chamber"><Image className="h-ticket-photo" src="/images/tarusa-oka.jpg" alt="Река Ока у Тарусы, один из городов маршрута" fill sizes="(max-width: 600px) 90vw, 46vw"/><div className="h-ticket-chamber__shade"/><picture className="h-ticket-trip-car" aria-hidden="true"><source media="(max-width: 700px)" srcSet="/images/chekhov-trip-car-mobile.webp" type="image/webp"/><img src="/images/chekhov-trip-car.webp" alt="" decoding="async"/></picture><h3>Таруса</h3><p className="h-ticket-meta">Чехов · Серпухов · Таруса</p></div></article></div>} back={<div className="h-ticket-shadow"><article className="h-ticket-card h-ticket-card--coral h-ticket-card--coral-back"><span className="h-ticket-reverse__eyebrow">Маршрут · 29–31 января 2027</span><strong>Чехов<br/>Серпухов<br/>Таруса</strong><span>Три города · одна поездка</span></article></div>}/></div>
              <figcaption>Таруса · берег Оки</figcaption>
            </figure>
          </section>

          <section className="h-ticket-plate" id="kraft" aria-labelledby="ticket-kraft-title">
            <div className="h-ticket-plate__head">
              <h2 id="ticket-kraft-title">Старинный билет с номером</h2>
              <p>Бумага с тёплой фактурой и номером серии.</p>
            </div>
            <figure className="h-ticket-figure">
              <div className="h-ticket-reveal"><TicketFlip label="Билет в Москву" front={<div className="h-ticket-shadow"><article className="h-ticket-card h-ticket-card--kraft"><TicketImage city={moscow} className="h-ticket-photo"/><span className="h-ticket-kraft__no">№ 000100</span><span className="h-ticket-kraft__city">Москва</span><span className="h-ticket-kraft__admit">В один конец</span></article></div>} back={<div className="h-ticket-shadow"><article className="h-ticket-card h-ticket-card--kraft h-ticket-card--back"><span>Следующая остановка</span><strong>{moscow.title}</strong><small>MaxxEvo Tour · 000100</small></article></div>}/></div>
            </figure>
          </section>

          <section className="h-ticket-plate" id="ribbed" aria-labelledby="ticket-ribbed-title">
            <div className="h-ticket-plate__head">
              <h2 id="ticket-ribbed-title">Рифлёный билет в Петербург</h2>
              <p>Рельефные края, вырубка сверху и двойная рамка вокруг главного кадра.</p>
            </div>
            <figure className="h-ticket-figure">
              <div className="h-ticket-reveal"><TicketFlip className="h-ticket-flip--ribbed" label="Билет в Санкт-Петербург" front={<div className="h-ticket-shadow h-ticket-shadow--ribbed"><article className="h-ticket-card h-ticket-card--ribbed"><div className="h-ticket-rib" aria-hidden="true"/><div className="h-ticket-ribbed__body"><TicketImage city={petersburg} className="h-ticket-photo"/><p className="h-ticket-ribbed__no">Билет № 000200</p><h3>{petersburg.title.split(" · ")[0]}</h3><p className="h-ticket-ribbed__terms">Действителен в день поездки</p></div><div className="h-ticket-rib" aria-hidden="true"/></article></div>} back={<div className="h-ticket-shadow h-ticket-shadow--ribbed"><article className="h-ticket-card h-ticket-card--ribbed h-ticket-card--ribbed-back"><div className="h-ticket-rib" aria-hidden="true"/><div className="h-ticket-ribbed__body"><span>Следующая остановка</span><strong>{petersburg.title}</strong><small>Петербург · билет № 000200</small></div><div className="h-ticket-rib" aria-hidden="true"/></article></div>}/></div>
              <figcaption>Рифлёные края и билетная рамка</figcaption>
            </figure>
          </section>

          <section className="h-ticket-plate" id="banner" aria-labelledby="ticket-banner-title">
            <div className="h-ticket-plate__head">
              <h2 id="ticket-banner-title">Баннерный билет в Казань</h2>
              <p>Широкий формат, фотография на всю площадь и отдельная светлая полоса отрывного билета.</p>
            </div>
            <figure className="h-ticket-figure">
              <div className="h-ticket-reveal"><TicketFlip className="h-ticket-flip--banner" label="Билет в Казань" front={<div className="h-ticket-shadow h-ticket-shadow--banner"><article className="h-ticket-card h-ticket-card--banner"><TicketImage city={kazan} className="h-ticket-photo"/><div className="h-ticket-banner__top"><span>000300</span><span>MaxxEvo Tour</span></div><div className="h-ticket-banner__main"><h3>{kazan.title.split(" · ")[0]}</h3><span>Путешествие начинается</span></div><p className="h-ticket-banner__admit">Билет в Казань</p></article></div>} back={<div className="h-ticket-shadow h-ticket-shadow--banner"><article className="h-ticket-card h-ticket-card--banner h-ticket-card--banner-back"><span>Город на Волге</span><strong>{kazan.title}</strong><small>Билет № 000300 · MaxxEvo Tour</small></article></div>}/></div>
              <figcaption>Широкий билет · Казань</figcaption>
            </figure>
          </section>

          <section className="h-ticket-plate h-ticket-plate--deck" id="deck" aria-labelledby="ticket-deck-title">
            <div className="h-ticket-plate__head">
              <h2 id="ticket-deck-title">Веер городских маршрутов</h2>
              <p>Билеты начинаются одной стопкой. Продолжайте прокручивать, и они раскроются веером.</p>
            </div>
            <div className="h-ticket-deck">
              <div className="h-ticket-deck__stage">
                {citySlides.map((city, index) => (
                  <div className={`h-ticket-deck__card h-ticket-deck__card--${index + 1}`} key={city.title}>
                    <TicketFlip className="h-ticket-flip--gold" label={`Билет: ${city.title}`} front={<div className="h-ticket-shadow"><article className="h-ticket-card h-ticket-card--gold"><TicketImage city={city} className="h-ticket-photo"/><p className="h-ticket-gold__top">✦ MaxxEvo Tour · Россия ✦</p><h3>{city.title.split(" · ")[0]}</h3><p className="h-ticket-gold__foot"><span>В путь</span><span>№ {String(index + 401).padStart(6, "0")}</span></p></article></div>} back={<div className="h-ticket-shadow"><article className="h-ticket-card h-ticket-card--gold h-ticket-card--gold-back"><span>Следующая остановка</span><strong>{city.title}</strong><small>MaxxEvo Tour · Россия</small><span className="h-ticket-gold__foot">Билет № {String(index + 401).padStart(6, "0")}</span></article></div>}/>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        <footer className="h-ticket-foot">
          <p>Восемь городов России — восемь поводов отправиться в дорогу.</p>
          <Link className="h-ticket-cta" href="/#contact">Обсудить поездку <ArrowUpRight size={17} aria-hidden="true"/></Link>
          <Link className="h-ticket-foot__home" href="/">MaxxEvo Tour · На главную</Link>
        </footer>
      </div>

      <nav className="h-ticket-hud" aria-label="Разделы галереи">
        <ol>
          <li><a href="#gallery-top"><span className="h-ticket-hud__n">⌃</span><span className="h-ticket-hud__label">Начало</span></a></li>
          <li><a href="#trip"><span className="h-ticket-hud__n">1</span><span className="h-ticket-hud__label">Поездка</span></a></li>
          <li><a href="#kraft"><span className="h-ticket-hud__n">2</span><span className="h-ticket-hud__label">Москва</span></a></li>
          <li><a href="#ribbed"><span className="h-ticket-hud__n">3</span><span className="h-ticket-hud__label">Петербург</span></a></li>
          <li><a href="#banner"><span className="h-ticket-hud__n">4</span><span className="h-ticket-hud__label">Казань</span></a></li>
          <li><a href="#deck"><span className="h-ticket-hud__n">5</span><span className="h-ticket-hud__label">Веер</span></a></li>
        </ol>
      </nav>
    </main>
  );
}
