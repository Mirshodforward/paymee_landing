import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { COVER_KEYS, coverKeyOf, coverTitle } from "./cover-key.ts";

const cases: [string, string[], string | null][] = [
  ["robux-sotib-olish-ozbekistonda", ["robux"], "roblox"],
  ["standoff-2-gold-narxi", [], "standoff-2"],
  ["x", ["blood strike gold"], "blood-strike"],
  ["codm-player-id-qayerda", [], "call-of-duty-mobile"],
  ["brawl-stars-gems", [], "brawl-stars"],
  ["mlbb-diamond", [], "mobile-legends"],
  // the game named first in the text wins
  ["pubg-uc-yoki-free-fire-olmos", [], "pubg-mobile"],
  ["free-fire-yoki-pubg", [], "free-fire"],
  ["telegram-stars-sotib-olish", ["telegram stars"], null],
  // keywords naming more than one game -> generic multi-game post, no icon
  ["oyinlarga-donat-qilish-gempay", ["pubg uc", "steam hamyon"], null],
  // keywords are matched case-insensitively
  ["x", ["PUBG Mobile UC"], "pubg-mobile"],
  // slug match is unaffected by the multi-keyword rule
  ["free-fire-yoki-pubg", ["pubg", "steam"], "free-fire"],
  // the same game repeated in keywords is still one game
  ["x", ["pubg uc", "PUBG Mobile"], "pubg-mobile"],
];

for (const [slug, keywords, expected] of cases) {
  test(`coverKeyOf(${JSON.stringify(slug)}, ${JSON.stringify(keywords)}) -> ${expected}`, () => {
    assert.equal(coverKeyOf(slug, keywords), expected);
  });
}

test("coverTitle strips pictographs, variation selectors and ZWJ, collapses whitespace", () => {
  assert.equal(coverTitle("Robux 🎮 sotib olish"), "Robux sotib olish");
  assert.equal(coverTitle("Premium: 479 700 so‘mdan"), "Premium: 479\u00a0700 so‘mdan");
  assert.equal(coverTitle("  Stars ⭐️ narxi 👨‍👩‍👧  "), "Stars narxi");
  assert.equal(coverTitle("Robux sotib olish: «Gift Card»"), "Robux sotib olish: «Gift Card»");
  assert.equal(coverTitle("Покупка 🚀 Robux"), "Покупка Robux");
});

for (const key of COVER_KEYS) {
  test(`icon exists on disk for cover key ${key}`, () => {
    const file = fileURLToPath(new URL(`../../public/og/games/${key}.png`, import.meta.url));
    assert.ok(existsSync(file), `missing ${file}`);
  });
}
