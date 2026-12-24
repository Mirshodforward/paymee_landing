import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Picture } from "@/components/ui/picture";
import { Qr } from "@/components/ui/qr";
import { ANDROID_APK } from "@/lib/app-download";
import { hreflangAlternates } from "@/lib/hreflang-alternates";
import { duoImage } from "@/lib/phone-images";
import { apkQr } from "@/lib/qr-codes";
import { WEB_STORE_URL, getSiteUrl, siteConfig } from "@/lib/site";
import { botDeepLink } from "@/lib/telegram-deeplink";
import "../../home.css";

type Props = { params: Promise<{ locale: string }> };

export const dynamic = "force-static";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "apk" });
  const title = t("metaTitle");
  const description = t("metaDescription");
  const siteUrl = getSiteUrl();

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/apk`,
      languages: hreflangAlternates("/apk"),
    },
    openGraph: {
      type: "website",
      locale: locale === "ru" ? "ru_RU" : locale === "en" ? "en_US" : "uz_UZ",
      url: `${siteUrl}/${locale}/apk`,
      siteName: siteConfig.name,
      title,
      description,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.1} aria-hidden>
      <path d="M12 3v12m0 0 4.5-4.5M12 15l-4.5-4.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" strokeLinecap="round" />
    </svg>
  );
}

export default async function ApkPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "apk" });

  const benefits = [
    { title: t("b1Title"), body: t("b1Body") },
    { title: t("b2Title"), body: t("b2Body") },
    { title: t("b3Title"), body: t("b3Body") },
  ];
  const android = [
    { title: t("s1Title"), body: t("s1Body") },
    { title: t("s2Title"), body: t("s2Body") },
    { title: t("s3Title"), body: t("s3Body") },
    { title: t("s4Title"), body: t("s4Body") },
  ];
  const iphone = [
    { title: t("i1Title"), body: t("i1Body") },
    { title: t("i2Title"), body: t("i2Body") },
    { title: t("i3Title"), body: t("i3Body") },
    { title: t("i4Title"), body: t("i4Body") },
  ];
  const notes = [
    { title: t("updateTitle"), body: t("updateBody") },
    { title: t("safetyTitle"), body: t("safetyBody") },
  ];

  return (
    <>
      <section className="app app-top">
        <div className="box app-grid">
          <div className="app-copy">
            <h1>{t("h1")}</h1>
            <p className="hero-lead">{t("lead")}</p>
            <div className="hero-cta">
              <a className="btn btn-white btn-xl" data-cta="apk-download" href={ANDROID_APK.url} rel="noopener">
                <DownloadIcon />
                {t("download")}
              </a>
              <a className="btn btn-line btn-xl" href="#iphone">
                {t("iosTitle")}
              </a>
            </div>
            <p className="app-file">
              <b>{t("fileMeta", { version: ANDROID_APK.version, size: ANDROID_APK.sizeMb })}</b>
              {t("fileNote")}
            </p>
            <div className="scan">
              <Qr code={apkQr(locale)} label={t("qrLabel")} />
              <p>
                <b>{t("qrTitle")}</b>
                {t("qrBody")}
              </p>
            </div>
          </div>
          <div className="app-art">
            <Picture
              {...duoImage("apk", locale)}
              alt={t("shotAlt")}
              sizes="(min-width: 960px) min(42vw, 540px), min(86vw, 400px)"
              eager
            />
          </div>
        </div>
      </section>

      <section className="part" id="ornatish">
        <div className="box">
          <div className="part-head">
            <h2 className="h2">{t("stepsTitle")}</h2>
          </div>
          <div className="ins">
            <div>
              <h3>{t("androidTitle")}</h3>
              <Steps items={android} />
            </div>
            <div id="iphone">
              <h3>{t("iosTitle")}</h3>
              <p>{t("iosLead")}</p>
              <Steps items={iphone} />
              <a className="btn btn-ghost" href={WEB_STORE_URL} target="_blank" rel="noopener noreferrer">
                {t("iosCta")}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="part part-top">
        <div className="box split">
          <div className="split-head">
            <h2 className="h2">{t("benefitsTitle")}</h2>
          </div>
          <dl className="why">
            {[...benefits, ...notes].map((b) => (
              <div key={b.title}>
                <dt>{b.title}</dt>
                <dd>{b.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="part part-top">
        <div className="box biz">
          <div>
            <h2 className="h2">{t("ctaTitle")}</h2>
            <p className="sec-sub">{t("ctaBody")}</p>
          </div>
          <a
            className="btn btn-grad btn-xl"
            data-cta="apk-bot"
            href={botDeepLink({ page: "home", placement: "cta" })}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("ctaBtn")}
          </a>
        </div>
      </section>
    </>
  );
}

function Steps({ items }: { items: { title: string; body: string }[] }) {
  return (
    <ol>
      {items.map((s) => (
        <li key={s.title}>
          <b>{s.title}</b>
          <span>{s.body}</span>
        </li>
      ))}
    </ol>
  );
}
