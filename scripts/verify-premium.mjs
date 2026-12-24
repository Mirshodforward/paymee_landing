/**
 * npm run build && node scripts/verify-premium.mjs
 * Do‘konda tarif o‘zgarsa, avval narx va muddatni do‘kon bilan tekshiring.
 * Kutilyotgan qiymatlar ataylab landing konfiguratsiyasidan olinmaydi.
 */
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const root = fileURLToPath(new URL("../.next/server/app/", import.meta.url));
const read = (file) => readFileSync(join(root, file), "utf8");
const prices = new Map([[3, 159900], [6, 216000], [12, 388000]]);
const unavailable = {
  uz: /hozircha sotuvda yo‘q/i,
  ru: /пока недоступ/i,
  en: /currently unavailable|doesn.t currently offer/i,
};
/** Qidiruvda eng ko‘p so‘raladigan xarid so‘zlari — sarlavhadan tushib qolmasin. */
const buyWords = { uz: /Telegram Premium olish/, ru: /Купить Телеграм Премиум/, en: /Buy Telegram Premium/ };
const monthly = "ozbekistonda-oylik-premium-uza-humo";
const strip = (s) => s.replace(/<[^>]*>/g, "").replace(/[\s,]+/g, "");
const jsonLd = (s) => Array.from(
  s.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs),
  (match) => JSON.parse(match[1]),
);
const stale = /(?:1 oylik tarif ham bor|есть и тариф на 1 месяц|there.s also a 1-month plan|1-month plan is also available|1 oylik tarif narxi botda|1-month price in the bot|цена за 1 месяц — в боте)/i;

let checked = 0;
let links = 0;
for (const file of readdirSync(root, { recursive: true })) {
  if (!file.endsWith(".html")) continue;
  const html = read(file);
  assert.doesNotMatch(html, /[?&]start(?:app)?=p1(?:-|[&#"])/, file);
  for (const link of html.matchAll(/<a [^>]*?href="[^"]+\?start=p(\d+)-[^"]+"/g)) {
    assert.ok(prices.has(Number(link[1])), file + " " + link[1]);
    links++;
  }
  assert.doesNotMatch(html, stale, file);
  checked++;
}

for (const [locale, message] of Object.entries(unavailable)) {
  const home = read(locale + ".html");
  const premium = read(locale + "/premium.html");
  const article = read(locale + "/blog/" + monthly + ".html");
  const homePremium = home.match(/<section[^>]*id="premium-narx"[^>]*>(.*?)<\/section>/s)[1];
  for (const html of [homePremium, premium, article]) {
    assert.match(html, message, locale);
    assert.doesNotMatch(html, /\b(?:45|55)[\s,]?000\b/, locale);
  }

  const homeOffers = jsonLd(home).find((d) => d["@type"] === "Service").offers;
  assert.deepEqual(homeOffers.filter((o) => /Premium/.test(o.category)).map((o) => o.price), [...prices.values()]);
  const schema = jsonLd(premium);
  const offers = schema.find((d) => d["@type"] === "Product").offers;
  assert.equal(offers.priceCurrency, "UZS");
  assert.equal(offers.offerCount, prices.size);
  assert.equal(offers.lowPrice, Math.min(...prices.values()));
  assert.equal(offers.highPrice, Math.max(...prices.values()));
  assert.deepEqual(offers.offers.map((o) => o.price), [...prices.values()]);
  assert.match(JSON.stringify(schema.find((d) => d["@type"] === "FAQPage")), message);
  const title = premium.match(/<title>(.*?)<\/title>/s)[1];
  assert.match(strip(title), /159900/);
  assert.match(title, buyWords[locale], locale + " sarlavhasida xarid so‘zi yo‘q");
  for (const [months, price] of prices) {
    const offer = offers.offers.find((o) => o.price === price);
    assert.equal(new URL(offer.url).searchParams.get("start"), "p" + months + "-0-0-w_premium_price");
    for (const [page, html] of [["home", home], ["premium", premium]]) {
      const link = "?start=p" + months + "-0-0-w_" + page + "_price";
      const anchor = html.split(link + '"')[1]?.split("</a>")[0];
      assert.ok(anchor && strip(anchor).includes(String(price)), locale + link);
    }
  }
  const hero = premium.split('?start=p3-0-0-w_premium_hero"')[1]?.split("</a>")[0];
  // Tugmaga narx yozilganda botga o‘tish keskin tushgan (2026-12-20): narx gapda, tugma neytral.
  assert.ok(hero && !/\d/.test(strip(hero)), locale + " hero tugmasida narx bor");
  assert.match(strip(premium.match(/<p class="pp-lead[^"]*">(.*?)<\/p>/s)[1]), /159900.*388000.*32333/, locale + " lead");
  assert.match(article, /\?start=p3-0-0-w_b164_mid/);
  assert.match(article, /\?start=p3-0-0-w_b164_end/);
  assert.match(JSON.stringify(jsonLd(article).find((d) => d["@type"] === "FAQPage")), /159[ ,]900/);
  assert.ok(read("sitemap.xml.body").includes("/" + locale + "/blog/" + monthly));
}
assert.match(read("llms.txt.body"), /3 oy = 159 900.*6 oy = 216 000.*12 oy = 388 000.*1 oylik Premium hozircha sotuvda yo‘q/);
console.log("Premium OK — uz, ru, en · " + checked + " HTML · " + links + " Premium havolasi");
