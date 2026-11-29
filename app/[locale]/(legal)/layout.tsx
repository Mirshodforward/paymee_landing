import type { ReactNode } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { V2Shell } from "@/components/v2/v2-shell";
import { V2Nav } from "@/components/v2/v2-nav";
import { V2Footer } from "@/components/v2/v2-footer";
import { getTelegramSupportUrl } from "@/lib/site";
import { botDeepLink } from "@/lib/telegram-deeplink";

type Props = { children: ReactNode; params: Promise<{ locale: string }> };

/**
 * Huquqiy sahifalar qobig‘i — /aloqa, /oferta, /maxfiylik (2026-10-20).
 * Blog layout bilan bir xil: nav + footer; `setRequestLocale` statik render
 * uchun tilni o‘rnatadi. Deep-link manbasi — «about» (alohida sahifa turi
 * ochmaslik uchun; bu sahifalardan botga o‘tish kam bo‘ladi).
 */
export default async function LegalLayout({ children, params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "v2" });
  const navBotUrl = botDeepLink({ page: "about", placement: "nav" });
  const footerBotUrl = botDeepLink({ page: "about", placement: "footer" });
  const supportUrl = getTelegramSupportUrl();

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
    products: "Telegram Stars",
    premium: "Telegram Premium",
    gifts: "Telegram Gifts",
    blog: t("blogTitle"),
    support: t("footerSupport"),
    rights: t("footerRights"),
    contact: t("footerContact"),
    offer: t("footerOffer"),
    privacy: t("footerPrivacy"),
  };

  return (
    <V2Shell
      nav={<V2Nav labels={navLabels} botUrl={navBotUrl} variant="inner" />}
      footer={<V2Footer labels={footerLabels} botUrl={footerBotUrl} supportUrl={supportUrl} />}
    >
      {children}
    </V2Shell>
  );
}
