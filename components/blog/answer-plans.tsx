import { TelegramIcon } from "@/components/v2/icons";
import type { AeoLocaleContent, AeoUiLocale } from "@/lib/blog-aeo/types";
import { formatUzs, formatStarsPrice, PREMIUM_PLANS } from "@/lib/products";
import { botDeepLink } from "@/lib/telegram-deeplink";

const copy = {
  uz: { premium: "Premium muddatini botda tanlash", unit: "oy", stars: "Botda Stars tanlash", card: "Karta o‘tkazmasi" },
  ru: { premium: "Выбрать срок Premium в боте", unit: "мес.", stars: "Выбрать Stars в боте", card: "Перевод на карту" },
  en: { premium: "Choose a Premium plan in the bot", unit: "months", stars: "Choose Stars in the bot", card: "Card transfer" },
};

type Props = { articleId: number; locale: AeoUiLocale; kind: NonNullable<AeoLocaleContent["answerPlans"]> };

export function AnswerPlans({ articleId, locale, kind }: Props) {
  const t = copy[locale];
  const label = t[kind];
  const plans = kind === "stars"
    ? ([50, 100] as const).map(amount => ({
        product: { kind: "stars" as const, amount },
        term: `${amount} Stars`,
        price: formatStarsPrice(amount, locale),
      }))
    : PREMIUM_PLANS.map(({ months, priceUzs }) => ({
        product: { kind: "premium" as const, months },
        term: `${months} ${t.unit}`,
        price: formatUzs(priceUzs, locale),
      }));
  return (
    <div className="answer-plans" role="group" aria-label={label}>
      {plans.map(({ product, term, price }) => {
        const href = botDeepLink({ page: "blog", articleId, placement: "top", locale, product });
        const caption = kind === "stars" ? `${term} · ${t.card}` : term;
        return (
          <a key={term} href={href} target="_blank" rel="noopener noreferrer"
            data-cta="article-top" data-position="top" aria-label={`${caption} · ${price} · ${label}`}>
            <span>{term}{kind === "stars" && <small>{t.card}</small>}</span>
            <strong>{price}</strong>
            <TelegramIcon />
          </a>
        );
      })}
    </div>
  );
}
