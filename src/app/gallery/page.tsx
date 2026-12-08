import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { citySlides } from "@/data/homura";

export const metadata = {
  title: "Галерея городов — MaxxEvo Tour",
  description: "Города России в формате винтажных билетов MaxxEvo Tour.",
};

function TicketImage({ city, className = "" }: { city: (typeof citySlides)[number]; className?: string }) {
  return <Image className={className} src={city.image} alt={city.title} fill sizes="(max-width: 600px) 90vw, 46vw" />;
}

export default function GalleryPage() {
  const [kostroma, moscow, petersburg, kazan, yaroslavl, suzdal, novgorod, nizhny] = citySlides;

  return (
    <main className="h-ticket-showcase">
      <div className="h-ticket-film" aria-hidden="true"><div className="h-ticket-film__progress" /></div>
      <div className="h-ticket-wrap">
        <header className="h-ticket-hero" id="gallery-top">
          <div className="h-ticket-topline">
            <Link className="h-ticket-brand" href="/" aria-label="MaxxEvo Tour — главная"><span>MaxxEvo</span><small>TOUR</small></Link>
            <Link className="h-ticket-back" href="/"><ArrowLeft size={16} aria-hidden="true"/> На главную</Link>
          </div>
          <p className="h-ticket-eyebrow">В дорогу · пять дизайнов</p>
          <h1>Билеты в<br/><em>путешествие</em></h1>
          <p className="h-ticket-lede">Пять винтажных форматов, восемь городов и маршруты, которые начинаются с одного билета.</p>
          <ul className="h-ticket-support" aria-label="Особенности галереи">
            <li><span>Форма</span><strong className="h-ticket-flag--shape"/></li>
            <li><span>Движение</span><strong className="h-ticket-flag--scroll"/></li>
          </ul>
        </header>

        <div className="h-ticket-plates">
          <section className="h-ticket-plate" id="coral" aria-labelledby="ticket-coral-title">
            <div className="h-ticket-plate__head">
              <p className="h-ticket-tag">Дизайн 1 из 5</p>
              <h2 id="ticket-coral-title">Отрывной билет в Кострому</h2>
              <p>Корешок, пунктирная линия и полоса перфорации. Отрываем билет и отправляемся смотреть старые улицы.</p>
              <p className="h-ticket-spec">Перфорация · вырубные края · тень по силуэту</p>
            </div>
            <figure className="h-ticket-figure">
              <div className="h-ticket-shadow h-ticket-reveal">
                <article className="h-ticket-card h-ticket-card--coral">
                  <div className="h-ticket-stub"><span>В путь</span></div>
                  <div className="h-ticket-chamber">
                    <TicketImage city={kostroma} className="h-ticket-photo"/>
                    <div className="h-ticket-chamber__shade"/>
                    <p className="h-ticket-stars" aria-label="Пять звёзд"><span>★</span><span>★</span><span>★</span><span>★</span><span>★</span></p>
                    <h3>{kostroma.title.split(" · ")[0]}</h3>
                    <p className="h-ticket-meta">Городской маршрут · № 000001</p>
                  </div>
                </article>
              </div>
              <figcaption>Отрывной билет · Кострома</figcaption>
            </figure>
          </section>

          <section className="h-ticket-plate" id="kraft" aria-labelledby="ticket-kraft-title">
            <div className="h-ticket-plate__head">
              <p className="h-ticket-tag">Дизайн 2 из 5</p>
              <h2 id="ticket-kraft-title">Старинный билет с номером</h2>
              <p>Бумага с тёплой фактурой. Наведите курсор или коснитесь карточки, чтобы увидеть обратную сторону.</p>
              <p className="h-ticket-spec">Фактура · номер серии · переворот по нажатию</p>
            </div>
            <figure className="h-ticket-figure">
              <div className="h-ticket-flip h-ticket-reveal" tabIndex={0} role="group" aria-label="Билет в Москву. Наведите курсор или коснитесь, чтобы перевернуть.">
                <div className="h-ticket-flip__inner">
                  <div className="h-ticket-flip__face h-ticket-shadow">
                    <article className="h-ticket-card h-ticket-card--kraft">
                      <TicketImage city={moscow} className="h-ticket-photo"/>
                      <span className="h-ticket-kraft__no">№ 000100</span>
                      <span className="h-ticket-kraft__city">Москва</span>
                      <span className="h-ticket-kraft__admit">В один конец</span>
                    </article>
                  </div>
                  <div className="h-ticket-flip__face h-ticket-flip__face--back h-ticket-shadow">
                    <article className="h-ticket-card h-ticket-card--kraft h-ticket-card--back">
                      <span>Следующая остановка</span><strong>{moscow.title}</strong><small>MaxxEvo Tour · 000100</small>
                    </article>
                  </div>
                </div>
              </div>
              <figcaption>Наведите или коснитесь, чтобы перевернуть билет</figcaption>
            </figure>
          </section>

          <section className="h-ticket-plate" id="ribbed" aria-labelledby="ticket-ribbed-title">
            <div className="h-ticket-plate__head">
              <p className="h-ticket-tag">Дизайн 3 из 5</p>
              <h2 id="ticket-ribbed-title">Рифлёный билет в Петербург</h2>
              <p>Рельефные края, вырубка сверху и двойная рамка вокруг главного кадра.</p>
              <p className="h-ticket-spec">Полосатая печать · верхняя вырубка · двойная рамка</p>
            </div>
            <figure className="h-ticket-figure">
              <div className="h-ticket-shadow h-ticket-shadow--ribbed h-ticket-reveal">
                <article className="h-ticket-card h-ticket-card--ribbed">
                  <div className="h-ticket-rib" aria-hidden="true"/>
                  <div className="h-ticket-ribbed__body">
                    <TicketImage city={petersburg} className="h-ticket-photo"/>
                    <p className="h-ticket-ribbed__no">Билет № 000200</p>
                    <h3>{petersburg.title.split(" · ")[0]}</h3>
                    <p className="h-ticket-ribbed__terms">Действителен в день поездки</p>
                  </div>
                  <div className="h-ticket-rib" aria-hidden="true"/>
                </article>
              </div>
              <figcaption>Рифлёные края и билетная рамка</figcaption>
            </figure>
          </section>

          <section className="h-ticket-plate" id="banner" aria-labelledby="ticket-banner-title">
            <div className="h-ticket-plate__head">
              <p className="h-ticket-tag">Дизайн 4 из 5</p>
              <h2 id="ticket-banner-title">Баннерный билет в Казань</h2>
              <p>Широкий формат, фотография на всю площадь и отдельная светлая полоса отрывного билета.</p>
              <p className="h-ticket-spec">Широкий кадр · терракотовая печать · жёсткая тень</p>
            </div>
            <figure className="h-ticket-figure">
              <div className="h-ticket-shadow h-ticket-shadow--banner h-ticket-reveal">
                <article className="h-ticket-card h-ticket-card--banner">
                  <TicketImage city={kazan} className="h-ticket-photo"/>
                  <div className="h-ticket-banner__top"><span>000300</span><span>MaxxEvo Tour</span></div>
                  <div className="h-ticket-banner__main"><h3>{kazan.title.split(" · ")[0]}</h3><span>Путешествие начинается</span></div>
                  <p className="h-ticket-banner__admit">Билет в Казань</p>
                </article>
              </div>
              <figcaption>Широкий билет · Казань</figcaption>
            </figure>
          </section>

          <section className="h-ticket-plate h-ticket-plate--deck" id="deck" aria-labelledby="ticket-deck-title">
            <div className="h-ticket-plate__head">
              <p className="h-ticket-tag">Дизайн 5 из 5</p>
              <h2 id="ticket-deck-title">Веер городских маршрутов</h2>
              <p>Билеты начинаются одной стопкой. Продолжайте прокручивать, и они раскроются веером.</p>
              <p className="h-ticket-spec">Прилипшая сцена · анимация от прокрутки · восемь городов</p>
            </div>
            <div className="h-ticket-deck">
              <div className="h-ticket-deck__stage">
                {citySlides.map((city, index) => (
                  <div className={`h-ticket-deck__card h-ticket-deck__card--${index + 1} h-ticket-shadow`} key={city.title}>
                    <article className="h-ticket-card h-ticket-card--gold" aria-label={`${city.title}, билет ${String(index + 1).padStart(3, "0")}`}>
                      <TicketImage city={city} className="h-ticket-photo"/>
                      <p className="h-ticket-gold__top">✦ MaxxEvo Tour · Россия ✦</p>
                      <h3>{city.title.split(" · ")[0]}</h3>
                      <p className="h-ticket-gold__foot"><span>В путь</span><span>№ {String(index + 401).padStart(6, "0")}</span></p>
                    </article>
                  </div>
                ))}
                <p className="h-ticket-deck__hint">Прокрутите, чтобы раскрыть билеты</p>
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
          <li><a href="#coral"><span className="h-ticket-hud__n">1</span><span className="h-ticket-hud__label">Кострома</span></a></li>
          <li><a href="#kraft"><span className="h-ticket-hud__n">2</span><span className="h-ticket-hud__label">Москва</span></a></li>
          <li><a href="#ribbed"><span className="h-ticket-hud__n">3</span><span className="h-ticket-hud__label">Петербург</span></a></li>
          <li><a href="#banner"><span className="h-ticket-hud__n">4</span><span className="h-ticket-hud__label">Казань</span></a></li>
          <li><a href="#deck"><span className="h-ticket-hud__n">5</span><span className="h-ticket-hud__label">Веер</span></a></li>
        </ol>
      </nav>
    </main>
  );
}
