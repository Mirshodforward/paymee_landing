import Image from "next/image";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { JsonLd } from "@/components/seo/json-ld";
import { Catalogue, type MainProduct } from "@/components/home/catalogue";
import { PremiumPriceList, StarsPriceList } from "@/components/home/price-lists";
import { PurchaseStory, type StoryStep } from "@/components/home/purchase-story";
import { Picture } from "@/components/ui/picture";
import { Qr } from "@/components/ui/qr";
import { V2Shell } from "@/components/v2/v2-shell";
import { V2Nav } from "@/components/v2/v2-nav";
import { V2Footer } from "@/components/v2/v2-footer";
import { V2ReviewsSection } from "@/components/v2/v2-reviews-section";
import { reviewSectionProps } from "@/components/v2/review-section-props";
import { TelegramIcon } from "@/components/v2/icons";
import { ANDROID_APK } from "@/lib/app-download";
import { getFeaturedSummaries } from "@/lib/blog/all";
import { formatStatNumber, getLandingStats } from "@/lib/live-stats";
import { backImage, duoImage } from "@/lib/phone-images";
import {
  PREMIUM_PLANS,
  STARS_PER_UNIT_GATEWAY_UZS,
  STARS_PER_UNIT_UZS,
  STARS_PACKS,
  formatUzs,
} from "@/lib/products";
import { QR, apkQr } from "@/lib/qr-codes";
import { TELEGRAM_API_BOT_URL, WEB_STORE_URL, getTelegramSupportUrl, siteConfig } from "@/lib/site";
import { botDeepLink, type DeepLinkPlacement, type DeepLinkProduct } from "@/lib/telegram-deeplink";
import "../home.css";

type FaqItem = { question: string; answer: string };

type PageProps = { params: Promise<{ locale: string }> };

/**
 * Statistika raqamlari bot backend'idan kelganligi uchun sahifa ISR bilan
 * qayta generatsiya qilinadi: 15 daqiqada bir marta yangi raqam olinadi,
 * qolgan vaqtda statik HTML beriladi. Deploy qilish shart emas.
 */
// 6 soat (2026-11-14): 15 daqiqa Vercel bepul ISR yozish limitini (200K/oy) oshirib yubordi; narx/statistika kam o'zgaradi
export const revalidate = 21600;

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("v2");
  const th = await getTranslations("home");
  const ta = await getTranslations("apk");
  const featured = getFeaturedSummaries(locale, 6);
  // Har bir CTA o‘z manbasini olib boradi — bot foydalanuvchi qaysi bo‘limdan
  // kelganini biladi va mahsulotni oldindan tanlab qo‘yadi.
  const link = (placement: DeepLinkPlacement, product?: DeepLinkProduct) =>
    botDeepLink({ page: "home", placement, product });
  const supportUrl = getTelegramSupportUrl();
  // Tasdiqlanmagan foydalanuvchi va buyurtma sonlari ko‘rsatilmaydi.
  const stats = await getLandingStats();

  const nf = new Intl.NumberFormat(locale === "ru" ? "ru-RU" : "en-US");
  const grp = (n: number) => nf.format(n).replace(/,/g, " ");
  const money = (n: number) => formatUzs(n, locale);
  const unitMonth = th("unitMonth");
  const unitYear = th("unitYear");
  const periodLabel = (months: number) =>
    months === 12 ? `1 ${unitYear}` : `${months} ${unitMonth}`;

  const faqItems = th.raw("faqItems") as FaqItem[];
  // Sharhlar bot backend'idan jonli; bo'sh bo'lsa bo'lim faqat formani ko'rsatadi.
  const reviews = await reviewSectionProps(locale);

  const navLabels = {
    why: t("navWhy"),
    products: t("navProducts"),
    how: t("navHow"),
    faq: t("navFaq"),
    home: t("navHome"),
    blog: t("blogTitle"),
    app: t("navApp"),
    openBot: t("openBot"),
  };
  const footerLabels = {
    tagline: t("footerTagline"),
    sections: t("footerSections"),
    products: th("starsTitle"),
    premium: th("premiumTitle"),
    gifts: th("giftsTitle"),
    blog: t("blogTitle"),
    support: t("footerSupport"),
    rights: t("footerRights"),
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  const offersLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${siteConfig.name} — Telegram Stars, Premium & Gifts`,
    serviceType: "Telegram Stars, Premium and gifts purchasing",
    areaServed: { "@type": "Country", name: "Uzbekistan" },
    provider: { "@type": "Organization", name: siteConfig.name },
    offers: [
      // Stars narxi to'lov usuliga bog'liq — ikkala usul alohida Offer.
      {
        "@type": "Offer",
        name: `${th("starsTitle")} — ${grp(STARS_PACKS[0].amount)} ${t("starsAmountUnit")} (${t("starsCardTag")})`,
        price: STARS_PACKS[0].priceUzs,
        priceCurrency: "UZS",
        category: th("starsTitle"),
      },
      {
        "@type": "Offer",
        name: `${th("starsTitle")} — ${grp(STARS_PACKS[0].amount)} ${t("starsAmountUnit")} (${t("starsGatewayTag")})`,
        price: STARS_PACKS[0].gatewayPriceUzs,
        priceCurrency: "UZS",
        category: th("starsTitle"),
      },
      ...PREMIUM_PLANS.map((p) => ({
        "@type": "Offer",
        name: `${th("premiumTitle")} ${periodLabel(p.months)}`,
        price: p.priceUzs,
        priceCurrency: "UZS",
        category: th("premiumTitle"),
      })),
    ],
  };

  const products: MainProduct[] = [
    { icon: "stars", href: "/stars", title: th("starsTitle"), desc: t("prodStarsDesc"), bullets: t.raw("prodStarsB") as string[] },
    { icon: "premium", href: "/premium", title: th("premiumTitle"), desc: t("prodPremiumDesc"), bullets: t.raw("prodPremiumB") as string[] },
    { icon: "gifts", href: "/gifts", title: th("giftsTitle"), desc: t("prodGiftsDesc"), bullets: t.raw("prodGiftsB") as string[] },
  ];

  // Vaqtlar telefon ekranlaridagi soat bilan bir xil bo'lishi shart.
  const story: StoryStep[] = [
    { screen: "open", time: "14:03", title: t("story1Title"), body: t("story1Body"), alt: t("story1Alt") },
    { screen: "choose", time: "14:04", title: t("story2Title"), body: t("story2Body"), alt: t("story2Alt") },
    { screen: "pay", time: "14:05", title: t("story3Title"), body: t("story3Body"), alt: t("story3Alt") },
    { screen: "done", time: "14:05", title: t("story4Title"), body: t("story4Body"), alt: t("story4Alt") },
  ];

  const why = [
    { title: t("advSpeedTitle"), body: t("advSpeedBody") },
    { title: t("trust1Title"), body: t("trust1Body") },
    { title: t("advBonusTitle"), body: t("advBonusBody") },
    { title: t("trust2Title"), body: t("trust2Body") },
    { title: t("advModeTitle"), body: t("advModeBody") },
  ];
  const payLogos = [
    { file: "pay-click", name: "Click" },
    { file: "pay-payme", name: "Payme" },
    { file: "pay-uzum", name: "Uzum Bank" },
    { file: "pay-paynet", name: "Paynet" },
    { file: "pay-uzcard", name: "UzCard" },
  ];

  const facts = [
    { value: stats.yearsInService, unit: t("statYearsU"), label: t("statYearsLbl") },
    { value: stats.deliverySeconds, unit: t("statSecU"), label: t("statSecLbl") },
    { value: stats.users, unit: t("statUsersU"), label: t("statUsersLbl") },
    { value: stats.orders, unit: t("statOrdersU"), label: t("statOrdersLbl") },
  ].filter((f): f is { value: number; unit: string; label: string } => f.value !== null);

  const extras = [
    {
      id: "nft-rent",
      icon: "rent",
      title: t("rentTitle"),
      body: t("rentSub"),
      bullets: t.raw("rentBullets") as string[],
      cta: t("rentCtaBot"),
      guide: t("rentCtaBlog"),
      guideHref: "/blog/telegram-nft-sovga-ijarasi",
    },
    {
      id: "boost-market",
      icon: "boost",
      title: t("boostTitle"),
      body: t("boostSub"),
      bullets: t.raw("boostBullets") as string[],
      cta: t("boostCtaBot"),
      guide: t("boostCtaBlog"),
      guideHref: locale === "en" ? "/blog/telegram-boost-darajalari" : "/blog/telegram-kanalga-boost-sotib-olish",
    },
  ];

  return (
    <>
      <JsonLd data={faqLd} />
      <JsonLd data={offersLd} />
      <V2Shell
        nav={<V2Nav labels={navLabels} botUrl={link("nav")} variant="home" />}
        footer={<V2Footer labels={footerLabels} botUrl={link("footer")} supportUrl={supportUrl} />}
      >
        {/* ===== Birinchi ekran ===== */}
        <section className="hero">
          <div className="box hero-grid">
            <div className="hero-copy">
              <h1>
                {t("heroTitleLead")} <span>{t("heroTitleAccent")}</span> {t("heroTitleTail")}
              </h1>
              <p className="hero-lead">{t("heroSub")}</p>
              <div className="hero-cta">
                <a className="btn btn-white btn-xl" href={link("hero")} target="_blank" rel="noopener noreferrer">
                  <TelegramIcon />
                  {t("heroCtaBot")}
                </a>
                <a className="btn btn-line btn-xl" href="#qanday">
                  {t("heroCtaHow")}
                </a>
              </div>
              <div className="scan">
                <Qr code={QR.home} label={t("qrLabel")} />
                <p>
                  <b>{t("qrTitle")}</b>
                  {t("qrBody")}
                </p>
              </div>
            </div>
            <div className="hero-art">
              <Picture
                {...duoImage("hero", locale)}
                alt={t("heroAlt")}
                sizes="(min-width: 960px) min(46vw, 600px), min(92vw, 420px)"
                eager
              />
            </div>
          </div>
          {/* Raqamlar serverda yoziladi: qidiruv botlari nolni emas, haqiqiy sonni ko'radi.
              `cnt` va `data-target` dan v2-effects.tsx va verify-landing.mjs foydalanadi. */}
          <dl className="box facts">
            {facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>
                  <span className="cnt" data-target={f.value}>
                    {formatStatNumber(f.value, locale)}
                  </span>
                  <span className="u">{f.unit}</span>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ===== Bitta xarid, to'rt lahza ===== */}
        <section className="story" id="qanday">
          <div className="box story-head">
            <h2 className="h2">{t("processTitle")}</h2>
            <p className="sec-sub">{t("processSub")}</p>
          </div>
          <PurchaseStory steps={story} locale={locale} label={t("processTitle")} />
          <div className="box story-end">
            <a className="btn btn-white btn-xl" href={link("cta")} target="_blank" rel="noopener noreferrer">
              <TelegramIcon />
              {t("heroCtaBot")}
            </a>
          </div>
        </section>

        {/* ===== Mahsulotlar ===== */}
        <section className="part" id="mahsulotlar">
          <div className="box">
            <div className="part-head">
              <h2 className="h2">{t("prodTitle")}</h2>
              <p className="sec-sub">{t("prodSub")}</p>
            </div>
            <Catalogue products={products} cta={t("prodLink")} />
          </div>
        </section>

        {/* ===== Narxlar ===== */}
        <section className="part light" id="stars-narx">
          <div className="box split">
            <div className="split-head">
              <h2 className="h2">{t("starsTitle")}</h2>
              <p className="sec-sub">
                {t("starsLead", { card: money(STARS_PER_UNIT_UZS), gateway: money(STARS_PER_UNIT_GATEWAY_UZS) })}
              </p>
              <a className="btn btn-grad btn-xl" href={link("cta")} target="_blank" rel="noopener noreferrer">
                {t("starsCta")}
              </a>
              <p className="note">{t("starsPriceNote")}</p>
            </div>
            <StarsPriceList money={money} count={grp} />
          </div>
        </section>
        <section className="part light light-next" id="premium-narx">
          <div className="box">
            <div className="part-head">
              <h2 className="h2">{t("premiumTitle")}</h2>
              <p className="sec-sub">{t("premiumLead")}</p>
            </div>
            <PremiumPriceList money={money} period={periodLabel} />
          </div>
        </section>

        {/* ===== Telefonga o'rnatish ===== */}
        <section className="app" id="ilova">
          <div className="box app-grid">
            <div className="app-art">
              <Picture
                {...duoImage("ilova", locale)}
                alt={t("appDuoAlt")}
                sizes="(min-width: 960px) min(42vw, 520px), min(86vw, 380px)"
              />
            </div>
            <div className="app-copy">
              <h2 className="h2">{t("appLead")}</h2>
              <p className="sec-sub">{t("appBody")}</p>
              <div className="scan">
                <Qr code={apkQr(locale)} label={ta("qrLabel")} />
                <p>
                  <b>{ta("qrTitle")}</b>
                  {ta("qrBody")}
                </p>
              </div>
              <div className="app-way">
                <h3>Android</h3>
                <p>{t("appAndroidBody", { version: ANDROID_APK.version, size: ANDROID_APK.sizeMb })}</p>
                <Link className="btn btn-white" href="/apk">
                  {t("appAndroidCta")}
                </Link>
              </div>
              <div className="app-way">
                <h3>iPhone</h3>
                <p>{t("appIphoneBody")}</p>
                <a className="btn btn-line" href={WEB_STORE_URL} target="_blank" rel="noopener noreferrer">
                  {t("appIphoneCta")}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ===== NFT ijarasi va kanal boost ===== */}
        <div className="part">
          <div className="box extras">
            {extras.map((x) => (
              <section key={x.id} id={x.id}>
                <Image src={`/shop/v1/${x.icon}.webp`} alt="" width={112} height={112} unoptimized />
                <h2 className="h2">{x.title}</h2>
                <p>{x.body}</p>
                <ul>
                  {x.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <div className="extras-act">
                  <a className="btn btn-grad" href={link("card")} target="_blank" rel="noopener noreferrer">
                    {x.cta}
                  </a>
                  <Link className="btn btn-ghost" href={x.guideHref}>
                    {x.guide}
                  </Link>
                </div>
              </section>
            ))}
          </div>
        </div>

        {/* ===== Nega StarsPaymee ===== */}
        <section className="part part-top" id="afzallik">
          <div className="box split">
            <div className="split-head">
              <h2 className="h2">{t("advTitle")}</h2>
              <p className="sec-sub">{t("advSub")}</p>
            </div>
            <div>
              <dl className="why">
                {why.map((w) => (
                  <div key={w.title}>
                    <dt>{w.title}</dt>
                    <dd>{w.body}</dd>
                  </div>
                ))}
              </dl>
              <div className="pays">
                <h3>{t("advPayTitle")}</h3>
                <p>{t("advPayBody")}</p>
                <ul>
                  {payLogos.map((p) => (
                    <li key={p.file}>
                      <Image src={`/shop/v1/${p.file}.webp`} alt="" width={56} height={56} unoptimized />
                      {p.name}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <V2ReviewsSection {...reviews} variant="deck" />

        {/* ===== Savol-javob ===== */}
        <section className="part" id="faq">
          <div className="box split">
            <div className="split-head">
              <h2 className="h2">{t("faqTitle")}</h2>
              <p className="sec-sub">
                <a className="lnk" href={supportUrl} target="_blank" rel="noopener noreferrer">
                  {t("footerSupport")}
                </a>
              </p>
            </div>
            <div className="faq-list">
              {faqItems.map((item) => (
                <div className="faq-it" key={item.question}>
                  <button className="faq-q" type="button" aria-expanded="false">
                    {item.question}
                    <span className="fx">
                      <svg viewBox="0 0 24 24" aria-hidden>
                        <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                      </svg>
                    </span>
                  </button>
                  <div className="faq-a">
                    <p>{item.answer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== Mashhur qo'llanmalar: blogga ichki havolalar ===== */}
        {featured.length > 0 ? (
          <section className="part part-top" id="qollanmalar">
            <div className="box">
              <div className="part-head part-head-row">
                <h2 className="h2">{t("blogH1")}</h2>
                <Link className="lnk" href="/blog">
                  {t("blogBack")}
                </Link>
              </div>
              <ul className="guides">
                {featured.map((post) => (
                  <li key={post.slug}>
                    <Link href={`/blog/${post.slug}`}>
                      <h3>{post.title}</h3>
                      <p>{post.excerpt}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        {/* ===== Biznes / API ===== */}
        <section className="part part-top" id="business">
          <div className="box biz">
            <div>
              <h2 className="h2">{t("bizTitle")}</h2>
              <p className="sec-sub">{t("bizBody")}</p>
            </div>
            <a className="btn btn-ghost btn-xl" href={TELEGRAM_API_BOT_URL} target="_blank" rel="noopener noreferrer">
              {t("bizCta")}
            </a>
          </div>
        </section>

        {/* ===== Yakuniy chaqiriq ===== */}
        <section className="fin" id="boshlash">
          <div className="box fin-grid">
            <div className="fin-copy">
              <h2>{t("ctaTitle")}</h2>
              <p>{t("ctaSub")}</p>
              <a className="btn btn-white btn-xl" href={link("cta")} target="_blank" rel="noopener noreferrer">
                <TelegramIcon />
                {t("ctaButton")}
              </a>
              <div className="scan">
                <Qr code={QR.home} label={t("qrLabel")} />
                <p>
                  <b>{t("qrTitle")}</b>
                  {t("qrBody")}
                </p>
              </div>
            </div>
            <div className="fin-art">
              <Picture {...backImage} alt={t("backAlt")} sizes="(min-width: 960px) min(38vw, 480px), min(78vw, 340px)" />
            </div>
          </div>
        </section>
      </V2Shell>
    </>
  );
}
