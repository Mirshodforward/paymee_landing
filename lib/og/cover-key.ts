/** Maqola muqovasidagi o‘yin ikonkasi kaliti (public/og/games/<key>.png). */
export const COVER_KEYS = [
  "roblox",
  "standoff-2",
  "free-fire",
  "pubg-mobile",
  "bigo-live",
  "mobile-legends",
  "steam",
  "brawl-stars",
  "blood-strike",
  "call-of-duty-mobile",
  "magic-chess-go-go",
  "honor-of-kings",
  "delta-force",
  "asphalt-9",
] as const;

export type CoverKey = (typeof COVER_KEYS)[number];

const PATTERNS: Record<CoverKey, RegExp> = {
  roblox: /roblox|robux/,
  "standoff-2": /standoff/,
  "free-fire": /free[\s-]*fire/,
  "pubg-mobile": /pubg/,
  "bigo-live": /bigo/,
  "mobile-legends": /mobile[\s-]*legends|mlbb/,
  steam: /steam/,
  "brawl-stars": /brawl[\s-]*stars/,
  "blood-strike": /blood[\s-]*strike/,
  "call-of-duty-mobile": /call[\s-]*of[\s-]*duty|codm/,
  "magic-chess-go-go": /magic[\s-]*chess/,
  "honor-of-kings": /honor[\s-]*of[\s-]*kings/,
  "delta-force": /delta[\s-]*force/,
  "asphalt-9": /asphalt/,
};

/** Matnda tilga olingan barcha o‘yin kalitlari, eng erta tilga olinganidan boshlab. */
function matches(haystack: string): CoverKey[] {
  const found: { key: CoverKey; index: number }[] = [];
  for (const key of COVER_KEYS) {
    const index = PATTERNS[key].exec(haystack)?.index;
    if (index !== undefined) found.push({ key, index });
  }
  // Barqaror saralash: teng indeksda COVER_KEYS tartibi saqlanadi.
  return found.sort((a, b) => a.index - b.index).map((m) => m.key);
}

/**
 * Maqola qaysi o‘yin haqida ekanini aniqlaydi.
 * 1) Slug: bir nechta o‘yin tilga olingan bo‘lsa, eng erta tilga olingani.
 * 2) Kalit so‘zlar: aniq bitta o‘yin chiqsa shu; bir nechta o‘yin (umumiy,
 *    ko‘p o‘yinli maqola) yoki hech narsa bo‘lsa — null (tasodifiy ikonka yo‘q).
 * O‘yin haqida bo‘lmagan maqola (Stars, Premium, NFT, eSIM) uchun ham null.
 */
export function coverKeyOf(slug: string, keywords: readonly string[]): CoverKey | null {
  const fromSlug = matches(slug.toLowerCase())[0];
  if (fromSlug) return fromSlug;
  const fromKeywords = matches(keywords.join(" ").toLowerCase());
  return fromKeywords.length === 1 ? fromKeywords[0] : null;
}

/**
 * Muqova sarlavhasidan emoji/piktogrammalarni olib tashlaydi: shriftda ular yo‘q,
 * next/og esa ularni twemoji CDN’dan yuklashga urinadi (build vaqtida tarmoqqa bog‘liqlik).
 */
export function coverTitle(title: string): string {
  return title
    .replace(/\p{Extended_Pictographic}|\uFE0F|\u200D/gu, "")
    .replace(/\s+/g, " ")
    // «479 700» ikki qatorga bo'linib, «479» bo'lib o'qilmasin
    .replace(/(\d) (?=\d{3}(?!\d))/g, "$1\u00a0")
    .trim();
}
