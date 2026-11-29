"use client";

import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { StarRow } from "@/lib/reviews";

const COUNT_DURATION_MS = 1400;

export function AnimatedRating({ value, count, rows }: { value: number; count: number; rows: StarRow[] }) {
  const t = useTranslations("insta");
  const locale = useLocale();
  const panel = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const element = panel.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!element || !("IntersectionObserver" in window) || motion.matches) return;

    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (motion.matches) return;

      let start: number | undefined;
      setProgress(0);
      const tick = (now: number) => {
        start ??= now;
        const elapsed = motion.matches ? 1 : Math.min(1, (now - start) / COUNT_DURATION_MS);
        setProgress(1 - (1 - elapsed) ** 3);
        if (elapsed < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.15 });
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const format = (score: number) => {
    const text = score.toFixed(2);
    return locale === "en" ? text : text.replace(".", ",");
  };
  const finalLabel = t("ratingOf", { value: format(value) });
  const fill = Math.min(100, value / 5 * 100) * progress;
  const starMax = Math.max(1, ...rows.map((row) => row.count));

  return (
    <div ref={panel} className="ig-panel ig-rate">
      <div className="ig-rate-score">
        <b aria-hidden="true">{format(value * progress)}</b>
        <span className="ig-rate-stars" role="img" aria-label={finalLabel} style={{ "--fill": `${fill}%` } as CSSProperties}>
          <span aria-hidden="true">★★★★★</span>
          <i aria-hidden="true">★★★★★</i>
        </span>
        <small>
          <span aria-hidden="true">{t("ratingCount", { count: Math.floor(count * progress) })}</span>
          <span className="sr-only">{t("ratingCount", { count })}</span>
        </small>
      </div>
      <ul className="ig-rate-rows">
        {rows.map((row) => (
          <li key={row.star} className="ig-rate-row">
            <span className="ig-rate-star">{row.star}★</span>
            <span className="ig-bar" aria-hidden="true">
              <i style={{ "--w": `${row.count / starMax * progress * 100}%` } as CSSProperties} />
            </span>
            <b aria-hidden="true">{Math.floor(row.count * progress)}</b>
            <span className="sr-only">{row.count}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
