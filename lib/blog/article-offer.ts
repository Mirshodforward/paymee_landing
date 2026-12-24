import type { BlogCategory } from "@/lib/blog-posts";
import type { AeoUiLocale } from "@/lib/blog-aeo/types";
import { PREMIUM_PLANS } from "@/lib/products";
import { botDeepLink, type DeepLinkProduct } from "@/lib/telegram-deeplink";

export type ArticleContext = {
  articleId: number;
  locale: AeoUiLocale;
  product: DeepLinkProduct;
  usePostCopy?: boolean;
};

// Faqat do‘konning SECTION_PATHS ro‘yxatida bor bo‘limlardan foydalanamiz.
export function articleContext(
  { articleId, category, slug }: { articleId: number; category: BlogCategory; slug: string },
  locale: string,
): ArticleContext {
  const ui = locale === "ru" || locale === "en" ? locale : "uz";
  const product = defaultProduct(category, slug);
  return { articleId, locale: ui, product };
}

function defaultProduct(category: BlogCategory, slug: string): DeepLinkProduct {
  if (category === "Xavfsizlik") return { kind: "open" };
  // Maqola 6 oylikni maslahat beradi, tugma ham o‘shani ochsin.
  if (slug === "telegram-premium-3-oylik-yoki-6-oylik") return { kind: "premium", months: 6 };
  if (category === "Premium") return { kind: "premium", months: PREMIUM_PLANS[0].months };
  if (category === "Stars") {
    const amount = slug.includes("1000-stars") ? 1000
      : /eng-kam-nechta|xabar-yuborish-stars/.test(slug) ? 50 : 100;
    return { kind: "stars", amount };
  }
  // NFT bozorida ijara yo‘q: ijara uchun do‘konning bosh sahifasi ochiladi.
  if (/(?:^|-)ijara/.test(slug)) return { kind: "open" };
  if (category === "Gifts") {
    return { kind: "section", key: /(?:^|-)nft(?:-|$)|kolleksion/.test(slug) ? "nft" : "gifts" };
  }
  if (category === "O‘yinlar" || category === "Steam") return { kind: "section", key: "games" };
  if (/(?:^|-)boost(?:-|$)|kanal-reytingi|kanal-rivojlantirish/.test(slug)) return { kind: "section", key: "boost" };
  if (slug === "telegram-raqam-sotib-olish") return { kind: "section", key: "numbers" };
  if (slug === "telegram-stars-yoki-premium") return { kind: "stars", amount: 100 };
  return { kind: "open" };
}

type Copy = [button: string, heading: string, detail: string];

function copyFor(product: DeepLinkProduct, locale: AeoUiLocale): Copy {
  const pick = (uz: Copy, ru: Copy, en: Copy) => locale === "en" ? en : locale === "ru" ? ru : uz;
  if (product.kind === "premium") {
    const plan = PREMIUM_PLANS.find((p) => p.months === product.months);
    if (!plan) throw new Error("Blogda mavjud bo‘lmagan Premium tarifi");
    const n = plan.months;
    const price = plan.priceUzs.toLocaleString("en-US").replace(/,/g, " ");
    return pick(
      [`Premium ${n} oy — ${price} so‘m`, "Telegram Premium olish", "Qabul qiluvchining @username’ini va obuna muddatini to‘lovdan oldin tekshiring."],
      [`Premium ${n} мес. — ${price} сум`, "Купить Telegram Premium", "Перед оплатой проверьте @username получателя и срок подписки."],
      [`Premium ${n} months — ${price} UZS`, "Get Telegram Premium", "Check the recipient’s @username and the subscription length before paying."],
    );
  }
  if (product.kind === "stars") {
    const n = product.amount;
    return pick(
      [`${n} Stars olish`, "Telegram Stars olish", "Stars sonini o‘zgartirishingiz mumkin. To‘lovdan oldin @username va jami summani tekshiring."],
      [`Купить ${n} Stars`, "Купить Telegram Stars", "Количество Stars можно изменить. Перед оплатой проверьте @username и сумму."],
      [`Get ${n} Stars`, "Get Telegram Stars", "You can change the amount. Check the recipient’s @username and the total before paying."],
    );
  }
  if (product.kind === "gift" || (product.kind === "section" && product.key === "gifts")) {
    const bear = product.kind === "gift" && product.slug === "ayiqcha";
    return pick(
      [bear ? "Ayiqcha sovg‘asini ochish" : "Sovg‘alarni ko‘rish", "Telegram sovg‘alari", "Sovg‘a narxi va oluvchining @username’ini tekshiring."],
      [bear ? "Открыть подарок «Мишка»" : "Посмотреть подарки", "Подарки Telegram", "Проверьте цену подарка и @username получателя."],
      [bear ? "View the teddy bear gift" : "Browse gifts", "Telegram gifts", "Check the gift price and the recipient’s @username."],
    );
  }
  if (product.kind === "section") {
    switch (product.key) {
      case "games": return pick(
        ["O‘yinlarni ko‘rish", "O‘yin xizmatlari", "Do‘konda o‘yin yoki Steam bo‘limini tanlang. Hisob va hudud mosligini tekshiring."],
        ["Посмотреть игры", "Игровые услуги", "Выберите игру или Steam в магазине. Проверьте аккаунт и регион."],
        ["Browse games", "Game services", "Choose a game or Steam in the store. Check the account and region."],
      );
      case "nft": return pick(
        ["Kolleksiyalarni ko‘rish", "Kolleksion sovg‘alar", "Sovg‘aning nomi, raqami va narxini solishtiring."],
        ["Посмотреть коллекции", "Коллекционные подарки", "Сверьте название, номер и цену подарка."],
        ["Browse collections", "Collectible gifts", "Compare the gift name, number and price."],
      );
      case "boost": return pick(
        ["Boost shartlarini ko‘rish", "Telegram Boost", "Kanal havolasi, boost soni va muddatini tekshiring."],
        ["Посмотреть условия бустов", "Бусты Telegram", "Проверьте ссылку на канал, количество бустов и срок."],
        ["View boost options", "Telegram boosts", "Check the channel link, boost count and duration."],
      );
      case "numbers": return pick(
        ["Raqamlarni ko‘rish", "Telegram raqamlari", "Mamlakat va mavjud raqamlar ro‘yxatini tekshiring."],
        ["Посмотреть номера", "Номера для Telegram", "Проверьте страну и список доступных номеров."],
        ["Browse numbers", "Numbers for Telegram", "Check the country and the list of available numbers."],
      );
    }
  }
  return pick(
    ["Rasmiy botni ochish", "StarsPaymee xizmatlari", "Bot nomini tekshiring. Parol yoki Telegram tasdiqlash kodini hech kimga bermang."],
    ["Открыть официальный бот", "Сервисы StarsPaymee", "Проверьте имя бота. Никому не сообщайте пароль и код входа в Telegram."],
    ["Open the official bot", "StarsPaymee services", "Check the bot name. Never share your password or Telegram login code."],
  );
}

// Eski umumiy reklama matni o‘rniga tugma bosilganda nima ochilishini tushuntiramiz.
function inlineDetail(product: DeepLinkProduct, locale: AeoUiLocale): string {
  const pick = (uz: string, ru: string, en: string) => locale === "en" ? en : locale === "ru" ? ru : uz;
  switch (product.kind) {
    case "premium":
      return pick("1 oylik Premium hozircha sotuvda yo‘q. 3, 6 yoki 12 oyni tanlashingiz mumkin.",
        "Подписка на месяц пока недоступна. Выберите 3, 6 или 12 месяцев.",
        "One month is currently unavailable. Choose 3, 6 or 12 months.");
    case "stars":
      return pick("Do‘konda Stars sonini o‘zgartirib, jami narxni ko‘ring.",
        "В магазине можно изменить количество Stars и проверить итоговую цену.",
        "Adjust the number of Stars in the store to see the total.");
    case "open":
      return pick("Rasmiy botimiz — @StarsPaymee_bot.", "Наш официальный бот — @StarsPaymee_bot.",
        "Our official bot is @StarsPaymee_bot.");
    default:
      return pick("Bot orqali do‘konga o‘tib, narx va mavjud variantlarni ko‘ring.",
        "Перейдите в магазин через бота, чтобы посмотреть цены и доступные варианты.",
        "Visit the store through the bot to check prices and availability.");
  }
}

export function articleOffer(ctx: ArticleContext, placement: "mid" | "end", override?: DeepLinkProduct) {
  // Matnda aniq paket ko‘rsatilgan bo‘lsa, uni rukn bo‘yicha tanlov almashtirmaydi.
  const product = override ?? ctx.product;
  const [label, heading, detail] = copyFor(product, ctx.locale);
  const href = botDeepLink({ page: "blog", articleId: ctx.articleId, placement, product });
  return { label, heading, detail: placement === "mid" ? inlineDetail(product, ctx.locale) : detail, href };
}
