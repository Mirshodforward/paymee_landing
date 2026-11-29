import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { PrivacyPage, privacyMeta } from "@/components/legal/privacy-page";
import { legalLocale } from "@/components/legal/legal-frame";
import { hreflangAlternates } from "@/lib/hreflang-alternates";
import { getSiteUrl, siteConfig } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

/** Statik sahifa — tarkib so‘rovga bog‘liq emas. */
export const dynamic = "force-static";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const m = privacyMeta[legalLocale(locale)];
  const path = "/maxfiylik";
  return {
    title: { absolute: m.title },
    description: m.description,
    alternates: { canonical: `/${locale}${path}`, languages: hreflangAlternates(path) },
    openGraph: {
      type: "website",
      locale: locale === "ru" ? "ru_RU" : locale === "en" ? "en_US" : "uz_UZ",
      url: `${getSiteUrl()}/${locale}${path}`,
      siteName: siteConfig.name,
      title: m.title,
      description: m.description,
    },
  };
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <PrivacyPage locale={locale} />;
}
