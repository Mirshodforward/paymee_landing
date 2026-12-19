import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export async function LegalLinks({ className }: { className: string }) {
  const t = await getTranslations("v2");
  return (
    <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
      <Link className={className} href="/oferta">{t("footerOffer")}</Link>
      <Link className={className} href="/maxfiylik">{t("footerPrivacy")}</Link>
      <Link className={className} href="/aloqa">{t("footerContact")}</Link>
    </div>
  );
}
