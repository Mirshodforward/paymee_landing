/**
 * `/instagram` sahifasi reklama qiladigan sovg‘a.
 *
 * Telegram bu sovg‘ani olib tashlasa yoki yangisi chiqsa, shu fayl,
 * `public/insta/farishta/` dagi rasmlar va `messages/*.json` → `insta` dagi
 * nom almashtiriladi. Boshqa joyda narx yoki havola yozilmagan.
 *
 * Narxlar botdagi bilan bir xil bo‘lishi shart (starspaymeebot,
 * `frontend/src/constants/gifts.js`: GIFT_PRICE_MAP[50] va BOT_GIFT_PRICE;
 * server narxni o‘zi hisoblaydi). Tekshirilgan: 2026-12-25.
 */
export const FEATURED_GIFT = {
  /** Botdagi havola: `/start gfarishta-0-0-<manba>` → ayiqcha va «Gift olish» tugmasi. */
  slug: "farishta",
  /** Bot yuboradi: oluvchi botda Start bosgan bo‘lishi kerak, Stars’ga aylantirib bo‘lmaydi. */
  viaBotUzs: 11_000,
  /** Do‘kon akkaunti yuboradi: Stars’ga aylantirsa bo‘ladi, navbat bo‘lsa kechikadi. */
  viaAccountUzs: 12_000,
} as const;
