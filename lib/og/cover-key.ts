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

/** Matnda eng erta (kichik indeksda) tilga olingan o‘yin kaliti; topilmasa null. */
function firstMatch(haystack: string): CoverKey | null {
  let best: CoverKey | null = null;
  let bestIndex = Infinity;
  for (const key of COVER_KEYS) {
    const index = PATTERNS[key].exec(haystack)?.index;
    if (index !== undefined && index < bestIndex) {
      best = key;
      bestIndex = index;
    }
  }
  return best;
}

/**
 * Maqola qaysi o‘yin haqida ekanini aniqlaydi: avval slug, topilmasa kalit so‘zlar.
 * O‘yin haqida bo‘lmagan maqola (Stars, Premium, NFT, eSIM) uchun null.
 */
export function coverKeyOf(slug: string, keywords: readonly string[]): CoverKey | null {
  return firstMatch(slug.toLowerCase()) ?? firstMatch(keywords.join(" ").toLowerCase());
}
