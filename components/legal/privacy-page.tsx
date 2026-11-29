import { Link } from "@/i18n/navigation";
import { LegalFrame, LegalSections, legalLocale, type LegalLocale, type LegalSection } from "@/components/legal/legal-frame";
import { LEGAL_ENTITY, YANDEX_METRICA_ID, getTelegramSupportUrl, legalEntityLabel } from "@/lib/site";

/**
 * Maxfiylik siyosati — faqat haqiqatan yig‘iladigan ma’lumotlar (2026-10-20
 * da kod bo‘yicha tekshirildi):
 *   - bot: Telegram user id, ism, username, til, referal kodi, kelish manbasi
 *     (server.js /api/referral/register → users jadvali);
 *   - buyurtma: tur, miqdor, qabul qiluvchi @username, to‘lov usuli, holat, vaqt;
 *   - sayt sharhi: ism, baho, matn, til + tuzlangan IP xeshi (spam chegarasi,
 *     modules/reviews/routes.js ipHashOf);
 *   - sayt: NEXT_LOCALE cookie (til), Tashrif analitikasi (cookie’siz);
 *   - Yandex Metrica bandi faqat YANDEX_METRICA_ID to‘ldirilganda chiqadi.
 * Karta raqamlari yig‘ilmaydi: shlyuz to‘lovini to‘lov tizimi qayta ishlaydi.
 */

export const privacyMeta: Record<LegalLocale, { title: string; description: string }> = {
  uz: {
    title: "Maxfiylik siyosati — StarsPaymee",
    description:
      "StarsPaymee qaysi ma’lumotlarni yig‘adi (Telegram ID, username, buyurtma ma’lumotlari), ular nima uchun ishlatiladi, kimga uzatiladi, qancha saqlanadi va foydalanuvchi huquqlari.",
  },
  ru: {
    title: "Политика конфиденциальности — StarsPaymee",
    description:
      "Какие данные собирает StarsPaymee (Telegram ID, username, данные заказа), для чего они используются, кому передаются, сколько хранятся и какие права есть у пользователя.",
  },
  en: {
    title: "Privacy policy — StarsPaymee",
    description:
      "What data StarsPaymee collects (Telegram ID, username, order details), what it is used for, who it is shared with, how long it is kept and the user’s rights.",
  },
};

function sections(l: LegalLocale, support: string, metrica: boolean): LegalSection[] {
  const provider = legalEntityLabel(l);
  if (l === "ru") {
    return [
      {
        title: "Кто обрабатывает данные",
        blocks: [
          `Оператор данных — ${provider} (далее — Сервис), владелец бота @StarsPaymee_bot, его Mini App и сайта www.starstg.uz. По вопросам данных пишите в поддержку ${support}.`,
        ],
      },
      {
        title: "Какие данные собираются",
        blocks: [
          "При открытии бота или Mini App Telegram передаёт Сервису: идентификатор пользователя (ID), имя, @username и язык интерфейса. Дополнительно сохраняются реферальный код, кто пригласил пользователя, и с какой страницы сайта он пришёл.",
          "При заказе: вид товара, количество или срок, @username получателя, способ оплаты, сумма, статус и время. Для оплаты с Баланса — движения по Балансу.",
          "При оплате: Сервис не получает и не хранит номера банковских карт. Платежи через Click, Payme, Uzum, Paynet и СБП обрабатывают эти платёжные системы по своим правилам. При переводе на карту Сервис видит сумму и время поступления, чтобы сопоставить платёж с заказом.",
          "На сайте: функциональный cookie NEXT_LOCALE (выбранный язык); обезличенная статистика посещений Tashrif без cookie (источники, параметры рекламных кампаний, тип устройства и приблизительное местоположение); факт нажатия на кнопки перехода в бот (страница и блок). При отправке отзыва — имя, оценка, текст, язык и хеш IP-адреса (необратимый, с солью) для ограничения спама.",
          ...(metrica
            ? ["Яндекс Метрика: обезличенная статистика посещений, данные об устройстве и браузере, cookie Яндекса. Запись сессий (Вебвизор) отключена."]
            : []),
          "Сервис никогда не запрашивает пароль от Telegram, SMS-коды или код двухфакторной защиты.",
        ],
      },
      {
        title: "Для чего используются",
        blocks: [
          [
            "исполнение заказов и доставка на указанный @username;",
            "поддержка и разбор спорных ситуаций по номеру заказа;",
            "предотвращение мошенничества и злоупотреблений (лимиты, проверка платежей, спам-защита);",
            "уведомления о статусе заказа в боте;",
            "статистика и улучшение Сервиса;",
            "выполнение требований законодательства, в том числе учёт платежей.",
          ],
        ],
      },
      {
        title: "Кому передаются",
        blocks: [
          "Данные передаются только в объёме, необходимом для исполнения заказа: Telegram и его платформе Fragment (доставка Stars и Premium по @username), платёжным системам и их агрегатору (проведение оплаты), партнёрской площадке NFT (аренда и покупка NFT-подарков), поставщику облачного хостинга (размещение сайта и хранение данных).",
          "Сервис не продаёт и не передаёт данные третьим лицам в рекламных целях. Передача по запросу государственных органов — только в случаях, предусмотренных законом.",
        ],
      },
      {
        title: "Сколько хранятся",
        blocks: [
          "Данные заказов и платежей хранятся в течение срока, необходимого для учёта и разбора споров, а также установленного законодательством. Отзывы хранятся до удаления по запросу автора. Хеш IP-адреса отзыва не позволяет восстановить адрес.",
        ],
      },
      {
        title: "Права пользователя",
        blocks: [
          `Вы можете запросить сведения о своих данных, их исправление или удаление, написав в поддержку ${support} с того же аккаунта Telegram. Данные, которые Сервис обязан хранить по закону (например, о платежах), удаляются после истечения установленного срока. Отзыв можно удалить или изменить по запросу.`,
        ],
      },
      {
        title: "Безопасность",
        blocks: [
          "Соединение с сайтом и ботом защищено HTTPS. Доступ к данным ограничен владельцем и администраторами Сервиса. Сервис не хранит пароли пользователей, поскольку не запрашивает их.",
        ],
      },
      {
        title: "Возраст",
        blocks: ["Сервис предназначен для лиц, которым разрешено пользоваться Telegram по его условиям; несовершеннолетние пользуются Сервисом с согласия родителей."],
      },
      {
        title: "Изменения",
        blocks: ["Новая редакция политики публикуется на этой странице с указанием даты. Продолжение использования Сервиса после публикации означает согласие с новой редакцией."],
      },
    ];
  }
  if (l === "en") {
    return [
      {
        title: "Who processes the data",
        blocks: [
          `The data controller is ${provider} (the Service), the owner of the @StarsPaymee_bot bot, its Mini App and the website www.starstg.uz. For data questions, write to support at ${support}.`,
        ],
      },
      {
        title: "What data is collected",
        blocks: [
          "When you open the bot or the Mini App, Telegram passes the Service your user ID, name, @username and interface language. The Service also stores your referral code, who invited you, and which website page you came from.",
          "When you order: the product type, amount or term, the recipient’s @username, payment method, total, status and time. For Balance payments — Balance movements.",
          "When you pay: the Service does not receive or store bank card numbers. Payments through Click, Payme, Uzum, Paynet and SBP are processed by those payment systems under their own rules. For a card transfer the Service sees the amount and time of arrival in order to match the payment to the order.",
          "On the website: the functional NEXT_LOCALE cookie (your chosen language); anonymous Tashrif visit statistics without cookies (referral sources, campaign parameters, device type and approximate location); whether a “open the bot” button was pressed (page and block). When you submit a review — name, rating, text, language and a salted, irreversible hash of your IP address to limit spam.",
          ...(metrica
            ? ["Yandex Metrica: anonymous visit statistics, device and browser data, Yandex cookies. Session recording (Webvisor) is switched off."]
            : []),
          "The Service never asks for your Telegram password, SMS codes or two-step verification code.",
        ],
      },
      {
        title: "What it is used for",
        blocks: [
          [
            "fulfilling orders and delivering to the given @username;",
            "support and resolving disputes by order number;",
            "preventing fraud and abuse (limits, payment checks, spam protection);",
            "order status notifications in the bot;",
            "statistics and improving the Service;",
            "meeting legal requirements, including payment records.",
          ],
        ],
      },
      {
        title: "Who it is shared with",
        blocks: [
          "Data is shared only as far as an order requires: with Telegram and its Fragment platform (delivering Stars and Premium by @username), payment systems and their aggregator (processing payment), the partner NFT marketplace (NFT gift rental and purchase), the cloud hosting provider (website hosting and data storage).",
          "The Service does not sell data or share it with third parties for advertising. Disclosure to public authorities happens only where the law requires it.",
        ],
      },
      {
        title: "How long it is kept",
        blocks: [
          "Order and payment data is kept for as long as accounting, dispute resolution and the law require. Reviews are kept until the author asks for deletion. The hashed IP address of a review cannot be turned back into an address.",
        ],
      },
      {
        title: "Your rights",
        blocks: [
          `You can ask what data the Service holds about you, have it corrected or deleted by writing to support at ${support} from the same Telegram account. Data the Service must keep by law (such as payment records) is deleted once the required period ends. A review can be deleted or changed on request.`,
        ],
      },
      {
        title: "Security",
        blocks: [
          "The connection to the website and the bot is protected by HTTPS. Access to data is limited to the owner and administrators of the Service. The Service stores no user passwords because it never asks for them.",
        ],
      },
      {
        title: "Age",
        blocks: ["The Service is for people allowed to use Telegram under its terms; minors use the Service with parental consent."],
      },
      {
        title: "Changes",
        blocks: ["A new version of this policy is published on this page with its date. Continuing to use the Service after publication means you accept the new version."],
      },
    ];
  }
  return [
    {
      title: "Ma’lumotlarga kim ishlov beradi",
      blocks: [
        `Ma’lumotlar operatori — ${provider} (keyingi o‘rinlarda Xizmat), @StarsPaymee_bot boti, uning Mini App’i va www.starstg.uz saytining egasi. Ma’lumotlar bo‘yicha savollar uchun ${support} qo‘llab-quvvatlash xizmatiga yozing.`,
      ],
    },
    {
      title: "Qanday ma’lumotlar yig‘iladi",
      blocks: [
        "Bot yoki Mini App ochilganda Telegram Xizmatga foydalanuvchi identifikatori (ID), ism, @username va interfeys tilini uzatadi. Qo‘shimcha ravishda referal kod, foydalanuvchini kim taklif qilgani va saytning qaysi sahifasidan kelgani saqlanadi.",
        "Buyurtmada: mahsulot turi, miqdor yoki muddat, qabul qiluvchining @username’i, to‘lov usuli, summa, holat va vaqt. Balansdan to‘lovda — Balans harakatlari.",
        "To‘lovda: Xizmat bank kartalari raqamlarini olmaydi va saqlamaydi. Click, Payme, Uzum, Paynet va SBP orqali to‘lovlarni shu to‘lov tizimlari o‘z qoidalari bo‘yicha qayta ishlaydi. Kartaga o‘tkazmada Xizmat to‘lovni buyurtmaga bog‘lash uchun tushgan summa va vaqtni ko‘radi.",
        "Saytda: funksional NEXT_LOCALE cookie’si (tanlangan til); cookie’siz anonim Tashrif statistikasi (tashrif manbasi, reklama kampaniyasi parametrlari, qurilma turi va taxminiy joylashuv); botga o‘tish tugmasi bosilgani (sahifa va blok). Sharh yuborilganda — ism, baho, matn, til va spamni cheklash uchun IP-manzilning tuzlangan, qaytarib bo‘lmaydigan xeshi.",
        ...(metrica
          ? ["Yandex Metrica: anonim tashrif statistikasi, qurilma va brauzer ma’lumotlari, Yandex cookie’lari. Sessiya yozuvi (Vebvizor) o‘chirilgan."]
          : []),
        "Xizmat hech qachon Telegram parolini, SMS-kodlarni yoki ikki bosqichli himoya kodini so‘ramaydi.",
      ],
    },
    {
      title: "Nima uchun ishlatiladi",
      blocks: [
        [
          "buyurtmalarni bajarish va ko‘rsatilgan @username’ga yetkazish;",
          "qo‘llab-quvvatlash va buyurtma raqami bo‘yicha nizoli holatlarni hal qilish;",
          "firibgarlik va suiiste’molning oldini olish (cheklovlar, to‘lovni tekshirish, spamdan himoya);",
          "botda buyurtma holati haqida xabarlar;",
          "statistika va Xizmatni yaxshilash;",
          "qonunchilik talablarini bajarish, jumladan to‘lovlar hisobi.",
        ],
      ],
    },
    {
      title: "Kimga uzatiladi",
      blocks: [
        "Ma’lumotlar faqat buyurtmani bajarish uchun zarur hajmda uzatiladi: Telegram va uning Fragment platformasiga (Stars va Premium’ni @username bo‘yicha yetkazish), to‘lov tizimlari va ularning agregatoriga (to‘lovni o‘tkazish), NFT hamkor maydonchasiga (NFT sovg‘alarni ijaraga olish va sotib olish), bulutli hosting provayderiga (saytni joylashtirish va ma’lumotlarni saqlash).",
        "Xizmat ma’lumotlarni sotmaydi va reklama maqsadida uchinchi shaxslarga bermaydi. Davlat organlari so‘roviga ko‘ra uzatish — faqat qonunda nazarda tutilgan hollarda.",
      ],
    },
    {
      title: "Qancha saqlanadi",
      blocks: [
        "Buyurtma va to‘lov ma’lumotlari hisob yuritish, nizolarni hal qilish va qonunchilikda belgilangan muddat davomida saqlanadi. Sharhlar muallif so‘roviga ko‘ra o‘chirilguncha saqlanadi. Sharhdagi IP-manzil xeshidan manzilni tiklab bo‘lmaydi.",
      ],
    },
    {
      title: "Foydalanuvchi huquqlari",
      blocks: [
        `O‘z ma’lumotlaringiz haqida ma’lumot olish, ularni tuzatish yoki o‘chirishni so‘rash uchun o‘sha Telegram akkauntidan ${support} qo‘llab-quvvatlash xizmatiga yozing. Xizmat qonun bo‘yicha saqlashi shart bo‘lgan ma’lumotlar (masalan, to‘lovlar haqida) belgilangan muddat tugagach o‘chiriladi. Sharhni so‘rov bo‘yicha o‘chirish yoki o‘zgartirish mumkin.`,
      ],
    },
    {
      title: "Xavfsizlik",
      blocks: [
        "Sayt va bot bilan aloqa HTTPS orqali himoyalangan. Ma’lumotlarga kirish Xizmat egasi va administratorlari bilan cheklangan. Xizmat foydalanuvchi parollarini saqlamaydi, chunki ularni so‘ramaydi.",
      ],
    },
    {
      title: "Yosh",
      blocks: ["Xizmat Telegram shartlariga ko‘ra undan foydalanishga ruxsat etilgan shaxslar uchun mo‘ljallangan; voyaga yetmaganlar Xizmatdan ota-onasi roziligi bilan foydalanadi."],
    },
    {
      title: "O‘zgartirishlar",
      blocks: ["Siyosatning yangi tahriri shu sahifada sana bilan e’lon qilinadi. E’londan keyin Xizmatdan foydalanishni davom ettirish yangi tahrirga rozilik hisoblanadi."],
    },
  ];
}

const COPY = {
  uz: { h1: "Maxfiylik siyosati", effective: "Amal qiladi", contact: "Aloqa", offer: "Ommaviy oferta" },
  ru: { h1: "Политика конфиденциальности", effective: "Действует с", contact: "Контакты", offer: "Публичная оферта" },
  en: { h1: "Privacy policy", effective: "Effective from", contact: "Contact", offer: "Public offer" },
} as const;

export function PrivacyPage({ locale }: { locale: string }) {
  const l = legalLocale(locale);
  const c = COPY[l];
  const support = "@" + getTelegramSupportUrl().replace(/^https?:\/\/t\.me\//, "");
  return (
    <LegalFrame locale={locale} path="/maxfiylik" title={c.h1} meta={`${c.effective}: ${LEGAL_ENTITY.effectiveDate}`}>
      <LegalSections sections={sections(l, support, YANDEX_METRICA_ID.trim().length > 0)} />
      <p>
        <Link href="/aloqa">{c.contact}</Link> · <Link href="/oferta">{c.offer}</Link>
      </p>
    </LegalFrame>
  );
}
