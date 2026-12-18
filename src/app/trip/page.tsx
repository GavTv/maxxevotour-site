import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CarFront, MapPin } from "lucide-react";
import { citySlides } from "@/data/homura";
import { TicketFlip } from "@/components/TicketFlip";
import { TripScrollFallback } from "@/components/TripScrollFallback";

export const metadata = {
  title: "Ближайшая поездка — MaxxEvo Tour",
  description: "Маршрут Чехов — Серпухов — Таруса, 29–31 января 2027.",
};

function TicketImage({ city, className = "" }: { city: (typeof citySlides)[number]; className?: string }) {
  return <Image className={className} src={city.image} alt={city.title} fill sizes="(max-width: 600px) 90vw, 46vw" />;
}

export default function GalleryPage() {
  return (
    <main className="h-ticket-showcase">
      <div className="h-ticket-film" aria-hidden="true"><div className="h-ticket-film__progress" /></div>
      <TripScrollFallback />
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
              <div className="h-ticket-itinerary" aria-label="Программа поездки">
                <article className="h-ticket-itinerary__day">
                  <p className="h-ticket-itinerary__date">29 января (пятница)</p>
                  <h3>Литературные сокровища и релакс</h3>
                  <p className="h-ticket-itinerary__detail"><strong>11:00</strong> — Экскурсия в Музей-усадьбу.</p>
                  <p className="h-ticket-itinerary__detail"><strong>После обеда</strong> — Поездка в Чехов и посещение дворянской усадьбы.</p>
                  <p className="h-ticket-itinerary__detail"><strong>Вечером</strong> — Размещение в уютном СПА-отеле в живописном лесу.</p>
                </article>
                <article className="h-ticket-itinerary__day">
                  <p className="h-ticket-itinerary__date">30 января (суббота)</p>
                  <h3>Культурное погружение в Серпухове</h3>
                  <p className="h-ticket-itinerary__detail"><strong>12:00</strong> — Выезд из отеля в Серпухов. Нас ждёт насыщенный культурный день!</p>
                  <p className="h-ticket-itinerary__detail">Посещение Серпуховского историко-художественного музея, известного как «малая Третьяковка», а также других знаковых музеев и выставок.</p>
                </article>
                <article className="h-ticket-itinerary__day">
                  <p className="h-ticket-itinerary__date">31 января (воскресенье)</p>
                  <h3>Таруса — город вдохновения</h3>
                  <p className="h-ticket-itinerary__detail">Отправимся в Тарусу — город невероятной красоты и богатой истории, тесно связанной с жизнью выдающихся писателей и художников.</p>
                </article>
              </div>
              <ul className="h-ticket-route" aria-label="Города маршрута"><li><span>01</span><strong>Чехов</strong></li><li><span>02</span><strong>Серпухов</strong></li><li><span>03</span><strong>Таруса</strong></li></ul>
              <div className="h-ticket-trip-facts"><span><MapPin size={14} aria-hidden="true"/>29–31 января 2027</span><span><CarFront size={15} aria-hidden="true"/>Автопутешествие</span></div>
              <Link className="h-ticket-cta h-ticket-cta--route" href="https://t.me/maxxevotour" target="_blank" rel="noreferrer"><span className="h-ticket-cta__copy"><strong>Присоединиться и посмотреть маршрут</strong><small>Telegram · @maxxevotour</small></span><span className="h-ticket-cta__icon"><ArrowUpRight size={20} aria-hidden="true"/></span></Link>
            </div>
            <figure className="h-ticket-figure">
              <div className="h-ticket-reveal"><TicketFlip className="h-ticket-flip--coral" label="Билет на поездку Чехов — Серпухов — Таруса" front={
                <div className="h-ticket-shadow">
                  <article className="h-ticket-card h-ticket-card--coral">
                    <div className="h-ticket-stub"><span>29—31 января</span></div>
                    <div className="h-ticket-chamber h-ticket-chamber--poster">
                      <Image src="/images/january-2027-ticket.webp" alt="Старт 2027. Чехов — Серпухов — Таруса, 29–31 января" width={1000} height={1000}/>
                    </div>
                  </article>
                </div>
              } back={<div className="h-ticket-shadow"><article className="h-ticket-card h-ticket-card--coral h-ticket-card--coral-back"><span className="h-ticket-reverse__eyebrow">Маршрут · 29–31 января 2027</span><strong>Чехов<br/>Серпухов<br/>Таруса</strong><span>Три города · одна поездка</span></article></div>}/></div>
              <figcaption>Таруса · берег Оки</figcaption>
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
          <Link className="h-ticket-cta" href="/#contact">Обсудить поездку <ArrowUpRight size={17} aria-hidden="true"/></Link>
          <Link className="h-ticket-foot__home" href="/">MaxxEvo Tour · На главную</Link>
        </footer>
      </div>

      <nav className="h-ticket-hud" aria-label="Разделы галереи">
        <ol>
          <li><a href="#gallery-top"><span className="h-ticket-hud__n">⌃</span><span className="h-ticket-hud__label">Начало</span></a></li>
          <li><a href="#trip"><span className="h-ticket-hud__n">1</span><span className="h-ticket-hud__label">Поездка</span></a></li>
          <li><a href="#deck"><span className="h-ticket-hud__n">2</span><span className="h-ticket-hud__label">Веер</span></a></li>
        </ol>
      </nav>
    </main>
  );
}
