"use client";

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useTranslations } from "next-intl";
import { Children, useEffect, useRef, useState, type ReactNode } from "react";

const REVIEW_INTERVAL = 3600;

export function ReviewStack({ children }: { children: ReactNode }) {
  const t = useTranslations("insta");
  const cards = Children.toArray(children);
  const total = cards.length;
  const stack = useRef<HTMLDivElement>(null);
  const [{ active, outgoing, direction }, setSelection] = useState({ active: 0, outgoing: -1, direction: 1 });
  const [inView, setInView] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!stack.current || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.2 });
    observer.observe(stack.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (total < 2 || !inView || hovered || focused || paused) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = window.setInterval(() => {
      if (motion.matches || document.hidden) return;
      setSelection(({ active }) => ({ active: (active + 1) % total, outgoing: active, direction: 1 }));
    }, REVIEW_INTERVAL);
    return () => window.clearInterval(timer);
  }, [total, inView, hovered, focused, paused]);

  function move(step: number) {
    setSelection(({ active }) => ({ active: (active + step + total) % total, outgoing: active, direction: step }));
  }

  return (
    <div
      ref={stack}
      className="ig-review-deck"
      onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <div className="ig-revs ig-review-stack">
        {cards.map((card, index) => {
          const depth = (index - active + total) % total;
          const position = depth === 0 ? "front"
            : index === outgoing ? (direction > 0 ? "exit-left" : "exit-right")
            : depth <= 2 ? `depth-${depth}` : "hidden";
          return (
            <div
              key={index}
              className="ig-review-sheet"
              data-position={position}
              aria-hidden={depth !== 0 || undefined}
              inert={depth !== 0 || undefined}
              onAnimationEnd={(event) => {
                if (event.animationName !== "ig-review-file") return;
                setSelection((current) => current.outgoing === index ? { ...current, outgoing: -1 } : current);
              }}
            >
              {card}
            </div>
          );
        })}
      </div>
      {total > 1 && (
        <div className="ig-review-controls">
          <button type="button" onClick={() => move(-1)} aria-label={t("reviewPrevious")}><ChevronLeft size={19} aria-hidden="true" /></button>
          <span className="ig-review-count">{active + 1} / {total}</span>
          <button type="button" onClick={() => move(1)} aria-label={t("reviewNext")}><ChevronRight size={19} aria-hidden="true" /></button>
          <button type="button" className="ig-review-play" onClick={() => setPaused(!paused)} aria-label={t(paused ? "reviewPlay" : "reviewPause")}>
            {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
          </button>
        </div>
      )}
    </div>
  );
}
