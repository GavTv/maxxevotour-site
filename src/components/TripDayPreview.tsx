"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { useState } from "react";
import days from "@/data/trip-preview.json";

export function TripDayPreview() {
  const [selected, setSelected] = useState(0);
  const [videoOpen, setVideoOpen] = useState(false);
  const day = days[selected];

  function move(direction: number) {
    setSelected((current) => (current + direction + days.length) % days.length);
  }

  return (
    <section className="trip-story" aria-labelledby="trip-story-title">
      <div className="trip-story__heading">
        <div><p className="h-ticket-tag">29–31 января 2027</p><h3 id="trip-story-title">Программа по дням</h3></div>
        <button className="trip-story__video-button" type="button" onClick={() => setVideoOpen(!videoOpen)} aria-expanded={videoOpen} aria-controls="trip-story-video">
          {videoOpen ? <X size={17}/> : <Play size={17}/>} {videoOpen ? "Закрыть видео" : "Смотреть видео"}
        </button>
      </div>
      {videoOpen && <div className="trip-story__video" id="trip-story-video">
        <video controls autoPlay playsInline preload="metadata" src="/video/january-2027-program.mp4" aria-label="Программа поездки по дням"/>
        <div className="trip-story__video-links"><a href="/video/january-2027-program.mp4" download>Скачать видео</a><a href="/video/january-2027-credits.txt" download>Источники и лицензии</a></div>
      </div>}
      <div className="trip-story__frame" key={day.date} aria-live="polite">
        <div className="trip-story__copy">
          <p className="trip-story__date">День {selected + 1} · {day.date}, {day.weekday}</p>
          <h4>{day.title}</h4>
          <ul>{day.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
        </div>
        <figure className="trip-story__photo">
          <Image src={day.image} alt={day.imageCaption} width={1600} height={1200} sizes="(max-width: 700px) 100vw, 55vw"/>
          <figcaption><a href="/video/january-2027-credits.txt" title={day.credit}>{day.imageCaption}</a></figcaption>
        </figure>
      </div>
      <div className="trip-story__controls">
        <div className="trip-story__days" aria-label="Выбрать день">
          {days.map((item, index) => <button key={item.date} type="button" aria-pressed={index === selected} onClick={() => setSelected(index)}>{item.date}</button>)}
        </div>
        <div className="trip-story__arrows">
          <button type="button" onClick={() => move(-1)} aria-label="Предыдущий день"><ChevronLeft size={20}/></button>
          <button type="button" onClick={() => move(1)} aria-label="Следующий день"><ChevronRight size={20}/></button>
        </div>
      </div>
    </section>
  );
}
