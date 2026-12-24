import { useTranslations } from "next-intl";
import { botDeepLink } from "@/lib/telegram-deeplink";
import { PREMIUM_LOGIN_PLANS, PREMIUM_PLANS, STARS_PACKS } from "@/lib/products";

type Money = (n: number) => string;

/** Stars paketlari: har qatorda ikki xil to'lov narxi, qatorning o'zi botga olib boradi. */
export function StarsPriceList({ money, count }: { money: Money; count: Money }) {
  const t = useTranslations("v2");
  return (
    <div className="plist">
      <div className="plist-head" aria-hidden>
        <span>{t("priceAmount")}</span>
        <span>{t("priceCard")}</span>
        <span>{t("priceGateway")}</span>
      </div>
      <ul>
        {STARS_PACKS.map((p) => (
          <li key={p.amount}>
            <a
              className={p.popular ? "on" : undefined}
              href={botDeepLink({ page: "home", placement: "price", product: { kind: "stars", amount: p.amount } })}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="plist-n">
                {count(p.amount)} <i>Stars</i>
                {p.popular ? <em>{t("starsPopular")}</em> : null}
              </span>
              <span>
                <span className="sr-only">{t("priceCard")}: </span>
                <b>{money(p.priceUzs)}</b>
              </span>
              <span>
                <span className="sr-only">{t("priceGateway")}: </span>
                {money(p.gatewayPriceUzs)}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Premium tariflari yonma-yon: muddat, narx, oyiga necha pul tushishi. */
export function PremiumPriceList({ money, period }: { money: Money; period: (months: number) => string }) {
  const t = useTranslations("v2");
  const plans = [
    ...PREMIUM_PLANS.map((p) => ({ ...p, login: false })),
    ...PREMIUM_LOGIN_PLANS.map((p) => ({ ...p, popular: false, login: true })),
  ];
  return (
    <ul className="plans">
      {plans.map((p) => (
        <li key={`${p.months}-${p.login}`}>
          {/* Butun ustun havola: bosiladigan joy katta, narx ham havola ichida. */}
          <a
            className={p.popular ? "on" : undefined}
            href={botDeepLink({ page: "home", placement: "price", product: { kind: "premium", months: p.months } })}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="plans-term">
              {period(p.months)}
              {p.popular ? <em>{t("premiumPopular")}</em> : null}
              {p.login ? <em>{t("premiumLoginBadge")}</em> : null}
            </span>
            <b>{money(p.priceUzs)}</b>
            <span className="plans-month">
              {money(Math.round(p.priceUzs / p.months))} / {t("perMonth")}
            </span>
            <span className={`btn ${p.popular ? "btn-white" : "btn-grad"}`}>{t("premiumCta")}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
