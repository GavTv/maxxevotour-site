"use client";

import { useEffect } from "react";

export function TripScrollFallback() {
  useEffect(() => {
    const showcase = document.querySelector<HTMLElement>(".h-ticket-showcase");
    const progress = showcase?.querySelector<HTMLElement>(".h-ticket-film__progress");
    const deck = showcase?.querySelector<HTMLElement>(".h-ticket-deck");
    const stage = deck?.querySelector<HTMLElement>(".h-ticket-deck__stage");

    if (!showcase || !progress) return;

    const supportsScrollTimeline =
      CSS.supports("animation-timeline: scroll(root block)") &&
      CSS.supports("animation-timeline: view()") &&
      CSS.supports("animation-range: entry") &&
      window.matchMedia("(prefers-reduced-motion: no-preference)").matches;

    if (supportsScrollTimeline) return;

    showcase.dataset.scrollFallback = "true";
    progress.style.animation = "none";

    const cards = Array.from(deck?.querySelectorAll<HTMLElement>(".h-ticket-deck__card") ?? []).map((element) => {
      const style = getComputedStyle(element);
      return {
        element,
        shift: Number.parseFloat(style.getPropertyValue("--ticket-shift")) || 0,
        turn: Number.parseFloat(style.getPropertyValue("--ticket-turn")) || 0,
      };
    });

    let frame = 0;
    const update = () => {
      if (frame) return;

      frame = requestAnimationFrame(() => {
        frame = 0;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const pageProgress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
        progress.style.transform = `scaleX(${pageProgress})`;

        if (!deck || !stage || cards.length === 0) return;

        const deckTop = deck.getBoundingClientRect().top + window.scrollY;
        const travel = Math.max(1, deck.offsetHeight - stage.offsetHeight);
        const fanProgress = Math.min(1, Math.max(0, (window.scrollY - deckTop) / travel));

        for (const card of cards) {
          card.element.style.animation = "none";
          card.element.style.transform = `translate3d(calc(-50% + ${(card.shift * fanProgress).toFixed(2)}px), -50%, 0) rotate(${(card.turn * fanProgress).toFixed(2)}deg)`;
        }
      });
    };

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      if (frame) cancelAnimationFrame(frame);
      delete showcase.dataset.scrollFallback;
      progress.style.removeProperty("animation");
      progress.style.removeProperty("transform");
      for (const card of cards) {
        card.element.style.removeProperty("animation");
        card.element.style.removeProperty("transform");
      }
    };
  }, []);

  return null;
}
