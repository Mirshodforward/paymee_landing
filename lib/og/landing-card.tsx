import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { routing } from "@/i18n/routing";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

const cards = {
  stars: {
    path: "M50 6 L63 35 L95 39 L71 61 L77 93 L50 77 L23 93 L29 61 L5 39 L37 35 Z",
    accent: "#ffbd4a", shade: "#ed6438",
    title: "Telegram Stars",
    uz: "Yulduzlarni so‘mda sotib oling",
    ru: "Покупайте звёзды за сумы",
    en: "Buy Stars in Uzbek so‘m",
  },
  premium: {
    path: "M9 35 L26 13 H74 L91 35 L50 87 Z M9 35 H91 M50 87 L32 35 L43 13 M50 87 L68 35 L57 13",
    accent: "#be86ff", shade: "#6b42e4",
    title: "Telegram Premium",
    uz: "3, 6 va 12 oylik obunalar",
    ru: "Подписка на 3, 6 и 12 месяцев",
    en: "Subscriptions for 3, 6 or 12 months",
  },
  gifts: {
    path: "M9 37 H91 V54 H9 Z M17 54 V88 H83 V54 M50 37 V88 M50 37 C50 -12 -9 24 50 37 C50 -12 109 24 50 37",
    accent: "#ff79b5", shade: "#cf2687",
    title: "Telegram Gifts",
    uz: "Telegram orqali sovg‘a yuboring",
    ru: "Отправляйте подарки в Telegram",
    en: "Send a gift on Telegram",
  },
  business: {
    path: "M10 38 Q10 29 19 29 H81 Q90 29 90 38 V76 Q90 85 81 85 H19 Q10 85 10 76 Z M34 29 V20 Q34 14 40 14 H60 Q66 14 66 20 V29 M10 50 Q50 64 90 50 M50 54 V65",
    accent: "#48caff", shade: "#2155d9",
    title: "StarsPaymee Business",
    uz: "Biznes uchun API",
    ru: "API для бизнеса",
    en: "An API for your business",
  },
  apk: {
    path: "M50 10 V64 M27 42 L50 65 L73 42 M12 65 V78 Q12 88 22 88 H78 Q88 88 88 78 V65",
    accent: "#49e3c9", shade: "#027e77",
    title: "StarsPaymee APK",
    uz: "Android ilovasini yuklab oling",
    ru: "Скачать приложение для Android",
    en: "Download the Android app",
  },
  about: {
    path: "M50 7 Q67 19 85 21 V48 Q85 75 50 93 Q15 75 15 48 V21 Q33 19 50 7 Z M32 48 L45 60 L68 35",
    accent: "#af9fff", shade: "#5541c1",
    title: "StarsPaymee",
    uz: "Biz haqimizda",
    ru: "О нашем сервисе",
    en: "About our service",
  },
} as const;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function landingCard(topic: keyof typeof cards, locale: string) {
  const [font, logo] = await Promise.all([
    readFile(join(process.cwd(), "public/og/fonts/DejaVuSans-Bold.ttf")),
    readFile(join(process.cwd(), "public/logo-mark-clear.png")),
  ]);
  const card = cards[topic];
  const { path, accent, shade, title } = card;
  const subtitle = card[locale === "ru" || locale === "en" ? locale : "uz"];
  return new ImageResponse(
    <div style={{
      display: "flex", width: "100%", height: "100%", overflow: "hidden",
      background: `radial-gradient(circle at 83% 50%, ${shade} 0%, #21143e 32%, #0d0819 76%)`,
      color: "white", fontFamily: "DejaVu", fontWeight: 700,
    }}>
      {[680, 528, 394].map((d) => (
        <div key={d} style={{
          position: "absolute", left: 949 - d / 2, top: 315 - d / 2,
          width: d, height: d, borderRadius: "50%", border: "2px solid rgba(255,255,255,0.13)",
        }} />
      ))}
      <div style={{
        display: "flex", position: "absolute", left: 809, top: 175,
        width: 280, height: 280, transform: "rotate(-10deg)", borderRadius: 76,
        background: `linear-gradient(135deg, ${accent}, ${shade})`,
        border: "3px solid rgba(255,255,255,0.35)", alignItems: "center", justifyContent: "center",
        boxShadow: "0px 28px 45px rgba(8,3,21,0.45)",
      }}>
        <svg width={166} height={166} viewBox="0 0 100 100" fill={topic === "stars" ? "white" : "none"}>
          <path d={path} stroke="white" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
        </svg>
      </div>
      <div style={{ display: "flex", flexDirection: "column", padding: "52px 70px", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", fontSize: 30, letterSpacing: -1 }}>
          {/* ImageResponse PNG faylni to‘g‘ridan to‘g‘ri o‘qiydi. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img width={82} height={82} src={`data:image/png;base64,${logo.toString("base64")}`} alt="" />
          {siteConfig.name}
        </div>
        <div style={{ display: "flex", flexDirection: "column", width: 666 }}>
          <div style={{ fontSize: 82, lineHeight: 1.05, letterSpacing: -3 }}>{title}</div>
          <div style={{ fontSize: 33, marginTop: 24, lineHeight: 1.24, color: "#ece3fc" }}>{subtitle}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", fontSize: 29, color: accent }}>
          <div style={{ background: accent, width: 44, height: 4, marginRight: 18 }} />
          starstg.uz
        </div>
      </div>
    </div>,
    { width: 1200, height: 630, fonts: [{ name: "DejaVu", data: font, weight: 700, style: "normal" }] },
  );
}
