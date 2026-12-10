"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, CarFront, Menu, X } from "lucide-react";
import { FormEvent, useEffect, useRef, useState } from "react";
import { PropertyCards } from "@/components/HomuraSections";
import { Reveal } from "@/components/Reveal";
import { testimonials } from "@/data/homura";

const reveal = { hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } };

function Mark({ light = true }: { light?: boolean }) { return <Link className={`homura-mark${light ? "" : " homura-mark--dark"}`} href="/" aria-label="MaxxEvo Tour — главная"><span className="homura-wordmark">MaxxEvo<small>TOUR</small></span></Link>; }
function Header() {
  const [open, setOpen] = useState(false);
  const links = [{ label: "Главная", href: "#top" }, { label: "Города", href: "#properties" }, { label: "Поездка", href: "/gallery/#trip" }, { label: "Галерея", href: "/gallery" }];
  return <header className="h-header"><div className="h-container h-header__inner"><Mark light={false}/><nav className="h-nav" aria-label="Основная навигация">{links.map(({ label, href }, i) => <a href={href} key={href}><span className="h-nav__index">0{i + 1}</span>{label}</a>)}<span className="h-nav__road" aria-hidden="true"><CarFront size={17}/></span></nav><a className="h-header__contact" href="#contact">Обсудить поездку <ArrowUpRight size={15}/></a><button className="h-menu" aria-label={open ? "Закрыть меню" : "Открыть меню"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button></div><AnimatePresence>{open && <motion.nav className="h-mobile-nav" initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }} transition={{ duration: .48, ease: [.22, 1, .36, 1] }} aria-label="Мобильная навигация"><Mark/><button onClick={() => setOpen(false)} aria-label="Закрыть меню"><X/></button><p className="h-mobile-nav__label">Выберите направление</p><span className="h-mobile-nav__road" aria-hidden="true"><CarFront size={20}/></span>{links.map(({ label, href }, i) => <motion.a key={href} href={href} onClick={() => setOpen(false)} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .12 + i * .07 }}><span><small>0{i + 1}</small>{label}</span><ArrowUpRight size={22}/></motion.a>)}<a className="h-mobile-nav__cta" href="#contact" onClick={() => setOpen(false)}>Обсудить поездку <ArrowUpRight size={17}/></a></motion.nav>}</AnimatePresence></header>;
}
function Eyebrow({ children }: { children: React.ReactNode }) { return <p className="h-eyebrow"><span/>{children}</p>; }
function SectionTitle({ label, title, copy }: { label: string; title: string; copy?: string }) { return <motion.div className="h-section-head" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: false, amount: .2 }} transition={{ duration: .8, ease: [.22, 1, .36, 1] }}><div><Eyebrow>{label}</Eyebrow><h2>{title}</h2></div>{copy && <p>{copy}</p>}</motion.div>; }

function HeroVideo() {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    element.src = window.matchMedia("(max-width: 900px)").matches
      ? "/videos/travel-loop-mobile.mp4"
      : "/videos/travel-loop.mp4";
    element.load();
    void element.play().catch(() => {});
  }, []);

  return <video ref={video} className="h-hero__video" autoPlay muted loop playsInline preload="none" poster="/images/travel-loop-poster.jpg" aria-hidden="true"/>;
}

export function HomuraHome({ slider }: { slider: React.ReactNode }) {
  const reduce = useReducedMotion(); const [formState, setFormState] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); const values = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Вопрос о путешествии — ${values.get("name")}`);
    const body = encodeURIComponent(`Имя: ${values.get("name")}\nЭлектронная почта: ${values.get("email")}\n\nСообщение: ${values.get("message")}`);
    window.location.href = `mailto:homura@info.com?subject=${subject}&body=${body}`; setFormState(true);
  }
  return <main className="homura">
    <Header/><section className="h-hero" id="top"><HeroVideo/><div className="h-hero__shade"/><picture className="h-hero__car" aria-hidden="true"><source media="(max-width: 700px)" srcSet="/images/hero-car-mobile.webp" type="image/webp"/><img src="/images/hero-car.webp" alt="" fetchPriority="high" decoding="async"/></picture><div className="h-container h-hero__content"><motion.div initial={reduce ? false : "hidden"} whileInView="visible" viewport={{ once: false, amount: .25 }} variants={{ visible: { transition: { staggerChildren: reduce ? 0 : .14, delayChildren: .18 } } }}><motion.p className="h-hero__eyebrow" variants={reveal}>Авторские путешествия по России</motion.p><motion.h1 variants={reveal}>Откройте Россию<br/><em>с новой стороны</em></motion.h1><motion.p className="h-hero__copy" variants={reveal}>Города, старинные улицы и красивые дороги страны — в путешествиях, которые хочется вспоминать.</motion.p><motion.a className="h-button h-button--light" href="#properties" variants={reveal}>Выбрать маршрут <ArrowUpRight size={17}/></motion.a></motion.div><motion.div className="h-hero__note" initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: false, amount: .25 }} transition={{ delay: 1.05, duration: .7 }}>Новые места.<br/>Яркие впечатления.</motion.div></div><motion.a className="h-scroll" href="#properties" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: false, amount: .25 }} transition={{ delay: 1.2 }}><span>Листайте, чтобы открыть</span><ArrowDownRight size={16}/></motion.a></section>

    <section className="h-properties h-section" id="properties"><div className="h-container"><SectionTitle label="Города" title="Россия начинается с путешествия" copy="Выбирайте города и маршруты, чтобы увидеть архитектуру, атмосферу и красоту разных уголков страны."/><PropertyCards/></div></section>
    {slider}
    <section className="h-testimonials h-section"><div className="h-container"><SectionTitle label="Впечатления гостей" title="Путешествия, которые остаются в памяти" copy="Читайте впечатления путешественников о дорогах, городах и открытиях, которые они сделали вместе с нами."/></div><div className="h-review-window" aria-label="Отзывы путешественников"><div className="h-review-track">{[...testimonials, ...testimonials].map((review, index) => <article className="h-review" key={`${review.name}-${index}`}><span className="h-quote-mark" aria-hidden="true">“</span><p>{review.quote}</p><div>{review.name}<span>{review.role}</span></div></article>)}</div></div></section>

    <section className="h-cta-band h-cta-band--photo"><Reveal className="h-container h-cta-band__inner"><div><Eyebrow>Ближайший маршрут</Eyebrow><h2>Наша следующая<br/><em>поездка</em></h2><p>Чехов — Серпухов — Таруса · 29–31 января 2027</p></div><div className="h-cta-band__actions"><a className="h-button h-button--light" href="/gallery/#trip">Смотреть маршрут <ArrowUpRight size={17}/></a><a className="h-button h-button--outline-light" href="https://t.me/maxxevotour" target="_blank" rel="noreferrer">Присоединиться и посмотреть маршрут: maxxevotour <ArrowUpRight size={17}/></a></div></Reveal></section>

    <section className="h-contact h-section" id="contact"><div className="h-container"><SectionTitle label="Контакты" title="Давайте обсудим вашу поездку" copy="Напишите нам, чтобы узнать подробности о маршрутах и выбрать подходящие даты."/><Reveal className="h-contact-grid"><div className="h-contact-info"><a href="mailto:homura@info.com"><span>Почта</span>homura@info.com<ArrowUpRight size={16}/></a><form className="h-form" onSubmit={submit}><label>Имя<input name="name" placeholder="Как к вам обращаться" required/></label><label>Электронная почта<input name="email" type="email" placeholder="name@example.com" required/></label><label>Сообщение<textarea name="message" placeholder="Расскажите, какая поездка вас интересует" rows={3} required/></label><button className="h-button" type="submit">Отправить сообщение <ArrowUpRight size={17}/></button>{formState && <p className="h-form__success" role="status">Почтовое приложение откроется с подготовленным сообщением.</p>}</form></div></Reveal></div></section>

    <div className="h-final-cta"><section className="h-bottom-cta"><Reveal className="h-container h-bottom-cta__inner"><div><Eyebrow>Путешествия по России</Eyebrow><h2>Готовы отправиться<br/><em>навстречу новому?</em></h2></div><div><a className="h-button h-button--light" href="#contact">Связаться с нами <ArrowUpRight size={17}/></a></div></Reveal></section><Footer/></div>
  </main>;
}

function Footer() { return <footer className="h-footer"><div className="h-container"><div className="h-footer__top"><div className="h-footer__brand"><Mark/><p>Авторские автопутешествия на спортивных, классических и любимых автомобилях. История, культура и красивые маршруты России — в дороге, которую хочется повторить.</p></div><div><h3>Навигация</h3><Link href="/#properties">Направления</Link><Link href="/gallery">Галерея</Link><Link href="/#contact">Контакты</Link></div><div><h3>Связаться</h3><a href="mailto:homura@info.com">homura@info.com</a><a href="https://t.me/maxxevotour" target="_blank" rel="noreferrer">maxxevotour</a><p>Путешествия по России<br/>Авторские автомобильные маршруты</p></div></div><div className="h-footer__bottom"><span>© 2026 MaxxEvo Tour</span><nav><Link href="/style-guide">О проекте</Link><Link href="/licenses">Источники</Link><Link href="/changelog">Обновления</Link></nav></div></div></footer>; }
