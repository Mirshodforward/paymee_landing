"use client";

import Image from "next/image";
import type { AnimationItem } from "lottie-web";
import { useEffect, useRef, useState } from "react";

/**
 * Birinchi ekran: tun osmoni, qor tepaligi va ustiga qo‘ngan Farishta ayiqcha.
 *
 * Avval oddiy rasm chiqadi (sahifa animatsiyani kutmaydi), keyin Telegram’ning
 * o‘z animatsiyasi (.tgs — siqilgan Lottie) uning o‘rnini oladi. Yulduz
 * porlagan kadrlarda `--nur` 0 dan 1 ga chiqadi: osmon va qor ham yorishadi.
 *
 * Harakat kamaytirilgan yoki eski brauzerda rasm qoladi.
 */

const TGS = "/insta/farishta/ayiqcha.tgs";

/** Animatsiya 180 kadr; yulduz 106-kadrda yonadi, 120–124 da eng yorug‘, 156 da so‘nadi. */
function lightAt(frame: number): number {
  if (frame <= 106 || frame >= 156) return 0;
  if (frame < 120) return (frame - 106) / 14;
  return frame <= 124 ? 1 : (156 - frame) / 32;
}

async function readTgs(signal: AbortSignal): Promise<object> {
  const res = await fetch(TGS, { signal });
  if (!res.ok || !res.body) throw new Error(`${TGS}: ${res.status}`);
  return new Response(res.body.pipeThrough(new DecompressionStream("gzip"))).json();
}

export function AngelBear({ alt }: { alt: string }) {
  const scene = useRef<HTMLDivElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const root = scene.current;
    const box = host.current;
    if (!root || !box || !("DecompressionStream" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const abort = new AbortController();
    let anim: AnimationItem | null = null;
    let visible = true;
    let shown = 0;

    // Ekrandan chiqsa to‘xtaydi: batareya va skroll uchun
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) anim?.play();
      else anim?.pause();
    });
    watch.observe(root);

    void (async () => {
      try {
        const [{ default: lottie }, animationData] = await Promise.all([
          import("lottie-web/build/player/lottie_light"),
          readTgs(abort.signal),
        ]);
        if (abort.signal.aborted) return;
        const item = lottie.loadAnimation({ container: box, renderer: "svg", loop: true, autoplay: false, animationData });
        anim = item;
        item.addEventListener("enterFrame", () => {
          setLive(true);
          const light = Math.round(lightAt(item.currentFrame) * 50) / 50;
          if (light === shown) return;
          shown = light;
          root.style.setProperty("--nur", String(light));
        });
        if (visible) item.play();
      } catch {
        // Animatsiya yuklanmadi — rasm joyida qoladi.
      }
    })();

    return () => {
      abort.abort();
      watch.disconnect();
      anim?.destroy();
      root.style.removeProperty("--nur");
      setLive(false);
    };
  }, []);

  return (
    <div ref={scene} className="ig-scene">
      <span className="ig-snowfall" aria-hidden="true" />
      <span className="ig-rays" aria-hidden="true" />
      <span className="ig-glow" aria-hidden="true" />
      <svg className="ig-hill" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 78C180 44 330 52 500 28 640 8 800 6 940 26c170 24 330 20 500 56v38H0Z" />
      </svg>
      <span className="ig-snowlight" aria-hidden="true" />
      <div className="ig-bear">
        <span className="ig-bear-shadow" aria-hidden="true" />
        <div className="ig-bear-body">
          <Image
            src="/insta/farishta/ayiqcha.webp"
            alt={alt}
            width={840}
            height={840}
            unoptimized
            loading="eager"
            fetchPriority="high"
            className={live ? "is-hidden" : undefined}
          />
          <div ref={host} className="ig-bear-live" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
