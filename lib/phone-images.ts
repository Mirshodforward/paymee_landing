/**
 * iPhone 18 Pro Max suratlari — o'zimiz chizgan 3D model va do'konning haqiqiy
 * ekranlari (web.starstg.uz, namuna ma'lumotlar bilan).
 *
 * Do'kon ko'rinishi yoki narxlar o'zgarsa, ekranlar qayta olinadi va papka
 * raqami oshiriladi (`v1` → `v2`): fayllar brauzerda bir yil saqlanadi.
 */
const BASE = "/phone/v1";

export type Locale = "uz" | "ru" | "en";
export type StoreScreen = "open" | "choose" | "pay" | "done";

const lang = (locale: string): Locale => (locale === "ru" || locale === "en" ? locale : "uz");

/** Ikki telefonli katta suratlar: bosh sahifa, ilova bo'limi, ilova sahifasi. */
export function duoImage(name: "hero" | "ilova" | "apk", locale: string) {
  const path = `${BASE}/${name}-${lang(locale)}`;
  return {
    files: [
      { path: `${path}-760`, width: 760 },
      { path: `${path}-1400`, width: 1400 },
    ],
    width: 1400,
    height: 1660,
  } as const;
}

/** Telefonning orqa tomoni, yulduzimiz bilan. */
export const backImage = {
  files: [
    { path: `${BASE}/back-600`, width: 600 },
    { path: `${BASE}/back-1000`, width: 1000 },
  ],
  width: 1000,
  height: 1186,
} as const;

/** Ekrani ochiq korpus: ostidagi rasm yoki HTML ko'rinib turadi. */
export const frameImage = {
  files: [{ path: `${BASE}/frame`, width: 660 }],
  width: 660,
  height: 1368,
} as const;

export function screenImage(screen: StoreScreen, locale: string) {
  return {
    files: [{ path: `${BASE}/${screen}-${lang(locale)}`, width: 640 }],
    width: 640,
    height: 1391,
  } as const;
}
