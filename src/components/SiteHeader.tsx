"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { label: "О клубе", href: "/#approach" },
  { label: "Как проходит поездка", href: "/#journey" },
  { label: "Направления", href: "/directions" },
];

function Brand() {
  return (
    <Link aria-label="MaxxEvo Tour — главная" className="brand" href="/">
      <span className="brand__mark" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none">
          <path d="M8.2 4.5 5.3 19.5M15.8 4.5l2.9 15M12 5v3m0 3v3m0 3v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </span>
      <span className="brand__name">MaxxEvo<small>TOUR</small></span>
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="site-header">
        <div className="site-header__inner wrap">
          <Brand />
          <nav aria-label="Основная навигация" className="site-nav">
            {links.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
          </nav>
          <Link className="button site-header__cta" href="/directions">
            Выбрать поездку <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <button
            aria-expanded={open}
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            className="menu-toggle"
            onClick={() => setOpen(true)}
            type="button"
          >
            <Menu size={21} aria-hidden="true" />
          </button>
        </div>
      </header>

      <div aria-hidden={!open} className="mobile-nav" data-open={open} inert={!open}>
        <div className="mobile-nav__top">
          <Brand />
          <button aria-label="Закрыть меню" className="mobile-nav__close" onClick={() => setOpen(false)} type="button">
            <X size={21} aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Мобильная навигация" className="mobile-nav__links">
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>
          ))}
        </nav>
        <p className="mobile-nav__foot">Авторские автомобильные путешествия</p>
      </div>
    </>
  );
}
