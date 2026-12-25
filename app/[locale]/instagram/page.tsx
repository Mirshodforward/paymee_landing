import type { Metadata, Viewport } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { QrCode } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { AngelBear } from "@/components/insta/angel-bear";
import { AnimatedRating } from "@/components/insta/animated-rating";
import { LiveStats, type LiveStatTile } from "@/components/insta/live-stats";
import { ProductStar } from "@/components/insta/product-star";
import { TelegramIcon } from "@/components/v2/icons";
import { Stars, cleanName, productLabel } from "@/components/v2/review-card";
import { FEATURED_GIFT } from "@/lib/featured-gift";
import { getLandingStats } from "@/lib/live-stats";
import { GATEWAY_MARKUP_PERCENT, STATS, formatAmount, formatUzs, gatewayPriceUzs } from "@/lib/products";
import { getReviews, hasRating, ratingRows } from "@/lib/reviews";
import { PUBLIC_API_BASE, SOCIAL_LINKS, getSiteUrl, getTelegramSupportUrl, siteConfig } from "@/lib/site";
import { botDeepLink, type DeepLinkPlacement, type DeepLinkProduct } from "@/lib/telegram-deeplink";
import "./instagram.css";

/**
 * `/instagram` — Instagram reklamasidan kelganlar uchun bitta sahifa.
 *
 * Birinchi ekran yangi sovg‘aniki (lib/featured-gift.ts): ayiqcha, narx, tugma.
 * Do‘konning qolgan qismi pastda. Sahifa noindex, jonli raqamlar backenddan.
 *
 * Havolalar: bot hisoboti (vercel.starstg.uz/biznes/instagram) faqat
 * `w_instagram_` + nav | hero | card | cta | sticky manbalarini sanaydi —
 * boshqa joy nomi qo‘shilsa, u bosishlar hisobotga tushmaydi.
 */

type Props = { params: Promise<{ locale: string }> };

// 6 soat (2026-11-14): Vercel ISR yozish limiti
export const revalidate = 21600;

// Instagram ichidagi brauzerning yuqori qatori ham tun rangida
export const viewport: Viewport = { themeColor: "#0b1f57" };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "insta" });
  const title = t("metaTitle", { price: formatUzs(FEATURED_GIFT.viaBotUzs, locale) });
  const description = t("metaDescription");
  const url = `${getSiteUrl()}/${locale}/instagram`;
  const image = { url: `/insta/farishta/og-${locale}.jpg`, width: 1200, height: 630, alt: t("heroTitle") };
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
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

const GIFT: DeepLinkProduct = { kind: "gift", slug: FEATURED_GIFT.slug };
const GAMES: DeepLinkProduct = { kind: "section", key: "games" };

type TelegramCard = { label: string; icon: string; product?: DeepLinkProduct };

const TELEGRAM_CARDS: TelegramCard[] = [
  { label: "iconStars", icon: "stars", product: { kind: "stars", amount: 50 } },
  { label: "iconPremium", icon: "premium", product: { kind: "premium", months: 3 } },
  { label: "pGift", icon: "gifts", product: { kind: "section", key: "gifts" } },
  { label: "pNft", icon: "nft", product: { kind: "section", key: "nft" } },
  { label: "pBoost", icon: "boost", product: { kind: "section", key: "boost" } },
  { label: "pRent", icon: "rent" },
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
  { id: "card", name: "Uzcard / HUMO", image: "uzcardlogo.png" },
  { id: "click", name: "Click", image: "clicklog.png" },
  { id: "payme", name: "Payme", image: "paymeelogo.png" },
  { id: "uzum", name: "Uzum Bank", image: "uzumbanklogo.png" },
  { id: "paynet", name: "Paynet", image: "paynetapplogo-sm.png" },
  { id: "terminal", label: "payTerminal", image: "paynetbankomat-sm.webp" },
  { id: "sbp", name: "СБП", image: "cbp-logo.png" },
  { id: "hitpay", name: "Alif, DC, Eskhata", image: "tj-pay.svg" },
] as const;

const isGiftBuyer = (type?: string) => Boolean(type && type.includes("gift") && type !== "giftcard" && type !== "gift_rent");

function BotButton({ href, label, className = "" }: { href: string; label: string; className?: string }) {
  return (
    <a className={`ig-cta ${className}`.trim()} href={href}>
      <TelegramIcon className="ig-cta-tg" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}

/** Uzluksiz qator: ikkinchi nusxa faqat halqa uchun, ekran o‘quvchiga va klaviaturaga yopiq. */
function Lane({ children, reverse }: { children: ReactNode; reverse?: boolean }) {
  return (
    <div className={`ig-lane${reverse ? " is-reverse" : ""}`}>
      <div className="ig-lane-track">
        <ul className="ig-lane-set">{children}</ul>
        <ul className="ig-lane-set ig-lane-copy" aria-hidden="true" inert>{children}</ul>
      </div>
    </div>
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

  const link = (placement: DeepLinkPlacement, product?: DeepLinkProduct) =>
    botDeepLink({ page: "instagram", placement, product });
  // Narx qatorda bo‘linmasin
  const sum = (value: number) => formatUzs(value, locale).replace(/\s/g, "\u00a0");
  const botKey = (chunks: ReactNode) => <b className="ig-key">{chunks}</b>;

  const giftPrice = sum(FEATURED_GIFT.viaBotUzs);
  const ways = [
    { label: t("rowSpeed"), bot: t("speedBot"), account: t("speedAccount") },
    { label: t("rowConvert"), bot: t("convertBot"), account: t("convertAccount") },
    { label: t("rowFriend"), bot: t("friendBot"), account: t("friendAccount") },
  ];

  const telegramCard = ({ label, icon, product }: TelegramCard) => (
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
    <li key={icon}>
      <a className="ig-product" href={link("card", GAMES)}>
        <Image src={`/insta/games/${icon}.webp`} alt="" width={64} height={64} unoptimized />
        <span>{name}</span>
      </a>
    </li>
  );
  const catalog = [...TELEGRAM_CARDS.map(telegramCard), ...GAMES_AND_APPS.map(gameCard)];
  const half = Math.ceil(catalog.length / 2);

  const showRating = hasRating(reviews.rating);

  // Sahifa tilidagi (getReviews filtrlaydi), xaridi botda tasdiqlangan 12 ta sharh;
  // sovg‘a olganlar oldinda, qolgani yangidan eskiga.
  const buyerLabel = (bought: string | null) =>
    bought ? t("revBought", { product: bought.replace(" · ", " ") }) : t("revBuyer");
  const buyers = reviews.reviews.filter((r) => r.verified && r.text.trim().length >= 10);
  const revSet = [
    ...buyers.filter((r) => isGiftBuyer(r.product?.type)),
    ...buyers.filter((r) => !isGiftBuyer(r.product?.type)),
  ].slice(0, 12);

  // Faqat backend'dan kelgan raqamlar, aniq — zaxira son hech qachon ko'rinmaydi.
  const tiles: LiveStatTile[] = [];
  if (stats.starsDelivered) tiles.push({ id: "stars", value: stats.starsDelivered, label: t("statStars") });
  if (stats.orders !== null) tiles.push({ id: "orders", value: stats.orders, label: t("statOrders") });
  if (stats.users !== null) tiles.push({ id: "users", value: stats.users, label: t("statUsers") });
  tiles.push({ id: "years", value: STATS.yearsInService, label: t("statYears") });

  // Bo'sh havolali tarmoq ko'rsatilmaydi (lib/site.ts dagi izohga qarang).
  const social = [
    { href: SOCIAL_LINKS.telegram, label: t("socialTelegram"), image: "/insta/social/telegram.webp" },
    { href: SOCIAL_LINKS.instagram, label: t("socialInstagram"), image: "/insta/social/instagram.webp" },
    { href: SOCIAL_LINKS.youtube, label: t("socialYoutube"), image: "/insta/social/youtube.webp" },
    { href: getTelegramSupportUrl(), label: t("socialSupport"), image: "/insta/brand-mark.webp" },
  ].filter((s) => s.href);

  return (
    <div className="v2 ig">
      <header className="ig-header">
        <div className="ig-top">
          <Link href="/" className="ig-brand">
            <Image src="/insta/brand-mark.webp" alt="" width={34} height={34} unoptimized />
            <span>StarsPaymee</span>
          </Link>
          <a className="ig-header-link" href={link("nav", GIFT)} data-cta="ig-nav">
            <TelegramIcon aria-hidden="true" />
            <span>{t("headerBot")}</span>
          </a>
        </div>
      </header>

      <main>
        <section className="ig-hero" aria-labelledby="ig-title" data-cta="ig-hero">
          <AngelBear alt={t("bearAlt")} />
          <div className="ig-hero-body">
            <h1 id="ig-title">{t("heroTitle")}</h1>
            <p className="ig-lead">{t("heroLead")}</p>
            <div className="ig-buy">
              <p className="ig-price">{t("heroPrice", { price: giftPrice })}</p>
              <BotButton href={link("hero", GIFT)} label={t("heroCta")} />
            </div>
            <p className="ig-note">{t("heroNote")}</p>
          </div>
        </section>

        <div className="ig-wrap">
          <div className="ig-pair">
            <section className="ig-sec" aria-labelledby="ig-t-ways">
              <h2 id="ig-t-ways">{t("waysTitle")}</h2>
              <table className="ig-ways">
                <thead>
                  <tr>
                    <td />
                    <th scope="col">{t("wayBot")} <b>{sum(FEATURED_GIFT.viaBotUzs)}</b></th>
                    <th scope="col">{t("wayAccount")} <b>{sum(FEATURED_GIFT.viaAccountUzs)}</b></th>
                  </tr>
                </thead>
                <tbody>
                  {ways.map((row) => (
                    <tr key={row.label}>
                      <th scope="row">{row.label}</th>
                      <td>{row.bot}</td>
                      <td>{row.account}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>

            <section className="ig-sec" aria-labelledby="ig-t-steps">
              <h2 id="ig-t-steps">{t("stepsTitle")}</h2>
              <ol className="ig-steps">
                <li>{t.rich("step1", { k: botKey })}</li>
                <li>{t.rich("step2", { k: botKey })}</li>
                <li>{t("step3")}</li>
              </ol>
            </section>
          </div>

          <section className="ig-sec" aria-labelledby="ig-t-pay">
            <h2 id="ig-t-pay">{t("payTitle")}</h2>
            <ul className="ig-pay">
              {PAYMENT_METHODS.map((method) => (
                <li key={method.id} className={`is-${method.id}`}>
                  {"image" in method ? (
                    <Image src={`/pay/checkout/${method.image}`} alt="" width={60} height={60} unoptimized />
                  ) : (
                    <method.Icon size={30} strokeWidth={2.2} aria-hidden="true" />
                  )}
                  <span className="sr-only">{"label" in method ? t(method.label) : method.name}</span>
                </li>
              ))}
            </ul>
            <p className="ig-small">
              {t("payNote", {
                percent: GATEWAY_MARKUP_PERCENT,
                bot: formatAmount(gatewayPriceUzs(FEATURED_GIFT.viaBotUzs), locale).replace(/\s/g, "\u00a0"),
                account: sum(gatewayPriceUzs(FEATURED_GIFT.viaAccountUzs)),
              })}
            </p>
          </section>

          <section className="ig-sec" aria-labelledby="ig-t-trust">
            <h2 id="ig-t-trust">{t("trustTitle")}</h2>
            <div className="ig-trust">
              {showRating ? (
                <AnimatedRating value={reviews.rating.value} count={reviews.rating.count} rows={ratingRows(reviews)} />
              ) : null}
              <LiveStats
                tiles={tiles}
                locale={locale}
                apiBase={PUBLIC_API_BASE}
                ariaLabel={t("statsLabel")}
                className="ig-stats"
              />
            </div>
            {revSet.length ? (
              <ul className="ig-revs" tabIndex={0} aria-label={t("reviewsLabel")}>
                {revSet.map((r) => (
                  <li key={r.id} className="ig-rev">
                    <Stars n={r.rating} small />
                    <blockquote>{r.text}</blockquote>
                    <p>
                      <b>{cleanName(r.name, locale)}</b>
                      <span>{buyerLabel(productLabel(r.product, locale))}</span>
                      <time dateTime={r.date}>{r.date.split("-").reverse().join(".")}</time>
                    </p>
                  </li>
                ))}
              </ul>
            ) : null}
          </section>

          <section className="ig-sec" aria-labelledby="ig-t-more" data-cta="ig-card">
            <h2 id="ig-t-more">{t("catalogTitle")}</h2>
            <p className="ig-small">{t("catalogLead", { count: GAMES_AND_APPS.length })}</p>
            <div className="ig-lanes">
              <Lane>{catalog.slice(0, half)}</Lane>
              <Lane reverse>{catalog.slice(half)}</Lane>
            </div>
          </section>

          <section className="ig-final" aria-labelledby="ig-t-final" data-cta="ig-final">
            <Image
              className="ig-final-bear"
              src="/insta/farishta/ayiqcha-nur.webp"
              alt=""
              width={320}
              height={320}
              unoptimized
            />
            <div className="ig-final-body">
              <h2 id="ig-t-final">{t("bottomTitle")}</h2>
              <p>{t("bottomLead", { price: giftPrice })}</p>
              <BotButton href={link("cta", GIFT)} label={t("heroCta")} />
              <a className="ig-final-other" href={link("cta")}>{t("bottomOther")}</a>
            </div>
          </section>
        </div>
      </main>

      <footer className="ig-foot" data-cta="ig-social">
        <nav className="ig-social" aria-label={t("socialTitle")}>
          {social.map(({ href, label, image }) => (
            <a key={image} href={href} target="_blank" rel="noopener noreferrer">
              <Image src={image} alt="" width={38} height={38} unoptimized />
              <span>{label}</span>
            </a>
          ))}
        </nav>
        <div className="ig-legal">
          <span>© {new Date().getFullYear()} StarsPaymee</span>
          <Link href="/aloqa">{tv2("footerContact")}</Link>
          <Link href="/oferta">{tv2("footerOffer")}</Link>
          <Link href="/maxfiylik">{tv2("footerPrivacy")}</Link>
        </div>
      </footer>
    </div>
  );
}
