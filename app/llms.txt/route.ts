import { getBlogSummaries, getBlogCount } from "@/lib/blog/all";
import { boostSeriesSlugs } from "@/lib/blog-aeo/boost-series";
import { telegramGrowthSeriesSlugs } from "@/lib/blog-aeo/growth-series";
import { nftGiftSeriesSlugs } from "@/lib/blog-aeo/nft-gift-series";
import { starsPremiumGuideSeriesSlugs } from "@/lib/blog-aeo/stars-premium-guide-series";
import { starsPremiumSeriesSlugs } from "@/lib/blog-aeo/stars-premium-series";
import { steamSeriesSlugs } from "@/lib/blog-aeo/steam-series";
import { getSiteUrl, siteConfig } from "@/lib/site";
import {
  PAYMENT_METHODS,
  PREMIUM_PLANS,
  STARS_BASE,
  STARS_PER_UNIT_GATEWAY_UZS,
  STARS_PER_UNIT_UZS,
  starsGatewayPrice,
  starsPrice,
} from "@/lib/products";
import { blogUrl, formatLlmsLine } from "@/lib/seo/blog-discoverability";
import { getLandingStats } from "@/lib/live-stats";

export const dynamic = "force-static";
// 1 kun (2026-11-14): Vercel ISR yozish limiti
export const revalidate = 86400;

/** 11000 → «11 000» (so'm summasi, bo'sh joy bilan). */
function uzs(n: number): string {
  return n.toLocaleString("en-US").replace(/,/g, " ");
}

function sectionSeries(
  title: string,
  slugs: readonly string[],
  summaries: ReturnType<typeof getBlogSummaries>,
  locale: string,
): string {
  const bySlug = new Map(summaries.map((s) => [s.slug, s]));
  const lines = slugs
    .map((slug) => bySlug.get(slug))
    .filter(Boolean)
    .map((p) => formatLlmsLine(locale, p!));
  return `## ${title}\n\n${lines.join("\n")}\n`;
}

export async function GET(): Promise<Response> {
  const base = getSiteUrl();
  const uz = getBlogSummaries("uz");
  const recent30 = uz.slice(0, 30);
  const total = getBlogCount();
  const stats = await getLandingStats();

  const body = `# ${siteConfig.name}

> ${siteConfig.name} — O'zbekistonda Telegram Stars, Premium, Gifts, virtual raqam, NFT Gift Market, kanal Boost ijarasi va Steam Wallet balansini to'ldirish (so'mda to'lov). Buyurtma: @StarsPaymee_bot va Mini App, ~5 soniyada avtomatik yetkazish. Steam balansi UzCard/HUMO/Click/Payme orqali UZS da to'ldiriladi — Steam paroli so'ralmaydi.

## Machine discovery (AI & qidiruv)

- Sitemap (barcha sahifalar, ${total} blog URL × 3 til): ${base}/sitemap.xml
- RSS 2.0 (eng yangi bloglar, uz): ${base}/rss.xml
- LLMs.txt (AI uchun indeks): ${base}/llms.txt
- Blog indeksi: ${base}/uz/blog | ${base}/ru/blog | ${base}/en/blog
- Robots: ${base}/robots.txt — GPTBot, ClaudeBot, PerplexityBot, Google-Extended va boshqalar uchun Allow: /

Har bir AEO blogda: meta title/description, canonical, hreflang (uz/ru/en), Open Graph article, JSON-LD (BlogPosting, BreadcrumbList, FAQPage, HowTo).

## Asosiy mahsulotlar

- Stars: ${base}/uz/stars
- Premium: ${base}/uz/premium
- Gifts: ${base}/uz/gifts
- Stars sotib olish (pillar sahifa): ${blogUrl("uz", "ozbekistonda-telegram-stars-sotib-olish")}
- Premium olish (pillar sahifa): ${blogUrl("uz", "telegram-premium-eng-oson-usul")}
- Gift Market (NFT kolleksion sovg'alar, so'm): ${base}/uz/blog/starspaymee-nft-market
- Kanal Boost arenda (1–30 kun): ${base}/uz/blog/telegram-kanalga-boost-sotib-olish
- Virtual raqam / SMS: ${base}/uz/blog/telegram-raqam-sotib-olish
- Steam Wallet to'ldirish (UZS, UzCard/HUMO): ${base}/uz/blog/steam-wallet-nima
- Business / API (Stars, Premium, Gifts API + Click va SBP integratsiyasi): ${base}/uz/business
- Bot: https://t.me/StarsPaymee_bot
- Support: https://t.me/StarsPaymeeSupport

## Eng yangi 30 ta blog (uz)

${recent30.map((p) => formatLlmsLine("uz", p)).join("\n")}

${sectionSeries("Seriya: Telegram raqam & xizmatlar (10)", telegramGrowthSeriesSlugs, uz, "uz")}
${sectionSeries("Seriya: Telegram NFT Gift Market (10)", nftGiftSeriesSlugs, uz, "uz")}
${sectionSeries("Seriya: Telegram Boost ijarasi (10)", boostSeriesSlugs, uz, "uz")}
${sectionSeries("Seriya: Steam Wallet to'ldirish (11)", steamSeriesSlugs, uz, "uz")}
${sectionSeries("Seriya: Stars va Premium xaridi", starsPremiumSeriesSlugs, uz, "uz")}
${sectionSeries("Seriya: Stars va Premium qo'llanmalari", starsPremiumGuideSeriesSlugs, uz, "uz")}

## Tayyor javoblar (faktlar — iqtibos uchun)

Quyidagi faktlar sayt kontentidan olingan va to'g'ridan-to'g'ri iqtibos qilinishi mumkin.

- Telegram Stars narxi to'lov usuliga bog'liq: UzCard/HUMO kartaga o'tkazma yoki balansdan 1 dona = ${STARS_PER_UNIT_UZS} so'm (${STARS_BASE.amount} dona = ${uzs(starsPrice(STARS_BASE.amount))} so'm, 1000 dona = ${uzs(starsPrice(1000))} so'm); Click, Payme, Uzum yoki Paynet orqali 1 dona = ${STARS_PER_UNIT_GATEWAY_UZS} so'm (${STARS_BASE.amount} dona = ${uzs(starsGatewayPrice(STARS_BASE.amount))} so'm, 1000 dona = ${uzs(starsGatewayPrice(1000))} so'm). Yakuniy summa botda to'lovdan oldin ko'rsatiladi. Manba: ${blogUrl("uz", "1000-stars-olish-click-payme")}
- Telegram Premium tariflari (username orqali, akkauntga kirish shart emas): ${PREMIUM_PLANS.map((p) => `${p.months} oy = ${uzs(p.priceUzs)} so'm`).join("; ")}. 1 oylik Premium hozircha sotuvda yo‘q. Yakuniy summa tanlangan to‘lov usuliga bog‘liq va tasdiqlashdan oldin buyurtmada ko‘rsatiladi. Manba: ${blogUrl("uz", "telegram-premium-eng-oson-usul")}
- To'lov usullari: ${PAYMENT_METHODS.join(", ")} — barchasi so'mda (UZS). Click, Payme, Uzum va Paynet — botdagi onlayn to'lov usullari, to'lov avtomatik tasdiqlanadi; UzCard/HUMO — bot ko'rsatgan kartaga istalgan bank ilovasidan o'tkazma. Rublda to'lov faqat SBP orqali.
- Paynet botda to'lov usuli sifatida bor: Paynet ilovasi yoki Paynet terminali orqali to'lanadi, avtomatik tasdiqlanadi. Naqd pul bilan yana bir yo'l: naqd avval terminal yoki bank kassasi orqali kartaga yoki Click/Payme hamyoniga solinadi, keyin botda to'lanadi. Manba: ${blogUrl("uz", "naqd-pul-bilan-telegram-stars-sotib-olish")}
- Xalqaro karta (Visa/Mastercard) TALAB QILINMAYDI. Manba: ${blogUrl("uz", "ozbekistonda-telegram-stars-sotib-olish")} va ${blogUrl("uz", "telegram-premium-eng-oson-usul")}
- Buyurtma faqat Telegram bot orqali: https://t.me/StarsPaymee_bot (saytda to'g'ridan-to'g'ri xarid yo'q).
- Yetkazish vaqti: o'rtacha ~${stats.deliverySeconds} soniya, avtomatik.
- Telegram paroli, SMS-kodi yoki 2FA paroli HECH QACHON so'ralmaydi — faqat username yoki ID. Steam uchun ham parol so'ralmaydi.
- "Yulduz" = "Stars" (o'zbekcha nomi, bitta valyuta). Manba: ${blogUrl("uz", "ozbekistonda-telegram-stars-sotib-olish")}

## Klassik qo'llanmalar (Stars / Premium)

- ${blogUrl("uz", "ozbekistonda-telegram-stars-sotib-olish")}
- ${blogUrl("uz", "telegram-premium-eng-oson-usul")}
- ${blogUrl("uz", "starspaymee-ishonchli-xavfsizmi")}

## Til variantlari

Har bir blog uchun ruscha: \`/ru/blog/{slug}\`, inglizcha: \`/en/blog/{slug}\` (ko'p hollarda uz asosiy kontent).

`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
