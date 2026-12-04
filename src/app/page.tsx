import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SiteHeader } from "@/components/SiteHeader";
import { HeroCopy, RouteTrace } from "@/components/HeroCopy";

const principles = [
  {
    number: "01",
    title: "Маршрут с чувством места",
    text: "Не гнаться за километрами, а находить то, ради чего хочется свернуть с привычного пути.",
    image: "/images/city-road.jpg",
    alt: "Дорога по солнечному историческому городу",
  },
  {
    number: "02",
    title: "Автомобиль — часть истории",
    text: "Красивая машина задаёт настроение поездки, но главное всё равно происходит за окном.",
    image: "/images/city-cars.jpg",
    alt: "Автомобили клуба у исторической архитектуры",
  },
  {
    number: "03",
    title: "Время на впечатления",
    text: "Остановиться, рассмотреть, задержаться за кофе — у хорошей поездки нет лишних минут.",
    image: "/images/town-hall.jpg",
    alt: "Светлая городская архитектура в солнечный день",
  },
];

const steps = [
  { number: "01", title: "Знакомимся", text: "Обсуждаем ваши ожидания, ритм и то, что хочется увидеть в дороге." },
  { number: "02", title: "Собираем маршрут", text: "Продумываем остановки и детали пути — без выдуманных расписаний и спешки." },
  { number: "03", title: "Отправляемся", text: "Остаётся сесть за руль, смотреть по сторонам и наслаждаться дорогой." },
];

export default function Home() {
  return (
    <main>
      <section className="hero" id="top" aria-labelledby="hero-title">
        <picture className="hero__picture">
          <source media="(max-width: 640px)" srcSet="/images/porsche-mobile-full.jpg" />
          <img className="hero__image" src="/images/city-cars.jpg" alt="Спортивные автомобили клуба на фоне исторического города" fetchPriority="high" />
        </picture>
        <div className="hero__wash" aria-hidden="true" />
        <SiteHeader />
        <div className="hero__content wrap">
          <HeroCopy />
        </div>
        <RouteTrace />
      </section>

      <section className="section" id="approach">
        <div className="wrap">
          <Reveal className="intro">
            <div>
              <p className="eyebrow">Подход MaxxEvo Tour</p>
              <h2 className="display">Роскошь —<br /><em>не торопиться.</em></h2>
            </div>
            <div className="intro__text">
              <p><strong>Мы создаём автомобильные путешествия, в которых важен весь путь.</strong> Красивые дороги, интересные места и комфорт складываются в цельное впечатление — без гонки за точками на карте.</p>
            </div>
          </Reveal>
          <div className="principles">
            {principles.map((item, index) => (
              <Reveal key={item.number} delay={index * 0.08}>
                <article className="principle">
                  <Image src={item.image} alt={item.alt} width={1100} height={850} sizes="(max-width: 640px) 100vw, (max-width: 900px) 33vw, 33vw" />
                  <div className="principle__body">
                    <span className="principle__number">{item.number} / 03</span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight video-band">
        <div className="wrap video-band__grid">
          <Reveal>
            <p className="eyebrow">Ритм дороги</p>
            <h2 className="display">Пусть маршрут<br /><em>живёт.</em></h2>
            <p>Меняются пейзажи, свет и настроение. Самые запоминающиеся моменты часто случаются между пунктами назначения.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="video-band__frame">
              <video controls playsInline preload="metadata" poster="/images/city-road.jpg" aria-label="Видео дороги из путешествия MaxxEvo Tour">
                <source src="/video/road-journey.mp4" type="video/mp4" />
                Ваш браузер не поддерживает воспроизведение видео.
              </video>
            </div>
            <div className="video-band__caption"><span>Кадры из поездки</span><span>Съёмка на маршруте</span></div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap gallery-preview">
          <Reveal className="gallery-preview__copy">
            <p className="eyebrow">Альбом путешествий</p>
            <h2 className="display">Места,<br />которые<br /><em>остаются.</em></h2>
            <p>Города, дороги и моменты из поездок MaxxEvo Tour. Фотографии можно рассмотреть целиком — без обрезки.</p>
            <Link className="button gallery-preview__link" href="/directions">Открыть галерею <ArrowRight size={16} aria-hidden="true" /></Link>
          </Reveal>
          <Reveal className="gallery-preview__photos" delay={0.12}>
            <Image src="/images/domes-square.jpg" alt="Яркая историческая архитектура" width={720} height={720} sizes="(max-width: 640px) 45vw, 24vw" />
            <Image src="/images/old-street-square.jpg" alt="Архитектура старого города" width={720} height={720} sizes="(max-width: 640px) 45vw, 24vw" />
            <Image src="/images/tower-square.jpg" alt="Башня над городской площадью" width={720} height={720} sizes="(max-width: 640px) 45vw, 24vw" />
            <Image src="/images/porsche-mobile-square.jpg" alt="Белый Porsche на солнечной дороге" width={720} height={720} sizes="(max-width: 640px) 45vw, 24vw" />
          </Reveal>
        </div>
      </section>

      <section className="section steps" id="journey">
        <div className="wrap">
          <div className="steps__head">
            <Reveal>
              <p className="eyebrow">Всё начинается с идеи</p>
              <h2 className="section-heading display">Путь к путешествию<br /><em>простой.</em></h2>
            </Reveal>
            <Link className="button" href="/directions">Изучить направления <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
          <div className="steps__grid">
            {steps.map((step, index) => (
              <Reveal key={step.number} delay={index * 0.08}>
                <article className="step">
                  <span className="step__num">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="wide-photo" aria-label="Открытая дорога">
        <Image src="/images/city-drive.jpg" alt="Автомобиль едет по солнечному старому городу" fill sizes="100vw" />
        <div className="wide-photo__content">
          <p className="eyebrow">Не спешить. Смотреть. Чувствовать.</p>
          <h2 className="display">Иногда самое<br />важное —<br /><em>по пути.</em></h2>
          <Link className="button button--paper" href="/directions">Найти своё направление <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap contact">
          <Reveal>
            <p className="eyebrow">Ваш следующий маршрут</p>
            <h2 className="display">Куда бы вы<br /><em>поехали?</em></h2>
          </Reveal>
          <Reveal className="contact__aside" delay={0.1}>
            <p>Посмотрите фотографии городов и дорог, которые уже стали частью путешествий клуба. Направления здесь — галерея впечатлений, а не расписание туров.</p>
            <Link className="button" href="/directions">Перейти к направлениям <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </Reveal>
        </div>
      </section>

      <footer className="site-footer">
        <div className="wrap site-footer__inner">
          <span className="brand__name">MaxxEvo<small>TOUR</small></span>
          <span className="site-footer__legal">Авторские автомобильные путешествия</span>
          <div className="site-footer__links">
            <Link href="/directions">Галерея</Link>
            <a href="#approach">О клубе</a>
            <a href="#top">Наверх ↑</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
