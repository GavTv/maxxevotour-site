"use client";

import { useState, type ReactNode } from "react";

export function TicketFlip({
  label,
  className = "",
  front,
  back,
}: {
  label: string;
  className?: string;
  front: ReactNode;
  back: ReactNode;
}) {
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      type="button"
      className={`h-ticket-flip ${flipped ? "h-ticket-flip--active" : ""} ${className}`.trim()}
      aria-label={label}
      aria-pressed={flipped}
      onClick={() => setFlipped((value) => !value)}
    >
      <span className="h-ticket-flip__inner">
        <span className="h-ticket-flip__face">{front}</span>
        <span className="h-ticket-flip__face h-ticket-flip__face--back">{back}</span>
      </span>
    </button>
  );
}
