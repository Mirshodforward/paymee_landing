import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ArrowRight, ArrowUpRight, QrCode } from "lucide-react";
import { TelegramIcon } from "@/components/v2/icons";
import { AnimatedRating } from "@/components/insta/animated-rating";
import { ProductStar } from "@/components/insta/product-star";
import { LiveStats, type LiveStatTile } from "@/components/insta/live-stats";
import { ReviewCard } from "@/components/v2/review-card";
import { ReviewStack } from "@/components/insta/review-stack";
import { getLandingStats } from "@/lib/live-stats";
import { STATS } from "@/lib/products";
import { getReviews, hasRating, ratingRows } from "@/lib/reviews";
import { PUBLIC_API_BASE, SOCIAL_LINKS, getSiteUrl, getTelegramBotUrl, getTelegramSupportUrl, siteConfig } from "@/lib/site";
import { buildStartPayload, type DeepLinkPlacement, type DeepLinkProduct } from "@/lib/telegram-deeplink";
import "./instagram.css";

/**
 * `/instagram` — Instagram reklamasi uchun bitta sahifali landing.
 *
 * Reklama manbasi Telegram /start payloadida w_instagram_<joy> orqali uzatiladi.
 * Landing noindex va jonli ko'rsatkichlar backenddan olinadi.
 */

type Props = { params: Promise<{ locale: string }> };

// 6 soat (2026-11-14): Vercel ISR yozish limiti
export const revalidate = 21600;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "insta" });
  const title = t("metaTitle");
  const description = t("metaDescription");
  const url = `${getSiteUrl()}/${locale}/instagram`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/${locale}/instagram` },
    robots: { index: false, follow: true },
    openGraph: {
      type: "website",
      locale: locale === "ru" ? "ru_RU" : locale === "en" ? "en_US" : "uz_UZ",
      url,
      siteName: siteConfig.name,
      title,
      description,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

// Botning Telegram bo'limidagi tartib va brand-icons rasmlari.
type TelegramProduct = { label: string; icon: string; product?: DeepLinkProduct };

const PRODUCTS: TelegramProduct[] = [
  { label: "iconStars", icon: "stars", product: { kind: "stars", amount: 50 } },
  { label: "iconPremium", icon: "premium", product: { kind: "premium", months: 3 } },
  { label: "pGift", icon: "gifts" },
  { label: "pNft", icon: "nft" },
];

// GamPay katalogi. Mobile Legends mintaqalari botda bitta karta ichida tanlanadi.
const GAMES_AND_APPS = [
  ["pubgm", "PUBG Mobile"],
  ["mlbb_global", "Mobile Legends"],
  ["freefire_global", "Free Fire"],
  ["steam", "Steam"],
  ["bigo", "Bigo Live"],
  ["gc_roblox", "Roblox"],
  ["standoff2", "Standoff 2"],
  ["brawlstars", "Brawl Stars"],
  ["deltaforce", "Delta Force"],
  ["codm_sgmy", "Call of Duty Mobile"],
  ["bloodstrike", "Blood Strike"],
  ["hok", "Honor of Kings"],
  ["clashroyale", "Clash Royale"],
  ["clashofclans", "Clash of Clans"],
  ["honkai_star_rail", "Honkai: Star Rail"],
  ["zenless", "Zenless Zone Zero"],
  ["magic_chess_gogo", "Magic Chess: Go Go"],
  ["arena_breakout", "Arena Breakout"],
  ["arena_breakout_inf", "Arena Breakout: Infinite"],
  ["r6_mobile", "Rainbow Six Mobile"],
  ["pubg_new_state", "PUBG: New State"],
  ["asphalt9", "Asphalt 9: Legends"],
  ["age_of_empire", "Age of Empire Mobile"],
  ["modern_strike", "Modern Strike Online"],
  ["modern_warships", "Modern Warships"],
  ["ace_racer", "Ace Racer"],
  ["football_master2", "Football Master 2"],
  ["legend_neverland", "Legend of Neverland"],
  ["oxide", "Oxide: Survival Island"],
  ["imo", "IMO"],
  ["likee", "Likee"],
  ["capcut", "CapCut"],
] as const;

const PAYMENT_METHODS = [
  { id: "uzqr", name: "UzQR", Icon: QrCode },
  { id: "click", name: "Click", image: "clicklog.png" },
  { id: "payme", name: "Payme", image: "paymeelogo.png" },
  { id: "uzum", name: "Uzum Bank", image: "uzumbanklogo.png" },
  { id: "paynet", name: "Paynet", image: "paynetapplogo-sm.png" },
  { id: "terminal", label: "payTerminal", image: "paynetbankomat-sm.webp" },
  { id: "sbp", name: "СБП", image: "cbp-logo.png" },
  { id: "hitpay", name: "HitPay", image: "tj-pay.svg" },
  { id: "card", name: "Uzcard / HUMO", image: "uzcardlogo.png" },
] as const;

/** Gradient tugma — hero, oxiri va pastki doimiy qatorda bir xil. */
function BotButton({ href, label, className = "" }: { href: string; label: string; className?: string }) {
  return (
    <a className={`ig-cta ${className}`.trim()} href={href}>
      <TelegramIcon className="ig-cta-tg" />
      <span>{label}</span>
      <ArrowRight className="ig-cta-arrow" strokeWidth={2.4} />
    </a>
  );
}

export default async function InstagramPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [t, tv2, stats, reviews] = await Promise.all([
    getTranslations({ locale, namespace: "insta" }),
    getTranslations({ locale, namespace: "v2" }),
    getLandingStats(),
    getReviews(locale),
  ]);

  const botUrl = getTelegramBotUrl();
  const link = (placement: DeepLinkPlacement, product?: DeepLinkProduct) => {
    const payload = buildStartPayload({ page: "instagram", placement, product });
    const start = placement === "nav" || placement === "cta" ? payload.replace(/^ref-/, "xgames-") : payload;
    return `${botUrl}?start=${encodeURIComponent(start)}`;
  };

  const telegramCard = ({ label, icon, product }: TelegramProduct) => (
    <li key={icon}>
      <a className="ig-product" href={link("card", product)}>
        {icon === "stars" || icon === "premium" ? (
          <ProductStar tone={icon} />
        ) : (
          <Image src={`/insta/catalog/${icon}.webp`} alt="" width={256} height={256} unoptimized />
        )}
        <span>{t(label)}</span>
      </a>
    </li>
  );

  const gameCard = ([icon, name]: (typeof GAMES_AND_APPS)[number]) => (
    <li key={icon} className="ig-product">
      <Image src={`/insta/games/${icon}.webp`} alt="" width={64} height={64} unoptimized />
      <span>{name}</span>
    </li>
  );

  const catalog = [
    ...PRODUCTS.map(telegramCard),
    ...GAMES_AND_APPS.map(gameCard),
    telegramCard({ label: "pBoost", icon: "boost" }),
    telegramCard({ label: "pRent", icon: "rent" }),
  ];
  const midpoint = Math.ceil(catalog.length / 2);
  const catalogRows = [catalog.slice(0, midpoint), catalog.slice(midpoint)];

  const showRating = hasRating(reviews.rating);

  // Sharhlar lentasi: sahifa tilidagi (getReviews shuni filtrlaydi) eng yangi 12 ta
  // TASDIQLANGAN XARIDLI matnli sharh — reklama sahifasida faqat haqiqiy xaridorlar
  // (botdagi yetkazilgan buyurtmaga bog'langan).
  // «50 Stars olgan mijoz» — botdagi haqiqiy buyurtmadan; «Premium · 6 oy» → «Premium 6 oy»
  const buyerLabel = (bought: string | null) =>
    bought ? t("revBought", { product: bought.replace(" · ", " ") }) : t("revBuyer");
  const revSet = reviews.reviews.filter((r) => r.verified && r.text.trim().length >= 10).slice(0, 12);

  // Faqat backend'dan kelgan raqamlar, aniq — zaxira son hech qachon ko'rinmaydi.
  const tiles: LiveStatTile[] = [];
  if (stats.starsDelivered) tiles.push({ id: "stars", value: stats.starsDelivered, label: t("statStars") });
  if (stats.live.orders) tiles.push({ id: "orders", value: stats.orders, label: t("statOrders") });
  if (stats.live.activeUsers) tiles.push({ id: "users", value: stats.activeUsers, label: t("statUsers") });
  tiles.push({ id: "years", value: STATS.yearsInService, label: t("statYears") });

  // Bo'sh havolali tarmoq ko'rsatilmaydi (lib/site.ts dagi izohga qarang).
  const social = [
    { href: SOCIAL_LINKS.telegram, label: t("socialTelegram"), image: "/insta/social/telegram.webp" },
    { href: SOCIAL_LINKS.instagram, label: t("socialInstagram"), image: "/insta/social/instagram.webp" },
    { href: SOCIAL_LINKS.youtube, label: t("socialYoutube"), image: "/insta/social/youtube.webp" },
    { href: getTelegramSupportUrl(), label: t("socialSupport"), image: "/insta/brand-mark.webp" },
  ].filter((s) => s.href);

  return (
    <div className="v2 ig ig-campaign">
      <header className="ig-header">
        <div className="ig-top">
          <Link href="/" className="ig-brand">
            <Image
              src="/insta/brand-mark.webp"
              alt=""
              width={36}
              height={36}
              unoptimized
              className="ig-brand-mark"
            />
            <span className="ig-brand-name">StarsPaymee</span>
          </Link>
          <a className="ig-header-link" href={link("nav")} data-cta="ig-nav">
            <TelegramIcon className="ig-header-tg" aria-hidden="true" />
            <span>{t("headerBot")}</span>
            <ArrowRight className="ig-header-arrow" size={14} strokeWidth={2.5} aria-hidden="true" />
          </a>
        </div>
      </header>

      <div className="ig-wrap">
        <main>
          <section className="ig-entry" aria-labelledby="ig-title">
            <div className="ig-intro">
              <h1 id="ig-title">{t("heroTitle")}</h1>
              <p className="ig-lead">{t("heroLead")}</p>
            </div>
            <section className="ig-catalog" data-cta="ig-card" aria-labelledby="ig-products">
              <h2 id="ig-products" className="sr-only">{t("catalogTitle")}</h2>
              <div className="ig-catalog-preview">
                {catalogRows.map((row, index) => (
                  <div key={index} className="ig-catalog-lane">
                    <div className="ig-catalog-track">
                      {[index === 0, index !== 0].map((copy) => (
                        <ul
                          key={copy ? "copy" : "main"}
                          className={`ig-catalog-strip${copy ? " ig-catalog-copy" : ""}`}
                          aria-hidden={copy || undefined}
                          inert={copy || undefined}
                        >
                          {row}
                        </ul>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </section>

          {/* ── Jonli raqamlar — aniq son, brauzer 30 soniyada yangilaydi ── */}
          <section className="ig-block" aria-labelledby="ig-t-stats">
            <h2 className="ig-h2" id="ig-t-stats">
              <span className="ig-live-dot" aria-hidden />
              {t("statsTitle")}
            </h2>
            <LiveStats
              tiles={tiles}
              locale={locale}
              apiBase={PUBLIC_API_BASE}
              ariaLabel={t("statsLabel")}
              className="ig-panel ig-stats"
            />
          </section>

          <section className="ig-block" aria-labelledby="ig-t-pay">
            <h2 className="ig-h2" id="ig-t-pay">{t("payTitle")}</h2>
            <div className="ig-catalog-lane ig-payment-lane">
                <div className="ig-catalog-track">
                  {[false, true].map((copy) => (
                    <ul
                      key={copy ? "copy" : "main"}
                      className={`ig-payment-list ig-catalog-strip${copy ? " ig-catalog-copy" : ""}`}
                      aria-hidden={copy || undefined}
                      inert={copy || undefined}
                    >
                      {PAYMENT_METHODS.map((method) => (
                        <li key={method.id} className="ig-payment-item">
                          <span className={`ig-payment-icon is-${method.id}`} aria-hidden="true">
                            {"image" in method ? (
                              <Image src={`/pay/checkout/${method.image}`} alt="" width={60} height={60} unoptimized />
                            ) : (
                              <method.Icon size={30} strokeWidth={2.2} />
                            )}
                          </span>
                          <span className="sr-only">
                            {"label" in method ? t(method.label) : method.name}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ))}
                </div>
            </div>
          </section>

          {/* ── Reyting: aniq ball, ulushda to'lgan yulduzlar va har yulduz bo'yicha soni ── */}
          {showRating ? (
            <section className="ig-block" aria-labelledby="ig-t-rate">
              <h2 className="ig-h2" id="ig-t-rate">{t("ratingTitle")}</h2>
              <AnimatedRating value={reviews.rating.value} count={reviews.rating.count} rows={ratingRows(reviews)} />
            </section>
          ) : null}

          {revSet.length ? (
            <section className="ig-block" aria-labelledby="ig-t-revs">
              <h2 className="ig-h2" id="ig-t-revs">{t("reviewsTitle")}</h2>
              <ReviewStack>
                {revSet.map((r) => (
                  <ReviewCard
                    key={r.id}
                    r={r}
                    verified={tv2("reviewsVerified")}
                    locale={locale}
                    dup={false}
                    buyerLabel={buyerLabel}
                  />
                ))}
              </ReviewStack>
            </section>
          ) : null}

          <section className="ig-bottom-cta" aria-labelledby="ig-bottom-title" data-cta="ig-final">
            <div className="ig-bottom-copy">
              <span className="ig-bottom-mark" aria-hidden="true"><TelegramIcon /></span>
              <div>
                <h2 id="ig-bottom-title">{t("bottomTitle")}</h2>
                <p>{t("bottomLead")}</p>
              </div>
            </div>
            <BotButton href={link("cta")} label={t("headerBot")} className="ig-cta-bottom" />
          </section>
        </main>

        <footer className="ig-foot" data-cta="ig-social">
          <nav className="ig-social" aria-label={t("socialTitle")}>
            {social.map(({ href, label, image }) => (
              <a key={image} className="ig-soc" href={href} target="_blank" rel="noopener noreferrer">
                <Image className="ig-soc-image" src={image} alt="" width={34} height={34} unoptimized />
                <span className="ig-soc-l">{label}</span>
                <ArrowUpRight className="ig-soc-arrow" size={13} aria-hidden="true" />
              </a>
            ))}
          </nav>
          <div className="ig-foot-meta">
            <span>© {new Date().getFullYear()} StarsPaymee</span>
            <div className="ig-foot-links">
              <Link href="/aloqa">{tv2("footerContact")}</Link>
              <Link href="/oferta">{tv2("footerOffer")}</Link>
              <Link href="/maxfiylik">{tv2("footerPrivacy")}</Link>
            </div>
          </div>
        </footer>
      </div>

    </div>
  );
}
