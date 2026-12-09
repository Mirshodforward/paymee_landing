import { test } from "node:test";
import assert from "node:assert/strict";
import { coverKeyOf } from "./cover-key.ts";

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
];

for (const [slug, keywords, expected] of cases) {
  test(`coverKeyOf(${JSON.stringify(slug)}, ${JSON.stringify(keywords)}) -> ${expected}`, () => {
    assert.equal(coverKeyOf(slug, keywords), expected);
  });
}
