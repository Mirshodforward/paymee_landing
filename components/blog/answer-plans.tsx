import { TelegramIcon } from "@/components/v2/icons";
import type { AeoUiLocale } from "@/lib/blog-aeo/types";
import { formatUzs, PREMIUM_PLANS } from "@/lib/products";
import { botDeepLink } from "@/lib/telegram-deeplink";

const copy = {
  uz: { label: "Premium muddatini botda tanlash", unit: "oy" },
  ru: { label: "Выбрать срок Premium в боте", unit: "мес." },
  en: { label: "Choose a Premium plan in the bot", unit: "months" },
};

export function AnswerPlans({ articleId, locale }: { articleId: number; locale: AeoUiLocale }) {
  const { label, unit } = copy[locale];
  return (
    <div className="answer-plans" role="group" aria-label={label}>
      {PREMIUM_PLANS.map(({ months, priceUzs }) => {
        const href = botDeepLink({
          page: "blog", articleId, placement: "top", locale, product: { kind: "premium", months },
        });
        const term = `${months} ${unit}`;
        const price = formatUzs(priceUzs, locale);
        return (
          <a key={months} href={href} target="_blank" rel="noopener noreferrer"
            data-cta="article-top" data-position="top" aria-label={`${term} · ${price} · ${label}`}>
            <span>{term}</span>
            <strong>{price}</strong>
            <TelegramIcon />
          </a>
        );
      })}
    </div>
  );
}
