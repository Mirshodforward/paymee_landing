import { Link } from "@/i18n/navigation";
import { InfoCard, InfoGrid, KeyFacts, Notice } from "@/components/blog/aeo-blocks";
import { LegalFrame, legalLocale, type LegalLocale } from "@/components/legal/legal-frame";
import {
  LEGAL_ENTITY,
  SOCIAL_LINKS,
  TELEGRAM_API_BOT_URL,
  getTelegramBotUrl,
  getTelegramSupportUrl,
  legalEntityLabel,
} from "@/lib/site";

/**
 * «Aloqa» — faqat tekshirilgan kanallar: @StarsPaymeeSupport, bot, Telegram
 * kanali, Instagram, YouTube (lib/site.ts). Telefon va rekvizitlar
 * LEGAL_ENTITY to‘ldirilgach chiqadi. Email ATAYLAB yo‘q: @starstg.uz
 * pochtasi ishlamaydi (MX Vercel IP ga qaragan) — ishlamaydigan manzil
 * ko‘rsatish mijozni xabarsiz qoldiradi.
 */

export const contactMeta: Record<LegalLocale, { title: string; description: string }> = {
  uz: {
    title: "Aloqa — StarsPaymee qo‘llab-quvvatlash",
    description:
      "StarsPaymee bilan bog‘lanish: Telegram qo‘llab-quvvatlash @StarsPaymeeSupport, bot, kanal, Instagram va YouTube. Murojaatda buyurtma raqami va chekni yozing — tezroq hal bo‘ladi.",
  },
  ru: {
    title: "Контакты — поддержка StarsPaymee",
    description:
      "Как связаться со StarsPaymee: поддержка в Telegram @StarsPaymeeSupport, бот, канал, Instagram и YouTube. Укажите номер заказа и чек — так быстрее.",
  },
  en: {
    title: "Contact — StarsPaymee support",
    description:
      "How to reach StarsPaymee: Telegram support @StarsPaymeeSupport, the bot, the channel, Instagram and YouTube. Include your order number and receipt for a faster answer.",
  },
};

const COPY = {
  uz: {
    h1: "Aloqa",
    intro:
      "Barcha savollar Telegram orqali hal qilinadi — bu eng tez yo‘l. Bot kechayu kunduz avtomatik ishlaydi; buyurtma bo‘yicha savol bo‘lsa, qo‘llab-quvvatlashga yozing.",
    support: "Qo‘llab-quvvatlash",
    supportText: "Buyurtma, to‘lov va yetkazish bo‘yicha savollar. Telegram orqali yozing.",
    bot: "Bot va Mini App",
    botText: "Buyurtma berish, «Buyurtmalarim» va balans — hammasi botda.",
    channel: "Telegram kanal",
    channelText: "Yangiliklar, narx o‘zgarishlari va aksiyalar.",
    phone: "Telefon",
    phoneText: "Qo‘ng‘iroq va Telegram.",
    instagram: "Instagram",
    youtube: "YouTube",
    socialText: "Qisqa qo‘llanmalar va yangiliklar.",
    whatH: "Murojaatda nimani yozish kerak",
    what: [
      "Buyurtma raqami — botdagi «Buyurtmalarim» bo‘limida.",
      "To‘lov cheki yoki skrinshoti — summa, sana va vaqt ko‘rinsin.",
      "Qabul qiluvchining @username’i — buyurtmada qaysi nom yozilgan bo‘lsa.",
      "Muammo qisqacha: nima kutilgan edi, nima bo‘ldi.",
    ],
    bizH: "Hamkorlik va API",
    bizText: "Reseller dasturi, API orqali Stars va Premium sotish, hajmli xaridlar — alohida bot orqali.",
    bizLink: "Biznes va API sahifasi",
    reqH: "Rekvizitlar",
    reqProvider: "Xizmat ko‘rsatuvchi",
    reqStir: "STIR",
    reqAddress: "Manzil",
    safeLabel: "Xavfsizlik",
    safe: "StarsPaymee hech qachon Telegram parolini, SMS-kodini yoki akkauntga kirishni so‘ramaydi. Bunday so‘rov kelsa — bu firibgar; faqat yuqoridagi rasmiy manzillarga yozing.",
    docs: "Hujjatlar:",
    offer: "Ommaviy oferta",
    privacy: "Maxfiylik siyosati",
  },
  ru: {
    h1: "Контакты",
    intro:
      "Все вопросы решаются через Telegram — это самый быстрый путь. Бот работает автоматически круглосуточно; если вопрос по заказу — напишите в поддержку.",
    support: "Поддержка",
    supportText: "Вопросы по заказу, оплате и доставке. Пишите в Telegram.",
    bot: "Бот и Mini App",
    botText: "Оформление заказа, «Мои заказы» и баланс — всё в боте.",
    channel: "Telegram-канал",
    channelText: "Новости, изменения цен и акции.",
    phone: "Телефон",
    phoneText: "Звонок и Telegram.",
    instagram: "Instagram",
    youtube: "YouTube",
    socialText: "Короткие инструкции и новости.",
    whatH: "Что указать в обращении",
    what: [
      "Номер заказа — в разделе «Мои заказы» в боте.",
      "Чек или скриншот оплаты — чтобы были видны сумма, дата и время.",
      "@username получателя — тот, что был в заказе.",
      "Кратко суть: что ожидалось и что произошло.",
    ],
    bizH: "Партнёрство и API",
    bizText: "Реселлерская программа, продажа Stars и Premium через API, оптовые покупки — через отдельного бота.",
    bizLink: "Страница «Бизнес и API»",
    reqH: "Реквизиты",
    reqProvider: "Исполнитель",
    reqStir: "ИНН (STIR)",
    reqAddress: "Адрес",
    safeLabel: "Безопасность",
    safe: "StarsPaymee никогда не запрашивает пароль от Telegram, SMS-код или вход в аккаунт. Если такое просят — это мошенники; пишите только по официальным адресам выше.",
    docs: "Документы:",
    offer: "Публичная оферта",
    privacy: "Политика конфиденциальности",
  },
  en: {
    h1: "Contact",
    intro:
      "Everything is handled through Telegram — it is the fastest way. The bot runs automatically around the clock; for a question about an order, write to support.",
    support: "Support",
    supportText: "Questions about an order, payment or delivery. Write on Telegram.",
    bot: "Bot and Mini App",
    botText: "Ordering, “My orders” and your balance — all in the bot.",
    channel: "Telegram channel",
    channelText: "News, price changes and promotions.",
    phone: "Phone",
    phoneText: "Calls and Telegram.",
    instagram: "Instagram",
    youtube: "YouTube",
    socialText: "Short guides and news.",
    whatH: "What to include in your message",
    what: [
      "The order number — in “My orders” in the bot.",
      "The payment receipt or a screenshot — showing the amount, date and time.",
      "The recipient’s @username — the one used in the order.",
      "A short description: what you expected and what happened.",
    ],
    bizH: "Partnership and API",
    bizText: "The reseller programme, selling Stars and Premium through the API, bulk purchases — via a separate bot.",
    bizLink: "The Business & API page",
    reqH: "Details",
    reqProvider: "Service provider",
    reqStir: "Tax ID (STIR)",
    reqAddress: "Address",
    safeLabel: "Security",
    safe: "StarsPaymee never asks for your Telegram password, SMS code or account login. If someone does, it is a scam — write only to the official addresses above.",
    docs: "Documents:",
    offer: "Public offer",
    privacy: "Privacy policy",
  },
} as const;

export function ContactPage({ locale }: { locale: string }) {
  const l = legalLocale(locale);
  const c = COPY[l];
  const supportUrl = getTelegramSupportUrl();
  const botUrl = getTelegramBotUrl();
  const handle = (u: string) => "@" + u.replace(/^https?:\/\/t\.me\//, "");
  const phoneHref = LEGAL_ENTITY.phone ? `tel:${LEGAL_ENTITY.phone.replace(/[^\d+]/g, "")}` : "";
  const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

  return (
    <LegalFrame locale={locale} path="/aloqa" title={c.h1} intro={c.intro} pageType="ContactPage">
      <InfoGrid>
        <InfoCard emoji="💬" title={c.support}>
          <a href={supportUrl} {...ext}>
            {handle(supportUrl)}
          </a>
          <br />
          {c.supportText}
        </InfoCard>
        <InfoCard emoji="🤖" title={c.bot}>
          <a href={botUrl} {...ext}>
            {handle(botUrl)}
          </a>
          <br />
          {c.botText}
        </InfoCard>
        <InfoCard emoji="📣" title={c.channel}>
          <a href={SOCIAL_LINKS.telegram} {...ext}>
            {handle(SOCIAL_LINKS.telegram)}
          </a>
          <br />
          {c.channelText}
        </InfoCard>
        {LEGAL_ENTITY.phone ? (
          <InfoCard emoji="📞" title={c.phone}>
            <a href={phoneHref}>{LEGAL_ENTITY.phone}</a>
            <br />
            {c.phoneText}
          </InfoCard>
        ) : null}
        <InfoCard emoji="📸" title={c.instagram}>
          <a href={SOCIAL_LINKS.instagram} {...ext}>
            instagram.com/starspaymee
          </a>
          <br />
          {c.socialText}
        </InfoCard>
        <InfoCard emoji="▶️" title={c.youtube}>
          <a href={SOCIAL_LINKS.youtube} {...ext}>
            youtube.com/@starspaymee
          </a>
          <br />
          {c.socialText}
        </InfoCard>
      </InfoGrid>

      <KeyFacts label={c.whatH}>
        {c.what.map((w) => (
          <li key={w}>{w}</li>
        ))}
      </KeyFacts>

      <h2>{c.bizH}</h2>
      <p>
        {c.bizText}{" "}
        <a href={TELEGRAM_API_BOT_URL} {...ext}>
          {handle(TELEGRAM_API_BOT_URL)}
        </a>{" "}
        · <Link href="/business">{c.bizLink}</Link>
      </p>

      <h2>{c.reqH}</h2>
      <p>
        <b>{c.reqProvider}:</b> {legalEntityLabel(locale)}
        {LEGAL_ENTITY.stir ? (
          <>
            <br />
            <b>{c.reqStir}:</b> {LEGAL_ENTITY.stir}
          </>
        ) : null}
        {LEGAL_ENTITY.address ? (
          <>
            <br />
            <b>{c.reqAddress}:</b> {LEGAL_ENTITY.address}
          </>
        ) : null}
        <br />
        Telegram: {handle(supportUrl)}
      </p>

      <Notice label={c.safeLabel}>{c.safe}</Notice>

      <p>
        {c.docs} <Link href="/oferta">{c.offer}</Link> · <Link href="/maxfiylik">{c.privacy}</Link>
      </p>
    </LegalFrame>
  );
}
