/**
 * Yakuniy sayt manzili (envsiz, loyiha konfiguratsiyasi). Trailing slash qo‘shilmaydi.
 *
 * MUHIM: bu qiymat saytga xizmat qilayotgan host bilan aynan bir xil bo‘lishi shart.
 * Vercel apex domenni (starstg.uz) www‘ga yo‘naltiradi, shuning uchun kanonik host — www.
 * Nomuvofiqlik sitemapdagi har bir manzilni redirect‘ga aylantiradi va Google ularni
 * «Page with redirect» deb indeksdan chiqaradi.
 */
export const SITE_URL_PUBLIC = "https://www.starstg.uz";

/** Telegram bot / Mini App havolasi. */
export const TELEGRAM_BOT_URL_PUBLIC = "https://t.me/StarsPaymee_bot";

/** Qo‘llab-quvvatlash (support) Telegram havolasi. */
export const TELEGRAM_SUPPORT_URL_PUBLIC = "https://t.me/StarsPaymeeSupport";

/** Bot backend (jonli statistika, sharhlar). Klient formasi ham shu manzilga yozadi. */
export const PUBLIC_API_BASE = "https://starspaymee.starstg.uz";

/**
 * Ijtimoiy tarmoqlar — `/instagram` sahifasi pastidagi ikonkalar.
 *
 * FAQAT TEKSHIRILGAN MANZIL. Bo'sh qiymatli tarmoq sahifada KO'RSATILMAYDI —
 * to'qilgan havola mijozni begona akkauntga yuborib qo'yishi mumkin.
 *   - telegram: brend kanali «Starspaymee⚡️», 2026-09-26 da tekshirildi
 *     (7 084 obunachi, tavsifida @StarsPaymee_bot va @StarsPaymeeSupport).
 *   - instagram, youtube: egasi bergan (2026-09-27), ikkalasi ochilishi va
 *     «StarsPaymee» nomi tekshirildi.
 */
export const SOCIAL_LINKS = {
  telegram: "https://t.me/StarsPaymee",
  instagram: "https://www.instagram.com/starspaymee",
  youtube: "https://www.youtube.com/@starspaymee",
} as const;

/** Business / API bo‘limi uchun alohida bot. */
export const TELEGRAM_API_BOT_URL = "https://t.me/starspaymee_api_bot";

/**
 * O'yin to'ldirish bo'limi alohida saytga ko'chirildi. Landing'dagi
 * `/gampay` sahifasi o'chirildi, eski manzillar shu yerga yo'naltiriladi.
 */
export const GEMPAY_URL = "https://www.gempay.uz/";

/** Do'kon brauzerda. iPhone'da shu manzil bosh ekranga qo'shiladi. */
export const WEB_STORE_URL = "https://web.starstg.uz/";

export function getSiteUrl(): string {
  return SITE_URL_PUBLIC.replace(/\/$/, "");
}

export function getTelegramBotUrl(): string {
  return TELEGRAM_BOT_URL_PUBLIC.replace(/\/$/, "");
}

export function getTelegramSupportUrl(): string {
  return TELEGRAM_SUPPORT_URL_PUBLIC.replace(/\/$/, "");
}

export const siteConfig = {
  name: "StarsPaymee",
  titleDefault: "StarsPaymee",
  description: "Telegram Stars platformasi",
  locale: "uz_UZ",
} as const;

/**
 * Qidiruv tizimlari uchun tasdiqlash (verification) kodlari.
 * Har bir panel «HTML tag» usulini bersa, faqat `content="..."` qiymatini qo‘ying.
 * Bo‘sh qoldirilgan qiymat uchun hech qanday meta-teg chiqmaydi.
 *
 * - google:  Search Console → Settings → Ownership verification → HTML tag
 * - bing:    Bing Webmaster Tools → HTML Meta Tag (msvalidate.01)
 * - yandex:  Yandex Webmaster → Meta tag (yandex-verification)
 */
export const SITE_VERIFICATION = {
  google: "",
  bing: "",
  yandex: "",
} as const;

/**
 * Xizmat ko‘rsatuvchi — «Aloqa», «Ommaviy oferta» va «Maxfiylik siyosati»
 * sahifalari hamda Organization JSON-LD uchun. Egasi (2026-10-20): yakka
 * tartibdagi tadbirkor (YaTT). Ism-familiya, STIR va telefon egasi bergach
 * yoziladi — to‘qib yozilmaydi. Bo‘sh maydon sahifada KO‘RSATILMAYDI.
 */
export const LEGAL_ENTITY: {
  form: "yatt" | "llc" | "self" | "none";
  /** YaTT ism-familiyasi (yoki yuridik shaxs nomi) */
  name: string;
  /** STIR (INN) */
  stir: string;
  /** Aloqa telefoni — +998 formatida; bo‘sh bo‘lsa chiqmaydi */
  phone: string;
  /** Manzil (ixtiyoriy) */
  address: string;
  /** Oferta va maxfiylik siyosati amal qila boshlagan sana (ISO) */
  effectiveDate: string;
} = {
  form: "yatt",
  name: "",
  stir: "",
  phone: "",
  address: "",
  effectiveDate: "2026-10-20",
};

/** Hujjatlarda ijrochi qanday ataladi (uz/ru/en). Nom bo‘sh bo‘lsa — faqat shakl. */
export function legalEntityLabel(locale: string): string {
  const form = {
    yatt: { uz: "Yakka tartibdagi tadbirkor", ru: "Индивидуальный предприниматель", en: "Individual entrepreneur" },
    llc: { uz: "MChJ", ru: "ООО", en: "LLC" },
    self: { uz: "O‘zini o‘zi band qilgan shaxs", ru: "Самозанятый", en: "Self-employed individual" },
    none: { uz: "Xizmat egasi", ru: "Владелец сервиса", en: "Service owner" },
  }[LEGAL_ENTITY.form];
  const f = form[locale as "uz" | "ru" | "en"] ?? form.uz;
  return LEGAL_ENTITY.name ? `${f} ${LEGAL_ENTITY.name}` : `${f} (StarsPaymee)`;
}

/**
 * Yandex Metrica hisoblagich raqami (8 xonali). Bo‘sh — kod umuman ulanmaydi.
 * Egasi metrika.yandex.ru da yaratib, raqamni bergach shu yerga yoziladi.
 * Webvisor (sessiya yozuvi) ataylab o‘chiq — maxfiylik siyosatida shunday deyilgan.
 */
export const YANDEX_METRICA_ID: string = "";
