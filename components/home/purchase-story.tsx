"use client";

import { useEffect, useRef, useState } from "react";
import { PhoneFrame } from "@/components/home/phone-frame";
import { Picture } from "@/components/ui/picture";
import { screenImage, type StoreScreen } from "@/lib/phone-images";

export type StoryStep = {
  screen: StoreScreen;
  /** Telefonning holat qatoridagi vaqt bilan bir xil. */
  time: string;
  title: string;
  body: string;
  alt: string;
};

/**
 * Bitta xaridning to'rt lahzasi.
 *
 * Keng ekranda telefon joyida turadi, matn o'tgan sari ichidagi ekran almashadi.
 * Tor ekranda har qadam o'z telefoni bilan yonma-yon turadi va barmoq bilan
 * suriladi. JS ishlamasa ham hamma qadam o'qiladi, telefonda birinchi ekran qoladi.
 */
export function PurchaseStory({ steps, locale, label }: { steps: StoryStep[]; locale: string; label: string }) {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const ol = list.current;
    if (!ol) return;
    const wide = window.matchMedia("(min-width: 960px)");
    let io: IntersectionObserver | undefined;
    const watch = () => {
      io?.disconnect();
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.step));
          }
        },
        wide.matches ? { rootMargin: "-50% 0px -50% 0px" } : { root: ol, threshold: 0.6 },
      );
      for (const li of ol.children) io.observe(li);
    };
    watch();
    wide.addEventListener("change", watch);
    return () => {
      io?.disconnect();
      wide.removeEventListener("change", watch);
    };
  }, []);

  return (
    <div className="story-body" data-active={active + 1}>
      <div className="box story-grid">
        <ol className="story-steps" ref={list} tabIndex={0} aria-label={label}>
          {steps.map((s, i) => (
            <li key={s.screen} className={i === active ? "on" : undefined} data-step={i}>
              <div className="story-inline">
                <PhoneFrame sizes="250px">
                  <Picture {...screenImage(s.screen, locale)} alt={s.alt} sizes="230px" />
                </PhoneFrame>
              </div>
              <div className="story-text">
                <span className="story-time">{s.time}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="story-stage">
          <div className="story-stick">
            <PhoneFrame>
              {steps.map((s, i) => (
                <Picture
                  key={s.screen}
                  {...screenImage(s.screen, locale)}
                  alt={s.alt}
                  sizes="320px"
                  className={i === active ? "on" : undefined}
                  hidden={i !== active}
                />
              ))}
            </PhoneFrame>
          </div>
        </div>
      </div>
    </div>
  );
}
